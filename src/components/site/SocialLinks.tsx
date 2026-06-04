import { SOCIAL_ICONS, useSocialLinks, type SocialPlatform } from "@/lib/social-links";

type SocialLinksProps = {
  iconSize?: number;
  className?: string;
};

export function SocialLinks({ iconSize = 16, className = "" }: SocialLinksProps) {
  const { links, isLoading } = useSocialLinks();

  if (isLoading || links.length === 0) return null;

  return (
    <div className={`flex items-center gap-5 ${className}`}>
      {links.map(({ platform, label, url }) => (
        <SocialIconLink key={platform} platform={platform} label={label} url={url} size={iconSize} />
      ))}
    </div>
  );
}

function SocialIconLink({
  platform,
  label,
  url,
  size,
}: {
  platform: SocialPlatform;
  label: string;
  url: string;
  size: number;
}) {
  const Icon = SOCIAL_ICONS[platform];
  const href = url.startsWith("http") ? url : `https://${url}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="text-muted-foreground hover:text-gold transition-colors"
    >
      {platform === "tiktok" ? (
        <Icon size={size} />
      ) : (
        <Icon size={size} strokeWidth={1.5} />
      )}
    </a>
  );
}
