import { useState, type ReactNode } from "react";
import { Pencil, Trash2, Plus, X } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { SingleImageInput, MultiImageInput } from "./ImageUploader";

export type FieldDef = {
  key: string;
  label: string;
  type?:
    | "text"
    | "textarea"
    | "number"
    | "boolean"
    | "json"
    | "date"
    | "email"
    | "image"
    | "images"
    | "select";
  placeholder?: string;
  required?: boolean;
  help?: string;
  options?: string[];
};

export type CrudTable = "projects" | "services" | "testimonials" | "pricing_plans";

type Row = Record<string, unknown> & { id: string };

export function CrudResource({
  table,
  title,
  fields,
  listColumns,
  defaultSort = "sort_order",
  folderKey,
  categoryKey,
}: {
  table: CrudTable;
  title: string;
  fields: FieldDef[];
  listColumns: { key: string; label: string }[];
  defaultSort?: string;
  /** Field key used to derive the storage folder name (usually "slug" or "title"). */
  folderKey?: string;
  /** Field key used to derive the storage category subfolder (e.g. "category"). */
  categoryKey?: string;
}) {
  const qc = useQueryClient();
  const [editing, setEditing] = useState<Row | null>(null);
  const [open, setOpen] = useState(false);

  const { data: rows = [] } = useQuery({
    queryKey: [table, "admin"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from(table)
        .select("*")
        .order(defaultSort, { ascending: true });
      if (error) throw error;
      return (data ?? []) as Row[];
    },
  });

  async function save(values: Record<string, unknown>): Promise<void> {
    const payload: Record<string, unknown> = { ...values };
    for (const f of fields) {
      if ((f.type === "json" || f.type === "images") && typeof payload[f.key] === "string") {
        try {
          payload[f.key] = JSON.parse((payload[f.key] as string) || "[]");
        } catch {
          toast.error(`Invalid JSON in ${f.label}`);
          return;
        }
      }
      if (f.type === "number" && payload[f.key] !== "" && payload[f.key] != null) {
        payload[f.key] = Number(payload[f.key]);
      }
      if (payload[f.key] === "") payload[f.key] = null;
    }

    const db = supabase.from(table) as unknown as {
      update: (v: Record<string, unknown>) => {
        eq: (k: string, v: string) => Promise<{ error: { message: string } | null }>;
      };
      insert: (v: Record<string, unknown>) => Promise<{ error: { message: string } | null }>;
    };

    if (editing) {
      const { error } = await db.update(payload).eq("id", editing.id);
      if (error) {
        toast.error(error.message);
        return;
      }
      toast.success("Updated");
    } else {
      const { error } = await db.insert(payload);
      if (error) {
        toast.error(error.message);
        return;
      }
      toast.success("Created");
    }
    setOpen(false);
    setEditing(null);
    qc.invalidateQueries({ queryKey: [table] });
    qc.invalidateQueries({ queryKey: ["admin", "counts"] });
  }

  async function remove(id: string) {
    if (!confirm("Delete this item permanently?")) return;
    const { error } = await supabase.from(table).delete().eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Deleted");
    qc.invalidateQueries({ queryKey: [table] });
    qc.invalidateQueries({ queryKey: ["admin", "counts"] });
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="font-display text-4xl md:text-5xl">{title}</h1>
          <p className="text-muted-foreground mt-1">{rows.length} total</p>
        </div>
        <button
          onClick={() => {
            setEditing(null);
            setOpen(true);
          }}
          className="bg-gold text-gold-foreground px-5 py-3 text-xs tracking-widest-luxe uppercase hover:bg-foreground transition-colors inline-flex items-center gap-2"
        >
          <Plus size={14} /> New
        </button>
      </div>

      <div className="border border-border overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-card text-left">
            <tr>
              {listColumns.map((c) => (
                <th
                  key={c.key}
                  className="px-4 py-3 font-normal text-[10px] tracking-widest-luxe uppercase text-muted-foreground"
                >
                  {c.label}
                </th>
              ))}
              <th className="px-4 py-3 w-24"></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-t border-border hover:bg-card/50">
                {listColumns.map((c) => (
                  <td key={c.key} className="px-4 py-3 align-top">
                    {formatCell(r[c.key])}
                  </td>
                ))}
                <td className="px-4 py-3">
                  <div className="flex gap-2 justify-end">
                    <button
                      onClick={() => {
                        setEditing(r);
                        setOpen(true);
                      }}
                      className="text-muted-foreground hover:text-gold p-2"
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      onClick={() => remove(r.id)}
                      className="text-muted-foreground hover:text-destructive p-2"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td
                  colSpan={listColumns.length + 1}
                  className="px-4 py-12 text-center text-muted-foreground"
                >
                  Nothing yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {open && (
        <EditorDrawer
          title={editing ? `Edit ${title.slice(0, -1)}` : `New ${title.slice(0, -1)}`}
          fields={fields}
          initial={editing ?? undefined}
          folderKey={folderKey}
          categoryKey={categoryKey}
          onCancel={() => {
            setOpen(false);
            setEditing(null);
          }}
          onSave={save}
        />
      )}
    </div>
  );
}

