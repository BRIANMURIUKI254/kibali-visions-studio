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

/**
 * Uploads a file into `portfolio/<category>/<folder>/<uuid>.<ext>`.
 * Category is optional; when omitted, files land in `portfolio/<folder>/`.
 */
export async function uploadPortfolioFile(
  folder: string,
  file: File,
  category?: string,
): Promise<string> {
  const safeCategory = category ? slugify(category) : "";
  const safeFolder = slugify(folder) || "uncategorized";
  const ext = file.name.split(".").pop() || "jpg";
  const key = [safeCategory, safeFolder, `${crypto.randomUUID()}.${ext}`]
    .filter(Boolean)
    .join("/");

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
