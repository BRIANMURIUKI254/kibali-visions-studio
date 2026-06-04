-- 20260602100207_bf17afa6-21bd-4b15-b651-c3e3f0976698.sql

-- Roles
CREATE TYPE public.app_role AS ENUM ('admin', 'editor');

CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role public.app_role NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role public.app_role)
RETURNS BOOLEAN
LANGUAGE SQL STABLE SECURITY DEFINER SET search_path = public
AS $$ SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role) $$;

CREATE POLICY "Users read own roles" ON public.user_roles
FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Admins manage roles" ON public.user_roles
FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Updated at helper
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$ BEGIN NEW.updated_at = now(); RETURN NEW; END $$;

-- PROJECTS
CREATE TABLE public.projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  location TEXT,
  description TEXT,
  cover_url TEXT NOT NULL,
  gallery_urls JSONB NOT NULL DEFAULT '[]'::jsonb,
  video_url TEXT,
  client TEXT,
  date_text TEXT,
  featured BOOLEAN NOT NULL DEFAULT false,
  published BOOLEAN NOT NULL DEFAULT true,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.projects TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.projects TO authenticated;
GRANT ALL ON public.projects TO service_role;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Published projects public" ON public.projects FOR SELECT USING (published = true);
CREATE POLICY "Admins all projects" ON public.projects FOR ALL TO authenticated
USING (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'editor'))
WITH CHECK (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'editor'));
CREATE TRIGGER projects_updated BEFORE UPDATE ON public.projects FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- SERVICES
CREATE TABLE public.services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  icon_name TEXT NOT NULL DEFAULT 'Sparkles',
  short_desc TEXT NOT NULL,
  long_desc TEXT,
  hero_url TEXT,
  packages JSONB NOT NULL DEFAULT '[]'::jsonb,
  faq JSONB NOT NULL DEFAULT '[]'::jsonb,
  sort_order INT NOT NULL DEFAULT 0,
  published BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.services TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.services TO authenticated;
GRANT ALL ON public.services TO service_role;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Published services public" ON public.services FOR SELECT USING (published = true);
CREATE POLICY "Admins all services" ON public.services FOR ALL TO authenticated
USING (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'editor'))
WITH CHECK (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'editor'));
CREATE TRIGGER services_updated BEFORE UPDATE ON public.services FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- TESTIMONIALS
CREATE TABLE public.testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  event TEXT NOT NULL,
  quote TEXT NOT NULL,
  rating INT NOT NULL DEFAULT 5,
  image_url TEXT,
  sort_order INT NOT NULL DEFAULT 0,
  published BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.testimonials TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.testimonials TO authenticated;
GRANT ALL ON public.testimonials TO service_role;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Published testimonials public" ON public.testimonials FOR SELECT USING (published = true);
CREATE POLICY "Admins all testimonials" ON public.testimonials FOR ALL TO authenticated
USING (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'editor'))
WITH CHECK (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'editor'));
CREATE TRIGGER testimonials_updated BEFORE UPDATE ON public.testimonials FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- INQUIRIES
CREATE TABLE public.inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  event_type TEXT,
  event_date DATE,
  budget TEXT,
  message TEXT,
  archived BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT INSERT ON public.inquiries TO anon, authenticated;
GRANT SELECT, UPDATE, DELETE ON public.inquiries TO authenticated;
GRANT ALL ON public.inquiries TO service_role;
ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can submit inquiry" ON public.inquiries FOR INSERT
TO anon, authenticated WITH CHECK (
  length(name) BETWEEN 1 AND 120
  AND length(email) BETWEEN 3 AND 255
  AND (message IS NULL OR length(message) <= 5000)
);
CREATE POLICY "Admins read inquiries" ON public.inquiries FOR SELECT TO authenticated
USING (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'editor'));
CREATE POLICY "Admins update inquiries" ON public.inquiries FOR UPDATE TO authenticated
USING (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'editor'));
CREATE POLICY "Admins delete inquiries" ON public.inquiries FOR DELETE TO authenticated
USING (public.has_role(auth.uid(), 'admin'));


