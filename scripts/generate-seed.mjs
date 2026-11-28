// Builds supabase/seed.sql from src/data/content.json.
// Usage: npm run seed:sql   (then paste supabase/seed.sql into the Supabase SQL Editor)
import { readFileSync, writeFileSync } from "node:fs";

const content = JSON.parse(readFileSync(new URL("../src/data/content.json", import.meta.url), "utf8"));

const lit = (v) => {
  if (v === null || v === undefined) return "null";
  if (typeof v === "boolean") return v ? "true" : "false";
  if (typeof v === "number") return String(v);
  if (typeof v === "object") return `'${JSON.stringify(v).replace(/'/g, "''")}'::jsonb`;
  return `'${String(v).replace(/'/g, "''")}'`;
};

const insert = (table, rows) => {
  if (!rows.length) return "";
  const cols = Object.keys(rows[0]);
  const values = rows.map((r) => `  (${cols.map((c) => lit(r[c])).join(", ")})`).join(",\n");
  return `insert into public.${table} (${cols.join(", ")}) values\n${values};\n`;
};

const tables = ["deployments", "experiences", "education", "projects", "papers", "skill_groups"];

let sql = "-- Generated from src/data/content.json. Re-running replaces all content.\nbegin;\n\n";
sql += `truncate public.${tables.join(", public.")} restart identity;\ndelete from public.profile;\n\n`;
sql += insert("profile", [{ id: 1, ...content.profile }]) + "\n";
for (const t of tables) sql += insert(t, content[t]) + "\n";
sql += "commit;\n";

writeFileSync(new URL("../supabase/seed.sql", import.meta.url), sql);
console.log("Wrote supabase/seed.sql");
