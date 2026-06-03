import { supabase } from "@/integrations/supabase/client";

const BUCKET = "portfolio";
const TEN_YEARS = 60 * 60 * 24 * 365 * 10;

function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);
}

export async function uploadPortfolioFile(folder: string, file: File): Promise<string> {
  const safeFolder = slugify(folder) || "uncategorized";
  const ext = file.name.split(".").pop() || "jpg";
  const key = `${safeFolder}/${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage.from(BUCKET).upload(key, file, {
    cacheControl: "31536000",
    upsert: false,
    contentType: file.type || undefined,
  });
  if (error) throw error;
  const { data, error: signErr } = await supabase.storage
    .from(BUCKET)
    .createSignedUrl(key, TEN_YEARS);
  if (signErr || !data?.signedUrl) throw signErr ?? new Error("Failed to create signed URL");
  return data.signedUrl;
}
