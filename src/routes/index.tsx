import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { FeaturedWork } from "@/components/site/FeaturedWork";
import { Services } from "@/components/site/Services";
import { About } from "@/components/site/About";
import { LogoMarquee } from "@/components/site/LogoMarquee";
import { Testimonials } from "@/components/site/Testimonials";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kibali Pictures — Luxury Photography & Cinematic Videography" },
      { name: "description", content: "Capturing stories and creating timeless memories. Luxury photography & cinematic videography for weddings, brands, events and corporate experiences." },
      { property: "og:title", content: "Kibali Pictures — Luxury Photography & Cinematic Videography" },
      { property: "og:description", content: "Cinematic storytelling for weddings, brands and corporate experiences." },
      { property: "og:type", content: "website" },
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
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
