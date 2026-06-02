import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import wedding from "@/assets/work-wedding.jpg";
import corporate from "@/assets/work-corporate.jpg";
import drone from "@/assets/work-drone.jpg";
import fashion from "@/assets/work-fashion.jpg";
import brand from "@/assets/work-brand.jpg";
import portrait from "@/assets/work-portrait.jpg";

const items = [
  { src: wedding, label: "Aurelia & James", cat: "Wedding", span: "row-span-2" },
  { src: corporate, label: "Summit Keynote", cat: "Corporate", span: "" },
  { src: fashion, label: "Maison Noir SS25", cat: "Fashion", span: "row-span-2" },
  { src: drone, label: "Cape Horizon", cat: "Drone", span: "" },
  { src: portrait, label: "Études No. 7", cat: "Portrait", span: "" },
  { src: brand, label: "Atelier Borealis", cat: "Brand Campaign", span: "" },
];

export function FeaturedWork() {
  return (
    <section id="work" className="relative py-28 md:py-40 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16 md:mb-24">
          <SectionHeading
            eyebrow="Featured Work"
            title={<>A curated <span className="italic font-light text-gradient-gold">portfolio</span> of moments.</>}
          />
          <a
            href="#"
            className="text-xs tracking-widest-luxe uppercase text-muted-foreground hover:text-gold transition-colors"
          >
            View all →
          </a>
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
