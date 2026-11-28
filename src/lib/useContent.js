import { useEffect, useState } from "react";
import { supabase } from "./supabase";
import fallback from "../data/content.json";

const LIST_TABLES = ["deployments", "experiences", "education", "projects", "papers", "skill_groups"];

/**
 * Loads all portfolio content from Supabase.
 * Renders the bundled fallback immediately, then swaps in live data.
 * Any table that fails to load (or is empty) keeps its fallback rows.
 */
export function useContent() {
  const [content, setContent] = useState(fallback);
  const [source, setSource] = useState("fallback");

  useEffect(() => {
    if (!supabase) return;
    let cancelled = false;

    (async () => {
      const [profileRes, ...listRes] = await Promise.all([
        supabase.from("profile").select("*").eq("id", 1).maybeSingle(),
        ...LIST_TABLES.map((t) => supabase.from(t).select("*").order("sort", { ascending: true })),
      ]);
      if (cancelled) return;

      const next = { ...fallback };
      if (!profileRes.error && profileRes.data) next.profile = { ...fallback.profile, ...profileRes.data };
      LIST_TABLES.forEach((t, i) => {
        const { data, error } = listRes[i];
        if (error) console.warn(`[supabase] ${t}:`, error.message);
        else if (data && data.length) next[t] = data;
      });
      setContent(next);
      setSource("supabase");
    })().catch((e) => console.warn("[supabase] load failed, using bundled content", e));

    return () => {
      cancelled = true;
    };
  }, []);

  return { content, source };
}