-- 20260602100227_18b2b6c8-6cec-427f-b7d4-61a276238bbf.sql
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY INVOKER SET search_path = public
AS $$ BEGIN NEW.updated_at = now(); RETURN NEW; END $$;

-- 20260602100239_59e1a419-be7c-49f6-a5b7-caf20caba30d.sql
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated, service_role;

-- 20260603060347_d5f69e18-56bc-4384-98a1-155f00f4cb18.sql
CREATE TABLE public.pricing_plans (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  tagline text,
  price text NOT NULL,
  billing_note text,
  category text,
  features jsonb NOT NULL DEFAULT '[]'::jsonb,
  highlight boolean NOT NULL DEFAULT false,
  cta_label text DEFAULT 'Book Consultation',
  sort_order integer NOT NULL DEFAULT 0,
  published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT ON public.pricing_plans TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.pricing_plans TO authenticated;
GRANT ALL ON public.pricing_plans TO service_role;

ALTER TABLE public.pricing_plans ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Published plans public"
ON public.pricing_plans FOR SELECT
USING (published = true);

CREATE POLICY "Admins manage plans"
ON public.pricing_plans FOR ALL
TO authenticated
USING (has_role(auth.uid(), 'admin'::app_role) OR has_role(auth.uid(), 'editor'::app_role))
WITH CHECK (has_role(auth.uid(), 'admin'::app_role) OR has_role(auth.uid(), 'editor'::app_role));

CREATE TRIGGER set_pricing_plans_updated_at
BEFORE UPDATE ON public.pricing_plans
FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 20260603060527_9ff65856-e27f-45c1-94a5-952091161345.sql
CREATE POLICY "Portfolio read public"
ON storage.objects FOR SELECT
USING (bucket_id = 'portfolio');

CREATE POLICY "Portfolio admins insert"
ON storage.objects FOR INSERT TO authenticated
WITH CHECK (bucket_id = 'portfolio' AND (has_role(auth.uid(), 'admin'::app_role) OR has_role(auth.uid(), 'editor'::app_role)));

CREATE POLICY "Portfolio admins update"
ON storage.objects FOR UPDATE TO authenticated
USING (bucket_id = 'portfolio' AND (has_role(auth.uid(), 'admin'::app_role) OR has_role(auth.uid(), 'editor'::app_role)));

CREATE POLICY "Portfolio admins delete"
ON storage.objects FOR DELETE TO authenticated
USING (bucket_id = 'portfolio' AND (has_role(auth.uid(), 'admin'::app_role) OR has_role(auth.uid(), 'editor'::app_role)));

-- 20260604082100_create_portfolio_bucket.sql
-- Storage bucket for admin image uploads (policies defined in earlier migration).
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'portfolio',
  'portfolio',
  false,
  52428800,
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif']
)
ON CONFLICT (id) DO NOTHING;


-- 20260604103000_seed_data.sql
-- Seed data migrated from dfyvxmklyqzzqpydmcds

