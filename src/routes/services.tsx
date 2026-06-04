import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { PageHeader } from "@/components/site/PageHeader";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Kibali Pictures" },
      {
        name: "description",
        content:
          "Photography, cinematic videography, drone, livestream and social content services.",
      },
      { property: "og:title", content: "Services — Kibali Pictures" },
      { property: "og:description", content: "Eight disciplines, one atelier." },
    ],
  }),
  component: ServicesIndex,
});

function ServicesIndex() {
  const { data: services = [] } = useQuery({
    queryKey: ["services"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("services")
        .select("*")
        .eq("published", true)
        .order("sort_order");
      if (error) throw error;
      return data;
    },
  });

  return (
    <div className="bg-background min-h-screen">
      <Nav />
      <main>
        <PageHeader
          eyebrow="Services"
          title={
            <>
              A full atelier of{" "}
              <span className="italic font-light text-gradient-gold">visual craft</span>.
            </>
          }
          description="Each engagement is bespoke — scoped, art-directed and delivered to international standards."
        />

        <section className="px-6 md:px-12 py-16 md:py-24">
          <div className="max-w-[1400px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border border border-border">
            {services.map((s, i) => {
              const Icon =
                (Icons as unknown as Record<string, Icons.LucideIcon>)[s.icon_name] ??
                Icons.Sparkles;
              return (
                <motion.div
                  key={s.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.05 }}
                  className="bg-card"
                >
                  <Link
                    to="/services/$slug"
                    params={{ slug: s.slug }}
                    className="group block p-8 md:p-10 hover:bg-background transition-colors duration-500 h-full"
                  >
                    <Icon className="text-gold mb-8" size={28} strokeWidth={1.25} />
                    <h2 className="font-display text-2xl md:text-3xl leading-snug mb-3">
                      {s.title}
                    </h2>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-8">
                      {s.short_desc}
                    </p>
                    <span className="inline-flex items-center gap-2 text-[11px] tracking-widest-luxe uppercase text-gold opacity-70 group-hover:opacity-100">
                      View details
                      <Icons.ArrowUpRight
                        size={14}
                        className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                      />
                    </span>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
