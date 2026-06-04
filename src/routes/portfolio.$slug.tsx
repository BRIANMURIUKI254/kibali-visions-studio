import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { resolveImage } from "@/lib/image-resolver";
import { listPortfolioFolderImages } from "@/lib/storage";

function parseGalleryUrls(raw: unknown): string[] {
  if (Array.isArray(raw)) return raw.filter((u): u is string => typeof u === "string");
  if (typeof raw === "string") {
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.filter((u): u is string => typeof u === "string") : [];
    } catch {
      return [];
    }
  }
  return [];
}

function imageDedupeKey(url: string): string {
  if (url.startsWith("/")) return url;
  try {
    return new URL(url).pathname;
  } catch {
    return url;
  }
}

export const Route = createFileRoute("/portfolio/$slug")({
  component: ProjectPage,
  errorComponent: ({ error }) => (
    <div className="min-h-screen flex items-center justify-center text-muted-foreground">
      {error.message}
    </div>
  ),
  notFoundComponent: () => (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 text-muted-foreground">
      <p>Project not found.</p>
      <Link to="/portfolio" className="text-gold uppercase tracking-widest-luxe text-xs">
        Back to portfolio
      </Link>
    </div>
  ),
});

function ProjectPage() {
  const { slug } = Route.useParams();
  const { data: project, isLoading } = useQuery({
    queryKey: ["project", slug],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .eq("slug", slug)
        .eq("published", true)
        .maybeSingle();
      if (error) throw error;
      if (!data) throw notFound();
      return data;
    },
  });

  const { data: folderImages = [] } = useQuery({
    queryKey: ["project-folder-images", slug, project?.category],
    enabled: !!project,
    queryFn: () => listPortfolioFolderImages(project!.slug, project!.category ?? undefined),
  });

  const gallery = useMemo(() => {
    if (!project) return [];
    const fromDb = parseGalleryUrls(project.gallery_urls);
    const seen = new Set<string>();
    return [...fromDb, ...folderImages].filter((url) => {
      const resolved = resolveImage(url);
      if (!resolved) return false;
      const k = imageDedupeKey(resolved);
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });
  }, [project, folderImages]);

  if (isLoading || !project) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center text-muted-foreground text-xs tracking-widest-luxe uppercase">
        Loading…
      </div>
    );
  }

  return (
    <div className="bg-background min-h-screen">
      <Nav />
      <main>
        {/* Hero */}
        <section className="relative h-[80vh] min-h-[600px] overflow-hidden">
          <motion.img
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2, ease: [0.2, 0.8, 0.2, 1] }}
            src={resolveImage(project.cover_url)}
            alt={project.title}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-background/30" />
          <div className="absolute inset-x-0 bottom-0 max-w-[1400px] mx-auto px-6 md:px-12 pb-16">
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 text-[11px] tracking-widest-luxe uppercase text-muted-foreground hover:text-gold mb-8"
            >
              <ArrowLeft size={14} /> Back to Portfolio
            </Link>
            <span className="text-gold text-[11px] tracking-widest-luxe uppercase">
              {project.category}
            </span>
            <h1 className="font-display text-5xl md:text-7xl mt-3 leading-[1.02]">
              {project.title}
            </h1>
          </div>
        </section>

        {/* Meta + Description */}
        <section className="py-20 md:py-28 px-6 md:px-12">
          <div className="max-w-[1400px] mx-auto grid lg:grid-cols-3 gap-12">
            <aside className="space-y-6">
              {project.location && <Meta label="Location" value={project.location} />}
              {project.date_text && <Meta label="Date" value={project.date_text} />}
              <Meta label="Category" value={project.category} />
            </aside>
            <div className="lg:col-span-2">
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed whitespace-pre-line">
                {project.description}
              </p>
            </div>
          </div>
        </section>

        {/* Gallery — all photos in this folder */}
        {gallery.length > 0 && (
          <section className="px-6 md:px-12 pb-28">
            <div className="max-w-[1400px] mx-auto">
              <h2 className="font-display text-3xl md:text-4xl mb-10">Gallery</h2>
              <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 md:gap-6 [column-fill:_balance]">
                {gallery.map((g, i) => (
                  <figure
                    key={`${imageDedupeKey(g)}-${i}`}
                    className="mb-5 md:mb-6 break-inside-avoid overflow-hidden group"
                  >
                    <img
                      src={resolveImage(g)}
                      alt={`${project.title} — photo ${i + 1}`}
                      loading="lazy"
                      className="w-full h-auto block transition-transform duration-[1200ms] ease-out group-hover:scale-[1.02]"
                    />
                  </figure>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Video */}
        {project.video_url && (
          <section className="px-6 md:px-12 pb-28">
            <div className="max-w-[1400px] mx-auto aspect-video bg-card">
              <iframe
                src={project.video_url}
                className="w-full h-full"
                allow="autoplay; fullscreen"
              />
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="py-28 px-6 md:px-12 bg-card border-t border-border">
          <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <h3 className="font-display text-3xl md:text-4xl">Have a project in mind?</h3>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-3 bg-gold text-gold-foreground px-7 py-4 text-xs tracking-widest-luxe uppercase hover:bg-foreground transition-colors w-fit"
            >
              Start a Conversation
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-[10px] tracking-widest-luxe uppercase text-gold mb-1">{label}</div>
      <div className="text-sm text-foreground">{value}</div>
    </div>
  );
}