-- pricing_plans
INSERT INTO public.pricing_plans (id, name, tagline, price, billing_note, category, features, highlight, cta_label, sort_order, published, created_at, updated_at) VALUES ('3e839699-fad4-40e1-be83-22ccb9175c20', 'Essential', 'Intimate ceremonies & elopements', '$3,500', 'starting', 'Weddings', '["6 hours coverage","1 lead photographer","300+ retouched photos","Online private gallery","Sneak peek within 72h"]'::jsonb, FALSE, 'Book Consultation', 10, TRUE, '2026-06-03T06:09:41.21172+00:00', '2026-06-03T06:09:41.21172+00:00') ON CONFLICT (id) DO NOTHING;
INSERT INTO public.pricing_plans (id, name, tagline, price, billing_note, category, features, highlight, cta_label, sort_order, published, created_at, updated_at) VALUES ('26739f8a-e446-487e-b90b-7824cea54b7c', 'Signature', 'Our most-loved wedding package', '$8,500', 'starting', 'Weddings', '["10 hours coverage","2 photographers","Cinematic film 5–7 min","500+ retouched photos","Engagement session","Premium heirloom album"]'::jsonb, TRUE, 'Book Consultation', 20, TRUE, '2026-06-03T06:09:41.21172+00:00', '2026-06-03T06:09:41.21172+00:00') ON CONFLICT (id) DO NOTHING;
INSERT INTO public.pricing_plans (id, name, tagline, price, billing_note, category, features, highlight, cta_label, sort_order, published, created_at, updated_at) VALUES ('7b31755d-d216-46e2-909b-9f941ca7202d', 'Cinematic Legacy', 'Full-day, multi-cam, destination', '$15,000', 'starting', 'Weddings', '["Unlimited coverage","3 photographers + 2 cinematographers","Feature film 10–15 min","Highlight reel 3 min","1,000+ retouched photos","Drone aerial coverage","Same-day edit available"]'::jsonb, FALSE, 'Book Consultation', 30, TRUE, '2026-06-03T06:09:41.21172+00:00', '2026-06-03T06:09:41.21172+00:00') ON CONFLICT (id) DO NOTHING;
INSERT INTO public.pricing_plans (id, name, tagline, price, billing_note, category, features, highlight, cta_label, sort_order, published, created_at, updated_at) VALUES ('c562de7d-81e9-4427-b422-1a533e8da71c', 'Brand Story', 'Founder-led brand films', '$6,500', 'project', 'Corporate & Brand', '["1-day shoot","Director + DP + sound","2–3 min hero film","Vertical social cutdowns","Color & sound mix","Licensed music"]'::jsonb, TRUE, 'Book Consultation', 40, TRUE, '2026-06-03T06:09:41.21172+00:00', '2026-06-03T06:09:41.21172+00:00') ON CONFLICT (id) DO NOTHING;
INSERT INTO public.pricing_plans (id, name, tagline, price, billing_note, category, features, highlight, cta_label, sort_order, published, created_at, updated_at) VALUES ('9bb8d703-5c7b-478d-bc29-ccfa3d9b640d', 'Campaign Production', 'Full-scale commercial shoot', '$25,000', 'starting', 'Corporate & Brand', '["Multi-day production","Full crew incl. art dept.","Cinema-grade equipment","Casting & locations","Hero film + cutdowns","Stills package","Post including grade & VFX"]'::jsonb, FALSE, 'Book Consultation', 50, TRUE, '2026-06-03T06:09:41.21172+00:00', '2026-06-03T06:09:41.21172+00:00') ON CONFLICT (id) DO NOTHING;

