const brands = [
  "MAISON NOIR", "AURELIA", "BOREALIS", "ATELIER 9",
  "VOGUE EAST", "KASAI GROUP", "ÉLAN", "NORDIC HOUSE",
  "RIVA & CO", "SOMMET", "LUMEN", "CASA VERDE",
];

export function LogoMarquee() {
  return (
    <section className="py-20 border-y border-border bg-card overflow-hidden">
      <p className="text-center text-[11px] tracking-widest-luxe uppercase text-muted-foreground mb-10">
        Trusted by leading brands
      </p>
      <div className="relative">
        <div className="flex gap-16 animate-[marquee_40s_linear_infinite] whitespace-nowrap">
          {[...brands, ...brands].map((b, i) => (
            <span
              key={i}
              className="font-display text-2xl md:text-3xl tracking-[0.2em] text-muted-foreground/50 hover:text-gold transition-colors"
            >
              {b}
            </span>
          ))}
        </div>
      </div>
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
