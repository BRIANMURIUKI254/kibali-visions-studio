import { supabase } from "@/integrations/supabase/client";

const BUCKET = "portfolio";
const TEN_YEARS = 60 * 60 * 24 * 365 * 10;

export function slugifyStorageSegment(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);
}

function slugify(s: string) {
  return slugifyStorageSegment(s);
}

const IMAGE_EXT = /\.(jpe?g|png|webp|gif|avif)$/i;

/** Lists signed URLs for all images in a project's storage folder. */
export async function listPortfolioFolderImages(
  folder: string,
  category?: string,
): Promise<string[]> {
  const safeFolder = slugify(folder) || "uncategorized";
  const safeCategory = category ? slugify(category) : "";
  const prefixes = [
    [safeCategory, safeFolder].filter(Boolean).join("/"),
    safeFolder,
  ].filter((p, i, arr) => p && arr.indexOf(p) === i);

  const urls: string[] = [];
  const seen = new Set<string>();

  for (const prefix of prefixes) {
    const { data, error } = await supabase.storage.from(BUCKET).list(prefix, {
      limit: 500,
      sortBy: { column: "name", order: "asc" },
    });
    if (error || !data) continue;

    for (const item of data) {
      if (!item.name || !IMAGE_EXT.test(item.name)) continue;
      const key = `${prefix}/${item.name}`;
      const { data: signed, error: signErr } = await supabase.storage
        .from(BUCKET)
        .createSignedUrl(key, TEN_YEARS);
      if (signErr || !signed?.signedUrl || seen.has(signed.signedUrl)) continue;
      seen.add(signed.signedUrl);
      urls.push(signed.signedUrl);
    }
  }

  return urls;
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
  const key = [safeCategory, safeFolder, `${crypto.randomUUID()}.${ext}`].filter(Boolean).join("/");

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