-- projects
INSERT INTO public.projects (id, slug, title, category, location, description, cover_url, gallery_urls, video_url, client, date_text, featured, published, sort_order, created_at, updated_at) VALUES ('ea0df711-592c-4125-a914-677c2df30337', 'aurelia-james-lake-como', 'Aurelia & James', 'Wedding', 'Lake Como, Italy', 'A three-day celebration on the shores of Lake Como — quiet morning prep, a candlelit ceremony at Villa del Balbianello, and a black-tie dinner under the stars.', '/src/assets/work-wedding.jpg', '["/src/assets/work-wedding.jpg","/src/assets/work-portrait.jpg","/src/assets/work-drone.jpg"]'::jsonb, NULL, 'Whitlock Family', 'June 2025', TRUE, TRUE, 1, '2026-06-02T10:02:58.258361+00:00', '2026-06-02T10:02:58.258361+00:00') ON CONFLICT (id) DO NOTHING;
INSERT INTO public.projects (id, slug, title, category, location, description, cover_url, gallery_urls, video_url, client, date_text, featured, published, sort_order, created_at, updated_at) VALUES ('6ff963d4-beea-4772-b18b-10678411d265', 'summit-keynote', 'Pan-African Leadership Summit', 'Corporate', 'Nairobi, Kenya', 'Three days, two stages, twelve speakers. Full event coverage, broadcast livestream, and a recap film that opened the following year''s keynote.', '/src/assets/work-corporate.jpg', '["/src/assets/work-corporate.jpg"]'::jsonb, NULL, 'Kasai Group', 'March 2025', TRUE, TRUE, 2, '2026-06-02T10:02:58.258361+00:00', '2026-06-02T10:02:58.258361+00:00') ON CONFLICT (id) DO NOTHING;
INSERT INTO public.projects (id, slug, title, category, location, description, cover_url, gallery_urls, video_url, client, date_text, featured, published, sort_order, created_at, updated_at) VALUES ('dfda5ff4-5d9f-467e-9849-3b61c67b46b6', 'maison-noir-ss25', 'Maison Noir SS25', 'Commercial', 'Paris, France', 'Editorial campaign for the Spring/Summer 25 collection. Shot over two days in a 19th-century atelier with natural and tungsten mixed lighting.', '/src/assets/work-fashion.jpg', '["/src/assets/work-fashion.jpg","/src/assets/work-portrait.jpg"]'::jsonb, NULL, 'Maison Noir', 'February 2025', TRUE, TRUE, 3, '2026-06-02T10:02:58.258361+00:00', '2026-06-02T10:02:58.258361+00:00') ON CONFLICT (id) DO NOTHING;
INSERT INTO public.projects (id, slug, title, category, location, description, cover_url, gallery_urls, video_url, client, date_text, featured, published, sort_order, created_at, updated_at) VALUES ('2faad9cb-6883-4b7d-98c0-50da2b35c91c', 'cape-horizon', 'Cape Horizon', 'Drone', 'Western Cape, South Africa', 'Aerial cinematography series along the Atlantic coast for a luxury travel brand''s flagship campaign.', '/src/assets/work-drone.jpg', '["/src/assets/work-drone.jpg"]'::jsonb, NULL, 'Borealis Travel', 'November 2024', FALSE, TRUE, 4, '2026-06-02T10:02:58.258361+00:00', '2026-06-02T10:02:58.258361+00:00') ON CONFLICT (id) DO NOTHING;
INSERT INTO public.projects (id, slug, title, category, location, description, cover_url, gallery_urls, video_url, client, date_text, featured, published, sort_order, created_at, updated_at) VALUES ('03e1add2-ca0c-4eee-88ea-2c1e6c2227e3', 'etudes-no-7', 'Études No. 7', 'Portrait', 'Studio', 'An ongoing fine-art portrait series exploring light, stillness, and presence.', '/src/assets/work-portrait.jpg', '["/src/assets/work-portrait.jpg","/src/assets/work-fashion.jpg"]'::jsonb, NULL, 'Personal Work', '2024', FALSE, TRUE, 5, '2026-06-02T10:02:58.258361+00:00', '2026-06-02T10:02:58.258361+00:00') ON CONFLICT (id) DO NOTHING;
INSERT INTO public.projects (id, slug, title, category, location, description, cover_url, gallery_urls, video_url, client, date_text, featured, published, sort_order, created_at, updated_at) VALUES ('a0cb2b67-24a6-4c52-8253-7089e438ef32', 'atelier-borealis', 'Atelier Borealis', 'Commercial', 'Stockholm, Sweden', 'Brand campaign for an independent fragrance house — product, lifestyle, and short film.', '/src/assets/work-brand.jpg', '["/src/assets/work-brand.jpg"]'::jsonb, NULL, 'Atelier Borealis', 'September 2024', FALSE, TRUE, 6, '2026-06-02T10:02:58.258361+00:00', '2026-06-02T10:02:58.258361+00:00') ON CONFLICT (id) DO NOTHING;

