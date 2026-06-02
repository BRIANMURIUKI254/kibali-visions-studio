import { motion } from "framer-motion";
import { Phone, Mail, MessageCircle, MapPin, ArrowRight } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

export function Contact() {
  return (
    <section id="contact" className="relative py-28 md:py-40 px-6 md:px-12 bg-card">
      <div className="max-w-[1400px] mx-auto grid lg:grid-cols-5 gap-12 lg:gap-20">
        <div className="lg:col-span-2">
          <SectionHeading
            eyebrow="Begin a Conversation"
            title={<>Let's craft something <span className="italic font-light text-gradient-gold">unforgettable</span>.</>}
            description="Tell us about your event, brand or vision. We respond within one business day with a tailored proposal."
          />

          <div className="mt-12 space-y-5">
            <a href="https://wa.me/" className="flex items-center gap-4 group">
              <span className="w-12 h-12 border border-border group-hover:border-gold flex items-center justify-center transition-colors">
                <MessageCircle size={18} className="text-gold" />
              </span>
              <div>
                <div className="text-[10px] tracking-widest-luxe uppercase text-muted-foreground">WhatsApp</div>
                <div className="text-sm group-hover:text-gold transition-colors">+1 (555) 010-0420</div>
              </div>
            </a>
            <a href="tel:+15550100420" className="flex items-center gap-4 group">
              <span className="w-12 h-12 border border-border group-hover:border-gold flex items-center justify-center transition-colors">
                <Phone size={18} className="text-gold" />
              </span>
              <div>
                <div className="text-[10px] tracking-widest-luxe uppercase text-muted-foreground">Call</div>
                <div className="text-sm group-hover:text-gold transition-colors">+1 (555) 010-0420</div>
              </div>
            </a>
            <a href="mailto:studio@kibalipictures.com" className="flex items-center gap-4 group">
              <span className="w-12 h-12 border border-border group-hover:border-gold flex items-center justify-center transition-colors">
                <Mail size={18} className="text-gold" />
              </span>
              <div>
                <div className="text-[10px] tracking-widest-luxe uppercase text-muted-foreground">Email</div>
                <div className="text-sm group-hover:text-gold transition-colors">studio@kibalipictures.com</div>
              </div>
            </a>
            <div className="flex items-center gap-4">
              <span className="w-12 h-12 border border-border flex items-center justify-center">
                <MapPin size={18} className="text-gold" />
              </span>
              <div>
                <div className="text-[10px] tracking-widest-luxe uppercase text-muted-foreground">Studio</div>
                <div className="text-sm">Atelier 9 · 42 Rue Saint-Honoré</div>
              </div>
            </div>
          </div>
        </div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9 }}
          onSubmit={(e) => e.preventDefault()}
          className="lg:col-span-3 bg-background p-8 md:p-12 border border-border"
        >
          <div className="grid sm:grid-cols-2 gap-6">
            <Field label="Full Name" name="name" />
            <Field label="Email" name="email" type="email" />
            <Field label="Phone" name="phone" />
            <Field label="Event Type" name="eventType" placeholder="Wedding, Brand, Corporate…" />
            <Field label="Event Date" name="date" type="date" />
            <Field label="Budget Range" name="budget" placeholder="$5k – $50k+" />
          </div>
          <div className="mt-6">
            <Field label="Tell us about your vision" name="message" textarea />
          </div>
          <button
            type="submit"
            className="mt-10 group inline-flex items-center gap-3 bg-gold text-gold-foreground px-8 py-4 text-xs tracking-widest-luxe uppercase hover:bg-foreground transition-colors duration-500"
          >
            Send Inquiry
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </button>
        </motion.form>
      </div>
    </section>
  );
}

function Field({
  label, name, type = "text", placeholder, textarea,
}: { label: string; name: string; type?: string; placeholder?: string; textarea?: boolean }) {
  const cls =
    "w-full bg-transparent border-b border-border focus:border-gold outline-none py-3 text-sm text-foreground placeholder:text-muted-foreground/60 transition-colors";
  return (
    <label className="block">
      <span className="block text-[10px] tracking-widest-luxe uppercase text-muted-foreground mb-2">
        {label}
      </span>
      {textarea ? (
        <textarea name={name} rows={4} placeholder={placeholder} className={cls} />
      ) : (
        <input name={name} type={type} placeholder={placeholder} className={cls} />
      )}
    </label>
  );
}
