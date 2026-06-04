import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dir = join(root, "supabase", "migrations");
const sql = readdirSync(dir)
  .filter((f) => f.endsWith(".sql"))
  .sort()
  .map((f) => `-- ${f}\n${readFileSync(join(dir, f), "utf8")}`)
  .join("\n\n");
const out = join(root, "supabase", "apply-all.sql");
writeFileSync(out, sql);
console.log(`Wrote ${out}`);
