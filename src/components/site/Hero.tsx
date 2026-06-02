import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import heroImg from "@/assets/hero-portrait.jpg";

export function Hero() {
  return (
    <section className="relative h-screen min-h-[680px] w-full overflow-hidden">
      {/* Background */}
      <motion.div
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease: [0.2, 0.8, 0.2, 1] }}
        className="absolute inset-0"
      >
        <img
          src={heroImg}
          alt="Cinematic portrait by Kibali Pictures"
          width={1920}
          height={1280}
          className="w-full h-full object-cover object-center"
        />
        {/* Cinematic overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-background/85 via-background/35 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-background/40" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 h-full max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="max-w-2xl"
        >
          <div className="flex items-center gap-3 mb-8">
            <span className="h-px w-12 bg-gold" />
            <span className="text-gold text-xs tracking-widest-luxe uppercase">
              Cinematic Storytellers
            </span>
          </div>

          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[1.02] text-foreground">
            Capturing Stories.
            <br />
            <span className="italic font-light text-gradient-gold">Creating</span>
            <br />
            Timeless Memories.
          </h1>

          <p className="mt-8 text-base md:text-lg text-muted-foreground max-w-xl leading-relaxed">
            Luxury photography & cinematic videography for weddings, brands, events,
            and corporate experiences.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#work"
              className="group inline-flex items-center gap-3 bg-gold text-gold-foreground px-7 py-4 text-xs tracking-widest-luxe uppercase hover:bg-foreground transition-colors duration-500"
            >
              View Portfolio
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center gap-3 border border-foreground/30 text-foreground px-7 py-4 text-xs tracking-widest-luxe uppercase hover:border-gold hover:text-gold transition-colors duration-500"
            >
              Book Consultation
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-10"
      >
        <span className="text-[10px] tracking-widest-luxe uppercase text-muted-foreground">
          Scroll
        </span>
        <div className="h-12 w-px bg-gradient-to-b from-gold to-transparent relative overflow-hidden">
          <motion.div
            animate={{ y: ["0%", "100%"] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-0 h-4 w-px bg-gold"
          />
        </div>
      </motion.div>
    </section>
  );
}
