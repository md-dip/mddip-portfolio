import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;

// When the env vars are missing (e.g. first local run), the site still works
// using the bundled content in src/data/content.json.
export const supabase = url && key ? createClient(url, key, { auth: { persistSession: false } }) : null;