-- services
INSERT INTO public.services (id, slug, title, icon_name, short_desc, long_desc, hero_url, packages, faq, sort_order, published, created_at, updated_at) VALUES ('f75f71f3-b4d3-4834-ad37-5fd82049a083', 'wedding-photography', 'Wedding Photography', 'Heart', 'Documentary-led wedding imagery that honors the quiet, telling moments.', 'From getting-ready to last dance, we shoot in an unobtrusive editorial style. Deliverables include a private online gallery, fully retouched hero images, and an heirloom album option.', NULL, '[]'::jsonb, '[]'::jsonb, 1, TRUE, '2026-06-02T10:02:58.258361+00:00', '2026-06-02T10:02:58.258361+00:00') ON CONFLICT (id) DO NOTHING;
INSERT INTO public.services (id, slug, title, icon_name, short_desc, long_desc, hero_url, packages, faq, sort_order, published, created_at, updated_at) VALUES ('4ab3a734-f3c0-46a5-91f5-5ffe13da8727', 'wedding-videography', 'Wedding Videography', 'Film', 'Cinematic films edited with the rhythm of feature cinema.', 'Multi-cam coverage, drone aerials, and color-graded films delivered in 4K. Choose from a 3-minute highlight, a 12-minute feature, or a full ceremony cut.', NULL, '[]'::jsonb, '[]'::jsonb, 2, TRUE, '2026-06-02T10:02:58.258361+00:00', '2026-06-02T10:02:58.258361+00:00') ON CONFLICT (id) DO NOTHING;
INSERT INTO public.services (id, slug, title, icon_name, short_desc, long_desc, hero_url, packages, faq, sort_order, published, created_at, updated_at) VALUES ('3f3e45a3-d096-4a51-b354-2812c099d5c1', 'corporate-photography', 'Corporate Photography', 'Briefcase', 'Editorial portraits and event coverage for global brands.', 'Executive headshots, conference documentation, and brand lifestyle imagery shot to your guidelines.', NULL, '[]'::jsonb, '[]'::jsonb, 3, TRUE, '2026-06-02T10:02:58.258361+00:00', '2026-06-02T10:02:58.258361+00:00') ON CONFLICT (id) DO NOTHING;
INSERT INTO public.services (id, slug, title, icon_name, short_desc, long_desc, hero_url, packages, faq, sort_order, published, created_at, updated_at) VALUES ('145a5ea6-d62c-42ed-ab57-7b1fc8d76088', 'corporate-videography', 'Corporate Videography', 'Video', 'Brand films, executive interviews and product launches.', 'Concept-to-delivery production for keynote opens, recruitment, and campaign assets.', NULL, '[]'::jsonb, '[]'::jsonb, 4, TRUE, '2026-06-02T10:02:58.258361+00:00', '2026-06-02T10:02:58.258361+00:00') ON CONFLICT (id) DO NOTHING;
INSERT INTO public.services (id, slug, title, icon_name, short_desc, long_desc, hero_url, packages, faq, sort_order, published, created_at, updated_at) VALUES ('c595fc3b-b2bf-44be-abe7-344e2ce81cc0', 'event-coverage', 'Event Coverage', 'CalendarCheck', 'Full event documentation from gala dinners to summits.', 'One to three shooters depending on scale, with same-day social cuts available.', NULL, '[]'::jsonb, '[]'::jsonb, 5, TRUE, '2026-06-02T10:02:58.258361+00:00', '2026-06-02T10:02:58.258361+00:00') ON CONFLICT (id) DO NOTHING;
INSERT INTO public.services (id, slug, title, icon_name, short_desc, long_desc, hero_url, packages, faq, sort_order, published, created_at, updated_at) VALUES ('5cbd3a8b-0074-4042-a0c6-e978fc72bcad', 'drone-services', 'Drone Services', 'Plane', 'Licensed aerial cinematography for landscapes and venues.', 'FAA-certified pilots, 4K HDR aerials, and approved coverage planning.', NULL, '[]'::jsonb, '[]'::jsonb, 6, TRUE, '2026-06-02T10:02:58.258361+00:00', '2026-06-02T10:02:58.258361+00:00') ON CONFLICT (id) DO NOTHING;
INSERT INTO public.services (id, slug, title, icon_name, short_desc, long_desc, hero_url, packages, faq, sort_order, published, created_at, updated_at) VALUES ('0ed7b7d5-2dc3-4988-a474-a65209f91b0b', 'livestream-production', 'Livestream Production', 'Radio', 'Multi-cam livestreams with broadcast-grade direction.', 'Up to six cameras, vision mixing, lower-thirds, and simulcast to YouTube, LinkedIn, and Vimeo.', NULL, '[]'::jsonb, '[]'::jsonb, 7, TRUE, '2026-06-02T10:02:58.258361+00:00', '2026-06-02T10:02:58.258361+00:00') ON CONFLICT (id) DO NOTHING;
INSERT INTO public.services (id, slug, title, icon_name, short_desc, long_desc, hero_url, packages, faq, sort_order, published, created_at, updated_at) VALUES ('f0afb7a7-01bb-437b-9c48-226a8156d751', 'social-content', 'Social Media Content', 'Sparkles', 'Vertical-first reels and stills designed for the feed.', 'Monthly content sprints, on-brand graphics, and analytics-driven iteration.', NULL, '[]'::jsonb, '[]'::jsonb, 8, TRUE, '2026-06-02T10:02:58.258361+00:00', '2026-06-02T10:02:58.258361+00:00') ON CONFLICT (id) DO NOTHING;

