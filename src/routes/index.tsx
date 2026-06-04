import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { FeaturedWork } from "@/components/site/FeaturedWork";
import { Services } from "@/components/site/Services";
import { About } from "@/components/site/About";
import { LogoMarquee } from "@/components/site/LogoMarquee";
import { Testimonials } from "@/components/site/Testimonials";
import { Footer } from "@/components/site/Footer";

const SITE = "https://kibali-visions-studio.lovable.app";
const TITLE = "Kibali Pictures — Luxury Wedding, Brand & Cinematic Videography";
const DESC =
  "Award-winning luxury photography and cinematic videography studio. Wedding films, brand campaigns, corporate events, fashion editorials and aerial work for discerning clients worldwide.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      {
        name: "keywords",
        content:
          "luxury wedding photography, cinematic videography, wedding films, brand films, corporate videography, aerial drone, fashion photography, Kibali Pictures",
      },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE}/` },
      { property: "og:site_name", content: "Kibali Pictures" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
    ],
    links: [{ rel: "canonical", href: `${SITE}/` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "@id": `${SITE}/#business`,
          name: "Kibali Pictures",
          description: DESC,
          url: SITE,
          image: `${SITE}/og-cover.jpg`,
          priceRange: "$$$",
          telephone: "+1-555-010-0420",
          email: "studio@kibalipictures.com",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Atelier 9, 42 Rue Saint-Honoré",
            addressLocality: "Paris",
            addressCountry: "FR",
          },
          sameAs: ["https://instagram.com", "https://facebook.com", "https://youtube.com"],
          areaServed: "Worldwide",
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="bg-background text-foreground min-h-screen">
      <Nav />
      <main>
        <Hero />
        <FeaturedWork />
        <Services />
        <About />
        <LogoMarquee />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
