import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import {
  Camera,
  Clapperboard,
  Building2,
  Film,
  CalendarRange,
  Plane,
  Radio,
  Instagram,
  Church,
  ArrowUpRight,
} from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const services = [
  {
    icon: Camera,
    title: "Wedding Photography",
    desc: "Documentary-led wedding imagery that honors the quiet, telling moments.",
    to: "/services/wedding-photography",
  },
  {
    icon: Clapperboard,
    title: "Wedding Videography",
    desc: "Cinematic films edited with the rhythm of feature cinema.",
    to: "/services/wedding-videography",
  },
  {
    icon: Church,
    title: "Traditional Wedding Photography",
    desc: "Cultural ceremonies, vibrant attire and ancestral rituals captured with reverence.",
    to: "/contact",
  },
  {
    icon: Building2,
    title: "Corporate Photography",
    desc: "Editorial portraits and event coverage for global brands.",
    to: "/services/corporate-photography",
  },
  {
    icon: Film,
    title: "Corporate Videography",
    desc: "Brand films, executive interviews and product launches.",
    to: "/services/corporate-videography",
  },
  {
    icon: CalendarRange,
    title: "Event Coverage",
    desc: "Full event documentation — from gala dinners to summits.",
    to: "/services/event-coverage",
  },
  {
    icon: Plane,
    title: "Drone Services",
    desc: "Licensed aerial cinematography for landscapes and venues.",
    to: "/services/drone-services",
  },
  {
    icon: Radio,
    title: "Livestream Production",
    desc: "Multi-cam livestreams with broadcast-grade direction.",
    to: "/services/livestream-production",
  },
  {
    icon: Instagram,
    title: "Social Content",
    desc: "Vertical-first reels and stills designed for the feed.",
    to: "/services/social-content",
  },
];

export function Services() {
  return (
    <section id="services" className="relative py-20 md:py-28 px-6 md:px-12 bg-card">
      <div className="max-w-[1400px] mx-auto">
        <SectionHeading
          eyebrow="What We Offer"
          title={
            <>
              A full atelier of{" "}
              <span className="italic font-light text-gradient-gold">visual craft</span>.
            </>
          }
          description="Nine disciplines, one team. Each engagement is bespoke — scoped, art-directed and delivered to international standards."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border mt-12 md:mt-16 border border-border">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, delay: i * 0.05 }}
            >
              <Link
                to={s.to}
                className="group relative block bg-card p-8 md:p-10 hover:bg-background transition-colors duration-500 h-full"
              >
                <s.icon className="text-gold mb-8" size={28} strokeWidth={1.25} />
                <h3 className="font-display text-xl md:text-2xl leading-snug mb-3">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-8">{s.desc}</p>
                <div className="flex items-center gap-2 text-[11px] tracking-widest-luxe uppercase text-gold opacity-70 group-hover:opacity-100 transition-opacity">
                  Learn more
                  <ArrowUpRight
                    size={14}
                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
