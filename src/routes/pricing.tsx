import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Check, Sparkles, ArrowRight } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { PageHeader } from "@/components/site/PageHeader";

const SITE = "https://kibali-visions-studio.lovable.app";
const TITLE = "Pricing & Packages — Kibali Pictures";
const DESC =
  "Transparent investment for luxury photography and cinematic videography. Wedding, brand, corporate and commercial packages tailored to your vision.";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE}/pricing` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
    ],
    links: [{ rel: "canonical", href: `${SITE}/pricing` }],
  }),
  component: PricingPage,
});

function PricingPage() {
  const { data: plans = [] } = useQuery({
    queryKey: ["pricing_plans"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("pricing_plans")
        .select("*")
        .eq("published", true)
        .order("sort_order")
        .order("created_at");
      if (error) throw error;
      return data;
    },
  });

  // group by category
  const grouped = plans.reduce<Record<string, typeof plans>>((acc, p) => {
    const k = p.category || "Packages";
    (acc[k] ||= []).push(p);
    return acc;
  }, {});

  return (
    <div className="bg-background min-h-screen">
      <Nav />
      <main>
        <PageHeader
          eyebrow="Investment"
          title={
            <>
              Bespoke packages,{" "}
              <span className="italic font-light text-gradient-gold">transparent</span> pricing.
            </>
          }
          description="Every engagement is unique. These are starting points — every package is tailored after a complimentary consultation."
        />

        <section className="px-6 md:px-12 py-16 md:py-24 space-y-24">
          {Object.entries(grouped).length === 0 && (
            <div className="max-w-2xl mx-auto text-center text-muted-foreground py-20">
              Pricing is being curated. Please{" "}
              <Link to="/contact" className="text-gold hover:underline">
                contact the studio
              </Link>{" "}
              for a bespoke proposal.
            </div>
          )}
          {Object.entries(grouped).map(([cat, items]) => (
            <div key={cat} className="max-w-[1400px] mx-auto">
              <div className="flex items-center gap-3 mb-12">
                <span className="h-px w-12 bg-gold" />
                <span className="text-gold text-[11px] tracking-widest-luxe uppercase">{cat}</span>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border border border-border">
                {items.map((p, i) => (
                  <motion.div
                    key={p.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.7, delay: i * 0.08 }}
                    className={`p-10 flex flex-col ${p.highlight ? "bg-card relative" : "bg-background"}`}
                  >
                    {p.highlight && (
                      <span className="absolute top-6 right-6 inline-flex items-center gap-1 text-gold text-[10px] tracking-widest-luxe uppercase">
                        <Sparkles size={12} /> Most loved
                      </span>
                    )}
                    <h3 className="font-display text-3xl">{p.name}</h3>
                    {p.tagline && <p className="mt-2 text-sm text-muted-foreground">{p.tagline}</p>}
                    <div className="mt-8 flex items-baseline gap-2">
                      <span className="font-display text-5xl text-gold">{p.price}</span>
                      {p.billing_note && (
                        <span className="text-xs tracking-widest-luxe uppercase text-muted-foreground">
                          {p.billing_note}
                        </span>
                      )}
                    </div>
                    <ul className="mt-8 space-y-3 flex-1">
                      {(Array.isArray(p.features) ? (p.features as string[]) : []).map((f, k) => (
                        <li key={k} className="flex gap-3 text-sm text-muted-foreground">
                          <Check size={16} className="text-gold mt-0.5 shrink-0" /> {f}
                        </li>
                      ))}
                    </ul>
                    <Link
                      to="/contact"
                      className="mt-10 group inline-flex items-center gap-3 bg-gold text-gold-foreground px-5 py-3 text-xs tracking-widest-luxe uppercase hover:bg-foreground transition-colors w-fit"
                    >
                      {p.cta_label || "Book Consultation"}
                      <ArrowRight
                        size={14}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </section>
      </main>
      <Footer />
    </div>
  );
}
