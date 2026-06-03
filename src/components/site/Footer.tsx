import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-20">
        <div className="grid md:grid-cols-12 gap-12">
          <div className="md:col-span-5">
            <div className="flex items-baseline gap-2">
              <span className="font-display text-2xl">Kibali</span>
              <span className="text-gold text-xs tracking-widest-luxe uppercase">Pictures</span>
            </div>
            <p className="mt-6 text-sm text-muted-foreground max-w-sm leading-relaxed">
              A boutique photography and cinematic videography studio serving discerning
              clients across three continents.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="mt-8 flex border-b border-border focus-within:border-gold transition-colors">
              <input
                type="email"
                placeholder="Subscribe to the journal"
                className="flex-1 bg-transparent outline-none py-3 text-sm placeholder:text-muted-foreground/60"
              />
              <button className="text-[10px] tracking-widest-luxe uppercase text-gold">Join</button>
            </form>
          </div>

          <FooterCol title="Studio" links={[
            { label: "About", to: "/about" },
            { label: "Portfolio", to: "/portfolio" },
            { label: "Pricing", to: "/pricing" },
            { label: "Contact", to: "/contact" },
          ]} />
          <FooterCol title="Services" links={[
            { label: "Weddings", to: "/services" },
            { label: "Corporate", to: "/services" },
            { label: "Brand Films", to: "/services" },
            { label: "Aerial", to: "/services" },
          ]} />
          <FooterCol title="Contact" links={[
            { label: "studio@kibalipictures.com", to: "/contact" },
            { label: "+1 (555) 010-0420", to: "/contact" },
            { label: "Atelier 9, Paris", to: "/contact" },
          ]} />
        </div>

        <div className="mt-20 pt-8 border-t border-border flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <p className="text-[11px] tracking-widest-luxe uppercase text-muted-foreground">
            © {new Date().getFullYear()} Kibali Pictures — All rights reserved
          </p>
          <div className="flex items-center gap-5">
            <a href="https://instagram.com" aria-label="Instagram" className="text-muted-foreground hover:text-gold transition-colors"><Instagram size={16} /></a>
            <a href="https://facebook.com" aria-label="Facebook" className="text-muted-foreground hover:text-gold transition-colors"><Facebook size={16} /></a>
            <a href="https://youtube.com" aria-label="YouTube" className="text-muted-foreground hover:text-gold transition-colors"><Youtube size={16} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { label: string; to: string }[] }) {
  return (
    <div className="md:col-span-2">
      <h4 className="font-display text-sm text-gold mb-5 tracking-wide">{title}</h4>
      <ul className="space-y-3">
        {links.map((l, i) => (
          <li key={i}>
            <Link to={l.to} className="text-sm text-muted-foreground hover:text-foreground transition-colors">{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
