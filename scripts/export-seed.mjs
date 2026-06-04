import { writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createClient } from "@supabase/supabase-js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, "seed-data");

const OLD_URL = "https://dfyvxmklyqzzqpydmcds.supabase.co";
const OLD_KEY = "sb_publishable_cuHCEUWyomgGTqQXwUbDag_fB1-mYXP";
const TABLES = ["projects", "services", "testimonials", "inquiries", "pricing_plans"];

const supabase = createClient(OLD_URL, OLD_KEY);

mkdirSync(OUT, { recursive: true });

for (const table of TABLES) {
  const { data, error } = await supabase.from(table).select("*");
  if (error) {
    console.error(`${table}: ${error.message}`);
    continue;
  }
  writeFileSync(join(OUT, `${table}.json`), JSON.stringify(data ?? [], null, 2));
  console.log(`${table}: ${data?.length ?? 0} rows`);
}
