import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

// Real, human-photographed editorial imagery (Unsplash CDN).
const slides = [
  {
    src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2000&q=80",
    eyebrow: "Wedding Films",
    line1: "Capturing Stories.",
    accent: "Creating",
    line2: "Timeless Memories.",
  },
  {
    src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=2000&q=80",
    eyebrow: "Cinematic Coverage",
    line1: "Every Frame.",
    accent: "Crafted",
    line2: "With Intention.",
  },
  {
    src: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=2000&q=80",
    eyebrow: "Editorial Portraits",
    line1: "Light. Shadow.",
    accent: "Elegance",
    line2: "Made Eternal.",
  },
  {
    src: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=2000&q=80",
    eyebrow: "Destination Weddings",
    line1: "Across Continents.",
    accent: "Crafted",
    line2: "For Forever.",
  },
];

export function Hero() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % slides.length), 6500);
    return () => clearInterval(t);
  }, []);

  const current = slides[idx];

  return (
    <section className="relative h-screen w-full overflow-hidden">
      <AnimatePresence mode="sync">
        <motion.div
          key={idx}
          initial={{ opacity: 0, scale: 1.15 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.6, ease: [0.2, 0.8, 0.2, 1] }}
          className="absolute inset-0"
        >
          <img
            src={current.src}
            alt={current.eyebrow}
            width={1920}
            height={1280}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/85 via-background/35 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-background/40" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 h-full max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col justify-center pt-24 md:pt-32">
        <AnimatePresence mode="wait">
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-3 mb-8">
              <span className="h-px w-12 bg-gold" />
              <span className="text-gold text-xs tracking-widest-luxe uppercase">
                {current.eyebrow}
              </span>
            </div>

            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[1.02] text-foreground">
              {current.line1}
              <br />
              <span className="italic font-light text-gradient-gold">{current.accent}</span>
              <br />
              {current.line2}
            </h1>

            <p className="mt-8 text-base md:text-lg text-muted-foreground max-w-xl leading-relaxed">
              Luxury photography & cinematic videography for weddings, brands, events and corporate
              experiences.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="/portfolio"
                className="group inline-flex items-center gap-3 bg-gold text-gold-foreground px-7 py-4 text-xs tracking-widest-luxe uppercase hover:bg-foreground transition-colors duration-500"
              >
                View Portfolio
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="/services"
                className="group inline-flex items-center gap-3 border border-foreground/30 text-foreground px-7 py-4 text-xs tracking-widest-luxe uppercase hover:border-gold hover:text-gold transition-colors duration-500"
              >
                Our Services
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-10 left-6 md:left-12 z-10 flex items-center gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setIdx(i)}
            aria-label={`Slide ${i + 1}`}
            className="group relative h-px w-12 bg-foreground/20 overflow-hidden"
          >
            <span
              className={`absolute inset-0 bg-gold origin-left transition-transform duration-500 ${
                i === idx ? "scale-x-100" : "scale-x-0 group-hover:scale-x-50"
              }`}
            />
          </button>
        ))}
        <span className="ml-3 text-[10px] tracking-widest-luxe uppercase text-muted-foreground">
          {String(idx + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
        </span>
      </div>
    </section>
  );
}
