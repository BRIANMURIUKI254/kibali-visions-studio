import { useState } from "react";
import { Upload, X, Image as ImageIcon, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { uploadPortfolioFile } from "@/lib/storage";
import { resolveImage } from "@/lib/image-resolver";

export function SingleImageInput({
  value,
  onChange,
  folder,
  category,
}: {
  value: string;
  onChange: (v: string) => void;
  folder: string;
  category?: string;
}) {
  const [busy, setBusy] = useState(false);

  async function pick(files: FileList | null) {
    if (!files?.[0]) return;
    setBusy(true);
    try {
      const url = await uploadPortfolioFile(folder || "uncategorized", files[0], category);
      onChange(url);
      toast.success("Uploaded");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex items-stretch gap-3">
        <input
          type="text"
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder="https://… or upload below"
          className="flex-1 bg-background border border-border focus:border-gold outline-none p-3 text-sm"
        />
        <label className="cursor-pointer inline-flex items-center gap-2 border border-border hover:border-gold hover:text-gold px-4 py-3 text-[10px] tracking-widest-luxe uppercase">
          {busy ? <Loader2 size={14} className="animate-spin" /> : <Upload size={14} />}
          Upload
          <input type="file" accept="image/*" hidden onChange={(e) => pick(e.target.files)} />
        </label>
      </div>
      {value && (
        <div className="relative w-40 h-28 border border-border overflow-hidden bg-background">
          <img src={resolveImage(value)} alt="" className="w-full h-full object-cover" />
          <button
            type="button"
            onClick={() => onChange("")}
            className="absolute top-1 right-1 bg-background/80 hover:bg-destructive hover:text-destructive-foreground p-1"
          >
            <X size={12} />
          </button>
        </div>
      )}
    </div>
  );
}

export function MultiImageInput({
  value,
  onChange,
  folder,
  category,
}: {
  value: string; // JSON string array
  onChange: (v: string) => void;
  folder: string;
  category?: string;
}) {
  const [busy, setBusy] = useState(false);

  let urls: string[] = [];
  try {
    urls = value ? JSON.parse(value) : [];
    if (!Array.isArray(urls)) urls = [];
  } catch {
    urls = [];
  }

  function setUrls(next: string[]) {
    onChange(JSON.stringify(next, null, 2));
  }

  async function pick(files: FileList | null) {
    if (!files || files.length === 0) return;
    setBusy(true);
    try {
      const safeFolder = folder || "uncategorized";
      const uploads = await Promise.all(
        Array.from(files).map((f) => uploadPortfolioFile(safeFolder, f, category)),
      );
      setUrls([...urls, ...uploads]);
      toast.success(`${uploads.length} uploaded`);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setBusy(false);
    }
  }

  const folderPath =
    [category, folder].filter(Boolean).join(" / ") || "(set category + folder first)";

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <p className="text-xs text-muted-foreground">
          <span className="text-gold">Folder:</span> portfolio / {folderPath}
        </p>
        <label className="cursor-pointer inline-flex items-center gap-2 border border-border hover:border-gold hover:text-gold px-4 py-3 text-[10px] tracking-widest-luxe uppercase">
          {busy ? <Loader2 size={14} className="animate-spin" /> : <Upload size={14} />}
          Upload Photos
          <input
            type="file"
            accept="image/*"
            multiple
            hidden
            onChange={(e) => pick(e.target.files)}
          />
        </label>
      </div>

      {urls.length === 0 ? (
        <div className="border border-dashed border-border p-10 text-center text-muted-foreground text-sm flex flex-col items-center gap-2">
          <ImageIcon size={28} className="text-gold/60" />
          No photos yet. Upload to build this folder.
        </div>
      ) : (
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
          {urls.map((u, i) => (
            <div
              key={`${u}-${i}`}
              className="relative aspect-square border border-border overflow-hidden bg-background group"
            >
              <img src={resolveImage(u)} alt="" className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => setUrls(urls.filter((_, k) => k !== i))}
                className="absolute top-1 right-1 bg-background/80 hover:bg-destructive hover:text-destructive-foreground p-1 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X size={12} />
              </button>
            </div>
          ))}
        </div>
      )}

      <details className="text-xs">
        <summary className="cursor-pointer text-muted-foreground hover:text-gold">
          Advanced — edit URL list as JSON
        </summary>
        <textarea
          rows={4}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="mt-2 w-full bg-background border border-border focus:border-gold outline-none p-3 font-mono text-xs"
        />
      </details>
    </div>
  );
}
