import { useQuery } from "@tanstack/react-query";
import { Instagram, Facebook, Youtube, type LucideIcon } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { TikTokIcon } from "@/components/icons/TikTok";

export type SocialPlatform = "instagram" | "facebook" | "youtube" | "tiktok";

export type SocialLink = {
  platform: SocialPlatform;
  label: string;
  url: string;
};

export const SOCIAL_FIELDS: {
  key: keyof SiteSettingsSocial;
  platform: SocialPlatform;
  label: string;
  placeholder: string;
}[] = [
  {
    key: "instagram_url",
    platform: "instagram",
    label: "Instagram",
    placeholder: "https://instagram.com/yourstudio",
  },
  {
    key: "facebook_url",
    platform: "facebook",
    label: "Facebook",
    placeholder: "https://facebook.com/yourstudio",
  },
  {
    key: "youtube_url",
    platform: "youtube",
    label: "YouTube",
    placeholder: "https://youtube.com/@yourstudio",
  },
  {
    key: "tiktok_url",
    platform: "tiktok",
    label: "TikTok",
    placeholder: "https://tiktok.com/@yourstudio",
  },
];

export type SiteSettingsSocial = {
  instagram_url: string;
  facebook_url: string;
  youtube_url: string;
  tiktok_url: string;
};

const DEFAULT_SETTINGS: SiteSettingsSocial = {
  instagram_url: "",
  facebook_url: "",
  youtube_url: "",
  tiktok_url: "",
};

export const SOCIAL_ICONS: Record<
  SocialPlatform,
  LucideIcon | typeof TikTokIcon
> = {
  instagram: Instagram,
  facebook: Facebook,
  youtube: Youtube,
  tiktok: TikTokIcon,
};

export function settingsToSocialLinks(settings: SiteSettingsSocial | null | undefined): SocialLink[] {
  const s = settings ?? DEFAULT_SETTINGS;
  return SOCIAL_FIELDS.map(({ key, platform, label }) => ({
    platform,
    label,
    url: (s[key] ?? "").trim(),
  })).filter((l) => l.url.length > 0);
}

export function useSiteSettings() {
  return useQuery({
    queryKey: ["site_settings"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("site_settings")
        .select("instagram_url, facebook_url, youtube_url, tiktok_url")
        .eq("id", "default")
        .maybeSingle();
      if (error) throw error;
      return { ...DEFAULT_SETTINGS, ...data };
    },
    staleTime: 1000 * 60 * 5,
  });
}

export function useSocialLinks() {
  const q = useSiteSettings();
  return {
    ...q,
    links: settingsToSocialLinks(q.data),
  };
}
