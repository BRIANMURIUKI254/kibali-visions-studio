import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { PageHeader } from "@/components/site/PageHeader";
import { LogoMarquee } from "@/components/site/LogoMarquee";
import about from "@/assets/about-portrait.jpg";
import { Award, Camera, Globe2, Heart } from "lucide-react";

const SITE = "https://kibali-visions-studio.lovable.app";
const TITLE = "About — Kibali Pictures Studio";
const DESC =
  "Founded as a boutique atelier, Kibali Pictures crafts cinematic photography and films for couples, brands and institutions across three continents.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE}/about` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
    ],
    links: [{ rel: "canonical", href: `${SITE}/about` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "AboutPage",
          url: `${SITE}/about`,
          name: TITLE,
          description: DESC,
        }),
      },
    ],
  }),
  component: AboutPage,
});

const values = [
  {
    icon: Camera,
    title: "Cinematic Craft",
    body: "Every frame is composed with intention — lighting, motion and color graded to feature-film standards.",
  },
  {
    icon: Heart,
    title: "Emotional Truth",
    body: "We chase the unguarded, the tender, the magnificent — the moments that define a life or a brand.",
  },
  {
    icon: Globe2,
    title: "Worldwide Studio",
    body: "Production crews across Europe, Africa and the Americas. We arrive prepared, anywhere.",
  },
  {
    icon: Award,
    title: "Award-Winning",
    body: "Featured in Vogue, Harper's Bazaar and recognized by international wedding & advertising bodies.",
  },
];

const timeline = [
  {
    year: "2017",
    title: "Founded in Paris",
    body: "An atelier of two photographers and a single Arri cinema rig.",
  },
  {
    year: "2020",
    title: "First international campaign",
    body: "Maison Noir SS21 — shot across three continents in four weeks.",
  },
  {
    year: "2023",
    title: "The cinema department",
    body: "Formalized our motion practice with full-time colorists and editors.",
  },
  {
    year: "2026",
    title: "500+ stories told",
    body: "Now serving discerning clients in 18 countries — and counting.",
  },
];

function AboutPage() {
  return (
    <div className="bg-background min-h-screen">
      <Nav />
      <main>
        <PageHeader
          eyebrow="The Studio"
          title={
            <>
              A boutique atelier for{" "}
              <span className="italic font-light text-gradient-gold">timeless</span> visual
              storytelling.
            </>
          }
          description="Founded in Paris, raised on the world's most cinematic landscapes. We are camera operators, colorists, editors and art directors — all under one roof."
        />

        <section className="px-6 md:px-12 py-20 md:py-28">
          <div className="max-w-[1400px] mx-auto grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 1.05 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1.2, ease: [0.2, 0.8, 0.2, 1] }}
              className="relative aspect-[4/5] overflow-hidden"
            >
              <img
                src={about}
                alt="Founder, Kibali Pictures"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute -bottom-px -right-px w-32 h-32 border-r-2 border-b-2 border-gold" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              <h2 className="font-display text-4xl md:text-5xl leading-[1.05]">
                We are not vendors. We are{" "}
                <span className="italic font-light text-gradient-gold">collaborators</span>.
              </h2>
              <p className="mt-8 text-muted-foreground text-lg leading-relaxed">
                Kibali Pictures was born from a conviction that the most important moments of a life
                — and the most important statements of a brand — deserve more than competent
                coverage. They deserve direction.
              </p>
              <p className="mt-5 text-muted-foreground text-lg leading-relaxed">
                Our work is editorial in eye, cinematic in motion, and always driven by the people
                in front of the lens. We sketch, scout and storyboard before a single frame is
                captured.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="bg-card border-y border-border px-6 md:px-12 py-20 md:py-28">
          <div className="max-w-[1400px] mx-auto">
            <h2 className="font-display text-4xl md:text-5xl mb-16 text-center">Our values</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border border border-border">
              {values.map((v, i) => (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.08 }}
                  className="bg-background p-10"
                >
                  <v.icon size={28} strokeWidth={1.25} className="text-gold mb-6" />
                  <h3 className="font-display text-2xl mb-3">{v.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{v.body}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 md:px-12 py-20 md:py-28">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-4xl md:text-5xl mb-16 text-center">A short history</h2>
            <ol className="relative border-l border-border ml-3 space-y-12">
              {timeline.map((t, i) => (
                <motion.li
                  key={t.year}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.08 }}
                  className="pl-8 relative"
                >
                  <span className="absolute -left-[7px] top-2 w-3 h-3 bg-gold rounded-full" />
                  <div className="text-gold text-xs tracking-widest-luxe uppercase">{t.year}</div>
                  <h3 className="font-display text-2xl mt-2">{t.title}</h3>
                  <p className="text-muted-foreground mt-2 leading-relaxed">{t.body}</p>
                </motion.li>
              ))}
            </ol>
          </div>
        </section>

        <LogoMarquee />
      </main>
      <Footer />
    </div>
  );
}
