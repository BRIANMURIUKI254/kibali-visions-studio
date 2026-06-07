import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { SectionHeading } from "./SectionHeading";

// Editorial photography by real photographers (Unsplash CDN).
const items = [
  {
    src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=80",
    label: "Aurelia & James",
    cat: "Wedding",
    span: "row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1559223607-a43c990c692c?auto=format&fit=crop&w=1200&q=80",
    label: "Summit Keynote",
    cat: "Corporate",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1485875437342-9b39470b3d95?auto=format&fit=crop&w=1400&q=80",
    label: "Maison Noir SS25",
    cat: "Fashion",
    span: "row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80",
    label: "Cape Horizon",
    cat: "Drone",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1200&q=80",
    label: "Études No. 7",
    cat: "Portrait",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=80",
    label: "Atelier Borealis",
    cat: "Brand Campaign",
    span: "",
  },
];

export function FeaturedWork() {
  return (
    <section id="work" className="relative py-20 md:py-28 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16">
          <SectionHeading
            eyebrow="Featured Work"
            title={
              <>
                A curated <span className="italic font-light text-gradient-gold">portfolio</span> of
                moments.
              </>
            }
          />
          <Link
            to="/portfolio"
            className="text-xs tracking-widest-luxe uppercase text-muted-foreground hover:text-gold transition-colors"
          >
            View all →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-[260px] md:auto-rows-[300px] gap-4 md:gap-6">
          {items.map((it, i) => (
            <motion.figure
              key={it.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9, delay: i * 0.08, ease: [0.2, 0.8, 0.2, 1] }}
              className={`relative overflow-hidden group cursor-pointer ${it.span}`}
            >
              <img
                src={it.src}
                alt={it.label}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/10 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-700" />
              <figcaption className="absolute bottom-0 left-0 right-0 p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-700">
                <span className="text-gold text-[10px] tracking-widest-luxe uppercase">
                  {it.cat}
                </span>
                <h3 className="font-display text-2xl md:text-3xl text-foreground mt-1">
                  {it.label}
                </h3>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
