import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import pg from "pg";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

function loadEnv() {
  const env = {};
  for (const line of readFileSync(join(root, ".env"), "utf8").split("\n")) {
    const t = line.trim();
    if (!t || t.startsWith("#")) continue;
    const i = t.indexOf("=");
    if (i === -1) continue;
    let val = t.slice(i + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'")))
      val = val.slice(1, -1);
    env[t.slice(0, i).trim()] = val;
  }
  return env;
}

const env = loadEnv();
const ref = env.VITE_SUPABASE_PROJECT_ID || "vvuqtpzrdsherbaspgkw";
const password = env.SUPABASE_DB_PASSWORD;
if (!password) {
  console.error("Add SUPABASE_DB_PASSWORD to .env");
  process.exit(1);
}

const sql = readFileSync(
  join(root, "supabase/migrations/20260604120000_site_settings.sql"),
  "utf8",
);

const regions = [
  "aws-0-us-east-1",
  "aws-0-us-west-1",
  "aws-0-eu-west-1",
  "aws-0-eu-central-1",
  "aws-0-ap-southeast-1",
  "aws-0-ap-northeast-1",
  "aws-0-ap-south-1",
  "aws-0-ca-central-1",
  "aws-0-sa-east-1",
  "aws-0-af-south-1",
];

const hosts = regions.map(
  (r) =>
    `postgresql://postgres.${ref}:${encodeURIComponent(password)}@${r}.pooler.supabase.com:6543/postgres`,
);

for (const url of hosts) {
  const client = new pg.Client({ connectionString: url, ssl: { rejectUnauthorized: false } });
  try {
    await client.connect();
    await client.query(sql);
    await client.end();
    console.log("site_settings table created.");
    process.exit(0);
  } catch (e) {
    console.log("Failed:", e.message);
    try {
      await client.end();
    } catch {
      /* ignore */
    }
  }
}
process.exit(1);
