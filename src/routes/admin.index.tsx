import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Briefcase, Star, MessageSquare, Image as ImageIcon } from "lucide-react";

export const Route = createFileRoute("/admin/")({
  component: AdminDashboard,
});

function AdminDashboard() {
  const { data: counts } = useQuery({
    queryKey: ["admin", "counts"],
    queryFn: async () => {
      const [p, s, t, i] = await Promise.all([
        supabase.from("projects").select("id", { count: "exact", head: true }),
        supabase.from("services").select("id", { count: "exact", head: true }),
        supabase.from("testimonials").select("id", { count: "exact", head: true }),
        supabase.from("inquiries").select("id", { count: "exact", head: true }),
      ]);
      return {
        projects: p.count ?? 0,
        services: s.count ?? 0,
        testimonials: t.count ?? 0,
        inquiries: i.count ?? 0,
      };
    },
  });

  const cards = [
    { to: "/admin/projects", icon: ImageIcon, label: "Projects", value: counts?.projects },
    { to: "/admin/services", icon: Briefcase, label: "Services", value: counts?.services },
    { to: "/admin/testimonials", icon: Star, label: "Testimonials", value: counts?.testimonials },
    { to: "/admin/inquiries", icon: MessageSquare, label: "Inquiries", value: counts?.inquiries },
  ] as const;

  return (
    <div>
      <h1 className="font-display text-4xl md:text-5xl mb-2">Studio Dashboard</h1>
      <p className="text-muted-foreground mb-12">
        Manage every piece of content that appears on the site.
      </p>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-border border border-border">
        {cards.map((c) => (
          <Link
            key={c.to}
            to={c.to}
            className="bg-card hover:bg-background p-8 transition-colors group"
          >
            <c.icon className="text-gold mb-6" size={26} strokeWidth={1.25} />
            <div className="font-display text-4xl">{c.value ?? "—"}</div>
            <div className="text-[11px] tracking-widest-luxe uppercase text-muted-foreground mt-2 group-hover:text-foreground transition-colors">
              {c.label}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
