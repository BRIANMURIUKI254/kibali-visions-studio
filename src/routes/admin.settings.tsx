import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useSiteSettings, SOCIAL_FIELDS, type SiteSettingsSocial } from "@/lib/social-links";

export const Route = createFileRoute("/admin/settings")({
  component: AdminSettingsPage,
});

function AdminSettingsPage() {
  const qc = useQueryClient();
  const { data: settings, isLoading } = useSiteSettings();
  const [values, setValues] = useState<SiteSettingsSocial>({
    instagram_url: "",
    facebook_url: "",
    youtube_url: "",
    tiktok_url: "",
  });
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (settings) setValues(settings);
  }, [settings]);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      const { error } = await supabase.from("site_settings").upsert({
        id: "default",
        ...values,
      });
      if (error) throw error;
      await qc.invalidateQueries({ queryKey: ["site_settings"] });
      toast.success("Social links saved");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Save failed");
    } finally {
      setBusy(false);
    }
  }

  if (isLoading) {
    return <p className="text-muted-foreground text-sm">Loading…</p>;
  }

  return (
    <div>
      <h1 className="font-display text-4xl md:text-5xl">Site Settings</h1>
      <p className="text-muted-foreground mt-2 max-w-xl">
        Social links appear in the footer and navigation. Leave a field empty to hide that
        platform.
      </p>

      <form onSubmit={save} className="mt-10 max-w-xl space-y-6">
        {SOCIAL_FIELDS.map((f) => (
          <div key={f.key}>
            <label className="block text-[10px] tracking-widest-luxe uppercase text-muted-foreground mb-2">
              {f.label}
            </label>
            <input
              type="url"
              value={values[f.key]}
              onChange={(e) => setValues((s) => ({ ...s, [f.key]: e.target.value }))}
              placeholder={f.placeholder}
              className="w-full bg-background border border-border focus:border-gold outline-none p-3 text-sm"
            />
          </div>
        ))}
        <button
          type="submit"
          disabled={busy}
          className="bg-gold text-gold-foreground px-5 py-3 text-xs tracking-widest-luxe uppercase hover:bg-foreground transition-colors disabled:opacity-50"
        >
          {busy ? "Saving…" : "Save social links"}
        </button>
      </form>
    </div>
  );
}