-- testimonials
INSERT INTO public.testimonials (id, name, event, quote, rating, image_url, sort_order, published, created_at, updated_at) VALUES ('7997367f-42cf-4be3-aaab-f04e48b31ade', 'Aurelia & James Whitlock', 'Destination Wedding · Lake Como', 'Kibali didn''t just photograph our wedding — they authored its memory. Each frame feels like a still from a film we''d want to watch forever.', 5, NULL, 1, TRUE, '2026-06-02T10:02:58.258361+00:00', '2026-06-02T10:02:58.258361+00:00') ON CONFLICT (id) DO NOTHING;
INSERT INTO public.testimonials (id, name, event, quote, rating, image_url, sort_order, published, created_at, updated_at) VALUES ('33d5168b-165f-4d96-909f-b53b75a12530', 'Marcus Devereux', 'Chief Brand Officer, Maison Noir', 'The team brought editorial sensibility and broadcast precision to our SS25 campaign. The deliverables exceeded the brief in every dimension.', 5, NULL, 2, TRUE, '2026-06-02T10:02:58.258361+00:00', '2026-06-02T10:02:58.258361+00:00') ON CONFLICT (id) DO NOTHING;
INSERT INTO public.testimonials (id, name, event, quote, rating, image_url, sort_order, published, created_at, updated_at) VALUES ('e24ca386-d5dd-4add-ba85-0d868a024674', 'Dr. Imani Okafor', 'Pan-African Leadership Summit', 'Three days, two stages, twelve speakers — flawless coverage. The recap film opened our next year''s keynote.', 5, NULL, 3, TRUE, '2026-06-02T10:02:58.258361+00:00', '2026-06-02T10:02:58.258361+00:00') ON CONFLICT (id) DO NOTHING;



-- 20260604120000_site_settings.sql
-- Singleton row for site-wide settings (social links, etc.)
CREATE TABLE public.site_settings (
  id TEXT PRIMARY KEY DEFAULT 'default' CHECK (id = 'default'),
  instagram_url TEXT NOT NULL DEFAULT '',
  facebook_url TEXT NOT NULL DEFAULT '',
  youtube_url TEXT NOT NULL DEFAULT '',
  tiktok_url TEXT NOT NULL DEFAULT '',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

INSERT INTO public.site_settings (id) VALUES ('default') ON CONFLICT (id) DO NOTHING;

GRANT SELECT ON public.site_settings TO anon, authenticated;
GRANT INSERT, UPDATE ON public.site_settings TO authenticated;
GRANT ALL ON public.site_settings TO service_role;

ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Site settings public read" ON public.site_settings
  FOR SELECT USING (true);

CREATE POLICY "Admins manage site settings" ON public.site_settings
  FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'editor'))
  WITH CHECK (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'editor'));

CREATE TRIGGER site_settings_updated
  BEFORE UPDATE ON public.site_settings
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
