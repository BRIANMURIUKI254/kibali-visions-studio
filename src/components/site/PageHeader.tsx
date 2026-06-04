import { Link } from "@tanstack/react-router";

export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
}) {
  return (
    <section className="relative pt-40 pb-16 md:pt-48 md:pb-24 px-6 md:px-12 border-b border-border">
      <div className="max-w-[1400px] mx-auto">
        <div className="text-[11px] tracking-widest-luxe uppercase text-muted-foreground mb-6">
          <Link to="/" className="hover:text-gold transition-colors">
            Home
          </Link>
          <span className="mx-3 text-border">/</span>
          <span className="text-gold">{eyebrow}</span>
        </div>
        <h1 className="font-display text-5xl md:text-7xl leading-[1.02] max-w-4xl">{title}</h1>
        {description && (
          <p className="mt-6 text-muted-foreground text-base md:text-lg max-w-2xl leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
