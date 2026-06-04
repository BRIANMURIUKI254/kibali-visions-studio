import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { PageHeader } from "@/components/site/PageHeader";
import { resolveImage } from "@/lib/image-resolver";
import { PROJECT_CATEGORIES } from "@/lib/project-categories";

export const Route = createFileRoute("/portfolio/")({
  head: () => ({
    meta: [
      { title: "Portfolio — Kibali Pictures" },
      {
        name: "description",
        content:
          "A curated archive of weddings, brands, commercial campaigns, and aerial work by Kibali Pictures.",
      },
      { property: "og:title", content: "Portfolio — Kibali Pictures" },
      { property: "og:description", content: "A curated archive of cinematic projects." },
    ],
  }),
  component: PortfolioPage,
});

function PortfolioPage() {
  const { data: projects = [] } = useQuery({
    queryKey: ["projects"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .eq("published", true)
        .order("sort_order")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  const categories = useMemo(() => {
    const canonicalByKey = new Map<string, string>();
    for (const raw of projects.map((p) => p.category).filter(Boolean)) {
      const key = raw.trim().toLowerCase();
      const canonical =
        PROJECT_CATEGORIES.find((pc) => pc.toLowerCase() === key) ?? raw.trim();
      canonicalByKey.set(key, canonical);
    }
    const ordered = PROJECT_CATEGORIES.filter((pc) => canonicalByKey.has(pc.toLowerCase()));
    const extras = [...canonicalByKey.values()]
      .filter((c) => !PROJECT_CATEGORIES.some((pc) => pc.toLowerCase() === c.toLowerCase()))
      .sort();
    return ["All", ...ordered, ...extras];
  }, [projects]);

  const [active, setActive] = useState("All");
  const filtered =
    active === "All"
      ? projects
      : projects.filter((p) => p.category?.trim().toLowerCase() === active.toLowerCase());

  return (
    <div className="bg-background min-h-screen">
      <Nav />
      <main>
        <PageHeader
          eyebrow="Portfolio"
          title={
            <>
              A living archive of{" "}
              <span className="italic font-light text-gradient-gold">cinematic</span> work.
            </>
          }
          description="Filter by discipline or scroll the full archive. Each piece is a collaboration with extraordinary people."
        />

        <section className="px-6 md:px-12 py-12 md:py-16">
          <div className="max-w-[1400px] mx-auto">
            <div className="flex flex-wrap gap-2 md:gap-3 mb-12">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setActive(c)}
                  className={`px-5 py-2 text-[11px] tracking-widest-luxe uppercase border transition-all duration-300 ${
                    active === c
                      ? "bg-gold text-gold-foreground border-gold"
                      : "border-border text-muted-foreground hover:border-gold hover:text-gold"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 [column-fill:_balance]">
              {filtered.map((p, i) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.7, delay: (i % 6) * 0.05 }}
                  className="mb-6 break-inside-avoid"
                >
                  <Link
                    to="/portfolio/$slug"
                    params={{ slug: p.slug }}
                    className="block group relative overflow-hidden"
                  >
                    <img
                      src={resolveImage(p.cover_url)}
                      alt={p.title}
                      loading="lazy"
                      className="w-full h-auto block transition-transform duration-[1400ms] ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/10 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-700" />
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <span className="text-gold text-[10px] tracking-widest-luxe uppercase">
                        {p.category}
                      </span>
                      <h3 className="font-display text-2xl text-foreground mt-1">{p.title}</h3>
                      {p.location && (
                        <p className="text-xs text-muted-foreground mt-1">{p.location}</p>
                      )}
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>

            {filtered.length === 0 && (
              <p className="text-center text-muted-foreground py-20">No projects yet.</p>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
