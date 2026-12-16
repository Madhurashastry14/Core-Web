import { Mail, Globe } from "lucide-react";

export type SocialPlatform = "github" | "linkedin" | "instagram" | "email" | "website";
export type SocialType = SocialPlatform | "youtube";
export interface SocialLinkItem {
  type: SocialType;
  url: string;
  label?: string;
}

export interface SocialLinksProps {
  links: {
    platform?: SocialPlatform;
    type?: SocialType;
    url: string;
    label?: string;
  }[];
  size?: "sm" | "md";
  className?: string;
}

function BrandIcon({
  platform,
  size,
}: {
  platform: SocialType;
  size: number;
}) {
  if (platform === "github") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 .297C5.37.297 0 5.67 0 12.297c0 5.302 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.744.083-.729.083-.729 1.205.084 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.332-5.467-5.93 0-1.31.468-2.382 1.235-3.222-.135-.303-.54-1.523.117-3.176 0 0 1.005-.322 3.3 1.23A11.52 11.52 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.28-1.552 3.285-1.23 3.285-1.23.657 1.653.252 2.873.12 3.176.765.84 1.232 1.912 1.232 3.222 0 4.61-2.807 5.623-5.479 5.921.43.372.823 1.102.823 2.222 0 1.606-.014 2.896-.014 3.286 0 .315.216.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
      </svg>
    );
  }

  if (platform === "linkedin") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.064 2.064 0 110-4.128 2.064 2.064 0 010 4.128zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    );
  }

  if (platform === "instagram") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M7.8 2h8.4A5.8 5.8 0 0122 7.8v8.4a5.8 5.8 0 01-5.8 5.8H7.8A5.8 5.8 0 012 16.2V7.8A5.8 5.8 0 017.8 2zm0 2A3.8 3.8 0 004 7.8v8.4A3.8 3.8 0 007.8 20h8.4a3.8 3.8 0 003.8-3.8V7.8A3.8 3.8 0 0016.2 4H7.8zm8.9 1.5a1.4 1.4 0 110 2.8 1.4 1.4 0 010-2.8zM12 7a5 5 0 110 10 5 5 0 010-10zm0 2a3 3 0 100 6 3 3 0 000-6z" />
      </svg>
    );
  }

  if (platform === "youtube") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M23.5 6.2a3 3 0 00-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 00.5 6.2 31 31 0 000 12a31 31 0 00.5 5.8 3 3 0 002.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 002.1-2.1A31 31 0 0024 12a31 31 0 00-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
      </svg>
    );
  }

  const Icon = platform === "email" ? Mail : Globe;
  return <Icon size={size} aria-hidden="true" />;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function normalizeSafeHref(platform: SocialType, rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  if (platform === "email") {
    const address = trimmed.toLowerCase().startsWith("mailto:")
      ? trimmed.slice(7).trim()
      : trimmed;
    return EMAIL_REGEX.test(address) ? `mailto:${address}` : null;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

export function SocialLinks({ links, size = "md", className = "" }: SocialLinksProps) {
  const valid = links.flatMap((item) => {
    const platform = item.platform ?? item.type;
    if (!platform) return [];
    const href = normalizeSafeHref(platform, item.url);
    if (!href) return [];
    return [{ ...item, platform, href }];
  });

  if (valid.length === 0) return null;

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      {valid.map((item, index) => {
        const iconSize = size === "sm" ? 18 : 20;
        const ariaLabel =
          item.label?.trim() ||
          `${item.platform.charAt(0).toUpperCase()}${item.platform.slice(1)} profile`;

        return (
          <a
            key={`${item.platform}-${index}`}
            href={item.href}
            target={item.platform === "email" ? undefined : "_blank"}
            rel={item.platform === "email" ? undefined : "noopener noreferrer"}
            aria-label={ariaLabel}
            className={`inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent text-fg2 hover:border-line hover:bg-card-hover hover:text-fg ${
              size === "sm" ? "h-11 w-11" : "h-11 w-11"
            }`}
          >
            <BrandIcon platform={item.platform} size={iconSize} />
          </a>
        );
      })}
    </div>
  );
}
