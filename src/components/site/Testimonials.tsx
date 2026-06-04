import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const items = [
  {
    name: "Aurelia & James Whitlock",
    event: "Destination Wedding · Lake Como",
    quote:
      "Kibali didn't just photograph our wedding — they authored its memory. Each frame feels like a still from a film we'd want to watch forever.",
  },
  {
    name: "Marcus Devereux",
    event: "Chief Brand Officer, Maison Noir",
    quote:
      "The team brought editorial sensibility and broadcast precision to our SS25 campaign. The deliverables exceeded the brief in every dimension.",
  },
  {
    name: "Dr. Imani Okafor",
    event: "Pan-African Leadership Summit",
    quote:
      "Three days, two stages, twelve speakers — flawless coverage. The recap film opened our next year's keynote.",
  },
];

export function Testimonials() {
  return (
    <section className="relative py-28 md:py-40 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto">
        <SectionHeading
          eyebrow="In Their Words"
          title={
            <>
              Quiet praise from{" "}
              <span className="italic font-light text-gradient-gold">remarkable</span> clients.
            </>
          }
          align="center"
        />

        <div className="grid md:grid-cols-3 gap-6 md:gap-8 mt-16 md:mt-24">
          {items.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: i * 0.12 }}
              className="relative bg-card p-10 border border-border hover:border-gold/40 transition-colors duration-500"
            >
              <Quote className="text-gold mb-6" size={28} strokeWidth={1.25} />
              <div className="flex gap-1 mb-6">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} size={14} className="fill-gold text-gold" />
                ))}
              </div>
              <blockquote className="font-display text-xl leading-snug text-foreground">
                "{t.quote}"
              </blockquote>
              <figcaption className="mt-8 pt-6 border-t border-border">
                <div className="text-sm text-foreground">{t.name}</div>
                <div className="text-[11px] tracking-widest-luxe uppercase text-muted-foreground mt-1">
                  {t.event}
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
