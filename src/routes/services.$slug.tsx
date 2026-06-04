import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { resolveImage } from "@/lib/image-resolver";

type Package = { name: string; price: string; features: string[] };
type FaqItem = { q: string; a: string };

export const Route = createFileRoute("/services/$slug")({
  component: ServiceDetail,
  notFoundComponent: () => (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 text-muted-foreground">
      <p>Service not found.</p>
      <Link to="/services" className="text-gold uppercase tracking-widest-luxe text-xs">
        Back to services
      </Link>
    </div>
  ),
});

function ServiceDetail() {
  const { slug } = Route.useParams();
  const { data: service, isLoading } = useQuery({
    queryKey: ["service", slug],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("services")
        .select("*")
        .eq("slug", slug)
        .eq("published", true)
        .maybeSingle();
      if (error) throw error;
      if (!data) throw notFound();
      return data;
    },
  });

  if (isLoading || !service)
    return (
      <div className="min-h-screen bg-background flex items-center justify-center text-muted-foreground text-xs tracking-widest-luxe uppercase">
        Loading…
      </div>
    );

  const Icon =
    (Icons as unknown as Record<string, Icons.LucideIcon>)[service.icon_name] ?? Icons.Sparkles;
  const packages: Package[] = Array.isArray(service.packages)
    ? (service.packages as unknown as Package[])
    : [];
  const faq: FaqItem[] = Array.isArray(service.faq) ? (service.faq as unknown as FaqItem[]) : [];

  return (
    <div className="bg-background min-h-screen">
      <Nav />
      <main>
        {/* Hero */}
        <section className="relative pt-40 pb-20 md:pt-48 md:pb-32 px-6 md:px-12 border-b border-border overflow-hidden">
          {service.hero_url && (
            <div className="absolute inset-0 -z-10">
              <img
                src={resolveImage(service.hero_url)}
                alt=""
                className="w-full h-full object-cover opacity-25"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background to-background/40" />
            </div>
          )}
          <div className="max-w-[1400px] mx-auto">
            <div className="text-[11px] tracking-widest-luxe uppercase text-muted-foreground mb-6">
              <Link to="/services" className="hover:text-gold transition-colors">
                Services
              </Link>
              <span className="mx-3 text-border">/</span>
              <span className="text-gold">{service.title}</span>
            </div>
            <Icon className="text-gold mb-6" size={36} strokeWidth={1.25} />
            <h1 className="font-display text-5xl md:text-7xl leading-[1.02] max-w-4xl">
              {service.title}
            </h1>
            <p className="mt-8 text-lg text-muted-foreground max-w-2xl leading-relaxed">
              {service.short_desc}
            </p>
          </div>
        </section>

        {/* Long description */}
        {service.long_desc && (
          <section className="px-6 md:px-12 py-20 md:py-28">
            <div className="max-w-3xl mx-auto">
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed whitespace-pre-line">
                {service.long_desc}
              </p>
            </div>
          </section>
        )}

        {/* Packages */}
        {packages.length > 0 && (
          <section className="px-6 md:px-12 py-20 md:py-28 bg-card">
            <div className="max-w-[1400px] mx-auto">
              <h2 className="font-display text-4xl md:text-5xl mb-16 text-center">Investment</h2>
              <div className="grid md:grid-cols-3 gap-px bg-border border border-border">
                {packages.map((p, i) => (
                  <motion.div
                    key={p.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: i * 0.1 }}
                    className="bg-background p-10"
                  >
                    <h3 className="font-display text-2xl mb-2">{p.name}</h3>
                    <div className="text-gold font-display text-3xl mb-6">{p.price}</div>
                    <ul className="space-y-3">
                      {p.features?.map((f) => (
                        <li key={f} className="text-sm text-muted-foreground flex gap-3">
                          <Icons.Check size={16} className="text-gold mt-0.5 shrink-0" /> {f}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* FAQ */}
        {faq.length > 0 && (
          <section className="px-6 md:px-12 py-20 md:py-28">
            <div className="max-w-3xl mx-auto">
              <h2 className="font-display text-4xl md:text-5xl mb-12 text-center">
                Frequently Asked
              </h2>
              <div className="divide-y divide-border border-y border-border">
                {faq.map((item, i) => (
                  <FaqRow key={i} item={item} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="py-28 px-6 md:px-12 border-t border-border">
          <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <h3 className="font-display text-3xl md:text-4xl">Ready to begin?</h3>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-3 bg-gold text-gold-foreground px-7 py-4 text-xs tracking-widest-luxe uppercase hover:bg-foreground transition-colors w-fit"
            >
              Book Consultation
              <Icons.ArrowRight
                size={14}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

function FaqRow({ item }: { item: FaqItem }) {
  const [open, setOpen] = useState(false);
  return (
    <button onClick={() => setOpen((v) => !v)} className="w-full text-left py-6 group">
      <div className="flex items-center justify-between gap-6">
        <span className="font-display text-xl group-hover:text-gold transition-colors">
          {item.q}
        </span>
        <Icons.Plus
          size={18}
          className={`text-gold transition-transform ${open ? "rotate-45" : ""}`}
        />
      </div>
      {open && <p className="mt-4 text-muted-foreground leading-relaxed">{item.a}</p>}
    </button>
  );
}
