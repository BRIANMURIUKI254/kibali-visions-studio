import { motion } from "framer-motion";
import about from "@/assets/about-portrait.jpg";

const stats = [
  { n: "500+", l: "Projects Completed" },
  { n: "250+", l: "Happy Clients" },
  { n: "8+", l: "Years Experience" },
  { n: "20+", l: "Corporate Partners" },
];

export function About() {
  return (
    <section id="about" className="relative py-28 md:py-40 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, scale: 1.05 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.2, ease: [0.2, 0.8, 0.2, 1] }}
          className="relative aspect-[4/5] overflow-hidden"
        >
          <img
            src={about}
            alt="Kibali Pictures founder"
            loading="lazy"
            className="w-full h-full object-cover"
          />
          <div className="absolute -bottom-px -right-px w-32 h-32 border-r-2 border-b-2 border-gold" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="h-px w-8 bg-gold" />
            <span className="text-gold text-[11px] tracking-widest-luxe uppercase">The Studio</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05]">
            Every moment deserves to be preserved with
            <span className="italic font-light text-gradient-gold"> excellence</span>.
          </h2>
          <p className="mt-8 text-muted-foreground text-base md:text-lg leading-relaxed">
            Through photography and cinematic filmmaking, we transform ordinary moments
            into extraordinary visual stories. Our studio partners with discerning
            couples, brands, and institutions across three continents.
          </p>

          <div className="grid grid-cols-2 gap-px bg-border mt-12 border border-border">
            {stats.map((s) => (
              <div key={s.l} className="bg-background p-6">
                <div className="font-display text-3xl md:text-4xl text-gold">{s.n}</div>
                <div className="mt-1 text-[11px] tracking-widest-luxe uppercase text-muted-foreground">
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
