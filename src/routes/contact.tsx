import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { PageHeader } from "@/components/site/PageHeader";
import { Contact } from "@/components/site/Contact";

const SITE = "https://kibali-visions-studio.lovable.app";
const TITLE = "Contact — Book Kibali Pictures";
const DESC =
  "Inquire about a wedding, brand film, corporate event or commercial shoot. We respond within one business day with a tailored proposal.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE}/contact` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
    ],
    links: [{ rel: "canonical", href: `${SITE}/contact` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ContactPage",
          url: `${SITE}/contact`,
          name: TITLE,
          description: DESC,
        }),
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="bg-background min-h-screen">
      <Nav />
      <main>
        <PageHeader
          eyebrow="Begin a Conversation"
          title={
            <>
              Let's craft something{" "}
              <span className="italic font-light text-gradient-gold">unforgettable</span>.
            </>
          }
          description="Share a few details about your event, brand or vision. A senior producer will respond within one business day."
        />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
