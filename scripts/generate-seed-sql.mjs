import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const seedDir = join(__dirname, "seed-data");
const outPath = join(__dirname, "..", "supabase", "migrations", "20260604103000_seed_data.sql");

function sqlLiteral(val) {
  if (val === null || val === undefined) return "NULL";
  if (typeof val === "boolean") return val ? "TRUE" : "FALSE";
  if (typeof val === "number") return String(val);
  if (typeof val === "object") return `'${JSON.stringify(val).replace(/'/g, "''")}'::jsonb`;
  return `'${String(val).replace(/'/g, "''")}'`;
}

const files = readdirSync(seedDir).filter((f) => f.endsWith(".json"));
let sql = "-- Seed data migrated from dfyvxmklyqzzqpydmcds\n\n";

for (const file of files) {
  const table = file.replace(".json", "");
  const rows = JSON.parse(readFileSync(join(seedDir, file), "utf8"));
  if (!rows.length) continue;

  const cols = Object.keys(rows[0]);
  sql += `-- ${table}\n`;
  for (const row of rows) {
    const values = cols.map((c) => sqlLiteral(row[c]));
    sql += `INSERT INTO public.${table} (${cols.join(", ")}) VALUES (${values.join(", ")}) ON CONFLICT (id) DO NOTHING;\n`;
  }
  sql += "\n";
}

writeFileSync(outPath, sql);
console.log(`Wrote ${outPath} (${sql.length} bytes)`);
