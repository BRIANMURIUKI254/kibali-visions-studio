// Resolve relative /src/assets/*.{jpg,png} paths to their Vite-bundled URLs.
// Admins can also store fully-qualified URLs (https://...) — those are passed through.
const localImages = import.meta.glob("/src/assets/*.{jpg,jpeg,png,webp}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

export function resolveImage(path: string | null | undefined): string {
  if (!path) return "";
  if (/^https?:\/\//i.test(path)) return path;
  if (path.startsWith("data:")) return path;
  if (localImages[path]) return localImages[path];
  // Try with leading slash
  const norm = path.startsWith("/") ? path : `/${path}`;
  if (localImages[norm]) return localImages[norm];
  return path;
}