function formatCell(v: unknown): ReactNode {
  if (v == null || v === "") return <span className="text-muted-foreground/50">—</span>;
  if (typeof v === "boolean")
    return v ? (
      <span className="text-gold">✓</span>
    ) : (
      <span className="text-muted-foreground/50">·</span>
    );
  if (Array.isArray(v))
    return <span className="text-muted-foreground/60 text-xs">{v.length} item(s)</span>;
  if (typeof v === "object")
    return <span className="text-muted-foreground/60 text-xs">[json]</span>;
  const s = String(v);
  return s.length > 60 ? s.slice(0, 60) + "…" : s;
}

function EditorDrawer({
  title,
  fields,
  initial,
  folderKey,
  categoryKey,
  onCancel,
  onSave,
}: {
  title: string;
  fields: FieldDef[];
  initial?: Record<string, unknown>;
  folderKey?: string;
  categoryKey?: string;
  onCancel: () => void;
  onSave: (values: Record<string, unknown>) => void | Promise<void>;
}) {
  const [values, setValues] = useState<Record<string, unknown>>(() => {
    const v: Record<string, unknown> = {};
    for (const f of fields) {
      let raw = initial?.[f.key];
      if (raw === undefined || raw === null) raw = f.type === "boolean" ? false : "";
      if ((f.type === "json" || f.type === "images") && typeof raw !== "string") {
        raw = JSON.stringify(raw, null, 2);
      }
      v[f.key] = raw;
    }
    return v;
  });
  const [busy, setBusy] = useState(false);

  const folder = folderKey ? String(values[folderKey] ?? "") : "";
  const category = categoryKey ? String(values[categoryKey] ?? "") : "";

  return (
    <div
      className="fixed inset-0 z-50 bg-background/80 backdrop-blur flex items-stretch justify-end"
      onClick={onCancel}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl h-full bg-card border-l border-border overflow-y-auto"
      >
        <div className="sticky top-0 bg-card border-b border-border px-8 py-5 flex items-center justify-between z-10">
          <h2 className="font-display text-2xl">{title}</h2>
          <button onClick={onCancel} className="text-muted-foreground hover:text-foreground">
            <X size={20} />
          </button>
        </div>
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            setBusy(true);
            try {
              await onSave(values);
            } finally {
              setBusy(false);
            }
          }}
          className="p-8 space-y-6"
        >
          {fields.map((f) => (
            <div key={f.key}>
              <label className="block text-[10px] tracking-widest-luxe uppercase text-muted-foreground mb-2">
                {f.label}
                {f.required && <span className="text-gold ml-1">*</span>}
              </label>
              {f.help && <p className="text-xs text-muted-foreground mb-2">{f.help}</p>}
              {f.type === "image" ? (
                <SingleImageInput
                  value={(values[f.key] as string) ?? ""}
                  onChange={(v) => setValues((s) => ({ ...s, [f.key]: v }))}
                  folder={folder}
                  category={category}
                />
              ) : f.type === "images" ? (
                <MultiImageInput
                  value={(values[f.key] as string) ?? "[]"}
                  onChange={(v) => setValues((s) => ({ ...s, [f.key]: v }))}
                  folder={folder}
                  category={category}
                />
              ) : f.type === "textarea" || f.type === "json" ? (
                <textarea
                  required={f.required}
                  rows={f.type === "json" ? 8 : 4}
                  value={(values[f.key] as string) ?? ""}
                  onChange={(e) => setValues((v) => ({ ...v, [f.key]: e.target.value }))}
                  placeholder={f.placeholder}
                  className="w-full bg-background border border-border focus:border-gold outline-none p-3 text-sm font-mono"
                />
              ) : f.type === "boolean" ? (
                <label className="inline-flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(values[f.key])}
                    onChange={(e) => setValues((v) => ({ ...v, [f.key]: e.target.checked }))}
                    className="w-4 h-4 accent-[var(--gold)]"
                  />
                  <span className="text-sm text-muted-foreground">Enabled</span>
                </label>
              ) : f.type === "select" ? (
                <select
                  required={f.required}
                  value={(values[f.key] as string) ?? ""}
                  onChange={(e) => setValues((v) => ({ ...v, [f.key]: e.target.value }))}
                  className="w-full bg-background border border-border focus:border-gold outline-none p-3 text-sm cursor-pointer"
                >
                  <option value="" disabled>
                    {f.placeholder ?? "Choose…"}
                  </option>
                  {(f.options ?? []).map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  required={f.required}
                  type={
                    f.type === "number"
                      ? "number"
                      : f.type === "date"
                        ? "date"
                        : f.type === "email"
                          ? "email"
                          : "text"
                  }
                  value={(values[f.key] as string) ?? ""}
                  onChange={(e) => setValues((v) => ({ ...v, [f.key]: e.target.value }))}
                  placeholder={f.placeholder}
                  className="w-full bg-background border border-border focus:border-gold outline-none p-3 text-sm"
                />
              )}
            </div>
          ))}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onCancel}
              className="px-5 py-3 border border-border text-xs tracking-widest-luxe uppercase hover:border-gold hover:text-gold"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={busy}
              className="bg-gold text-gold-foreground px-5 py-3 text-xs tracking-widest-luxe uppercase hover:bg-foreground transition-colors disabled:opacity-50"
            >
              {busy ? "Saving…" : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
