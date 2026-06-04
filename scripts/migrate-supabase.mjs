/**
 * Applies schema migrations and copies public table data to the linked Supabase project.
 *
 * Required in .env:
 *   SUPABASE_DB_PASSWORD — database password (Supabase Dashboard → Settings → Database)
 *   SUPABASE_SERVICE_ROLE_KEY — service role key (for bulk data insert, bypasses RLS)
 *
 * Optional (defaults from .env):
 *   OLD_SUPABASE_URL, OLD_SUPABASE_PUBLISHABLE_KEY — source project for data copy
 */
import { readFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import pg from "pg";
import { createClient } from "@supabase/supabase-js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");

function loadEnv() {
  const envPath = join(root, ".env");
  const text = readFileSync(envPath, "utf8");
  const env = {};
  for (const line of text.split("\n")) {
    const t = line.trim();
    if (!t || t.startsWith("#")) continue;
    const i = t.indexOf("=");
    if (i === -1) continue;
    const key = t.slice(0, i).trim();
    let val = t.slice(i + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    env[key] = val;
  }
  return env;
}

const env = loadEnv();
const PROJECT_REF = env.VITE_SUPABASE_PROJECT_ID || "vvuqtpzrdsherbaspgkw";
const DB_PASSWORD = env.SUPABASE_DB_PASSWORD;
const TARGET_URL = env.SUPABASE_URL || env.VITE_SUPABASE_URL;
const TARGET_SERVICE_KEY = env.SUPABASE_SERVICE_ROLE_KEY;
const OLD_URL = env.OLD_SUPABASE_URL;
const OLD_KEY = env.OLD_SUPABASE_PUBLISHABLE_KEY || env.OLD_SUPABASE_SERVICE_ROLE_KEY;

const TABLES = ["projects", "services", "testimonials", "inquiries", "pricing_plans"];

function getMigrationSql() {
  const dir = join(root, "supabase", "migrations");
  const files = readdirSync(dir)
    .filter((f) => f.endsWith(".sql"))
    .sort();
  return files.map((f) => readFileSync(join(dir, f), "utf8")).join("\n\n");
}

async function applySchema() {
  if (!DB_PASSWORD) {
    throw new Error(
      "SUPABASE_DB_PASSWORD is missing from .env. Add it from Supabase Dashboard → Project Settings → Database.",
    );
  }

  const hosts = [
    `postgresql://postgres.${PROJECT_REF}:${encodeURIComponent(DB_PASSWORD)}@aws-0-us-east-1.pooler.supabase.com:6543/postgres`,
    `postgresql://postgres.${PROJECT_REF}:${encodeURIComponent(DB_PASSWORD)}@aws-0-eu-west-1.pooler.supabase.com:6543/postgres`,
    `postgresql://postgres.${PROJECT_REF}:${encodeURIComponent(DB_PASSWORD)}@aws-0-eu-central-1.pooler.supabase.com:6543/postgres`,
    `postgresql://postgres:${encodeURIComponent(DB_PASSWORD)}@db.${PROJECT_REF}.supabase.co:5432/postgres`,
  ];

  const sql = getMigrationSql();
  let lastErr;
  for (const connectionString of hosts) {
    const client = new pg.Client({ connectionString, ssl: { rejectUnauthorized: false } });
    try {
      await client.connect();
      console.log(`Applying ${sql.length} bytes of migration SQL…`);
      await client.query(sql);
      await client.end();
      console.log("Schema and seed applied.");
      return;
    } catch (e) {
      lastErr = e;
      try {
        await client.end();
      } catch {
        /* ignore */
      }
    }
  }
  throw lastErr;
}

async function copyData() {
  if (!TARGET_SERVICE_KEY) {
    throw new Error(
      "SUPABASE_SERVICE_ROLE_KEY is missing from .env. Add it from Supabase Dashboard → Project Settings → API.",
    );
  }
  if (!OLD_URL || !OLD_KEY) {
    throw new Error("OLD_SUPABASE_URL and OLD_SUPABASE_PUBLISHABLE_KEY are required for data copy.");
  }

  const source = createClient(OLD_URL, OLD_KEY);
  const target = createClient(TARGET_URL, TARGET_SERVICE_KEY);

  for (const table of TABLES) {
    const { data, error } = await source.from(table).select("*");
    if (error) {
      console.warn(`Skip ${table} (read): ${error.message}`);
      continue;
    }
    if (!data?.length) {
      console.log(`${table}: 0 rows (skip)`);
      continue;
    }

    const { error: upsertErr } = await target.from(table).upsert(data, { onConflict: "id" });
    if (upsertErr) throw new Error(`${table} insert: ${upsertErr.message}`);
    console.log(`${table}: copied ${data.length} rows`);
  }
}

async function main() {
  await applySchema();
  if (TARGET_SERVICE_KEY && OLD_URL && OLD_KEY) {
    await copyData();
  } else {
    console.log("Skipped live data copy (seed migration SQL already applied).");
  }
  console.log("Done.");
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
