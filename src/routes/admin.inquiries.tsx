import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Trash2, Mail, Phone } from "lucide-react";
import { toast } from "sonner";
import { format } from "date-fns";

export const Route = createFileRoute("/admin/inquiries")({
  component: InquiriesAdmin,
});

function InquiriesAdmin() {
  const qc = useQueryClient();
  const { data: rows = [] } = useQuery({
    queryKey: ["inquiries", "admin"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("inquiries")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  async function remove(id: string) {
    if (!confirm("Delete this inquiry?")) return;
    const { error } = await supabase.from("inquiries").delete().eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Deleted");
    qc.invalidateQueries({ queryKey: ["inquiries"] });
    qc.invalidateQueries({ queryKey: ["admin", "counts"] });
  }

  return (
    <div>
      <h1 className="font-display text-4xl md:text-5xl mb-2">Inquiries</h1>
      <p className="text-muted-foreground mb-10">
        {rows.length} total — submissions from the contact form.
      </p>

      <div className="space-y-4">
        {rows.map((r) => (
          <div key={r.id} className="border border-border bg-card p-6 md:p-8">
            <div className="flex items-start justify-between gap-6 flex-wrap">
              <div>
                <div className="font-display text-2xl">{r.name}</div>
                <div className="text-[11px] tracking-widest-luxe uppercase text-muted-foreground mt-1">
                  {format(new Date(r.created_at), "PPP · p")}
                </div>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <a
                  href={`mailto:${r.email}`}
                  className="hover:text-gold inline-flex items-center gap-2"
                >
                  <Mail size={14} /> {r.email}
                </a>
                {r.phone && (
                  <a
                    href={`tel:${r.phone}`}
                    className="hover:text-gold inline-flex items-center gap-2"
                  >
                    <Phone size={14} /> {r.phone}
                  </a>
                )}
                <button
                  onClick={() => remove(r.id)}
                  className="text-muted-foreground hover:text-destructive ml-2"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
            <div className="grid sm:grid-cols-3 gap-6 mt-6 text-sm">
              {r.event_type && <Meta label="Event type" value={r.event_type} />}
              {r.event_date && <Meta label="Date" value={format(new Date(r.event_date), "PPP")} />}
              {r.budget && <Meta label="Budget" value={r.budget} />}
            </div>
            {r.message && (
              <p className="mt-6 pt-6 border-t border-border text-muted-foreground leading-relaxed whitespace-pre-line">
                {r.message}
              </p>
            )}
          </div>
        ))}
        {rows.length === 0 && (
          <p className="text-center text-muted-foreground py-20">No inquiries yet.</p>
        )}
      </div>
    </div>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-[10px] tracking-widest-luxe uppercase text-gold mb-1">{label}</div>
      <div>{value}</div>
    </div>
  );
}
