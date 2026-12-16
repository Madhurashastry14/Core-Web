import Link from "next/link";

export type SectionKeyword =
  | "FEATURED" | "UPCOMING" | "COMMUNITY" | "PROJECTS" | "EVENTS"
  | "PEOPLE" | "LEADERBOARD" | "RECOGNITION" | "GALLERY" | "ABOUT"
  | "JOIN" | "ADMIN";

export interface SectionHeaderProps {
  keyword: SectionKeyword;
  descriptor: string;
  description?: string;
  descriptionBelow?: boolean;
  action?: { label: string; href: string };
  as?: "h1" | "h2";
}

export function SectionHeader({
  keyword,
  descriptor,
  description,
  descriptionBelow = false,
  action,
  as: Heading = "h2",
}: SectionHeaderProps) {
  return (
    <div className={`border-b border-div pb-4 ${descriptionBelow ? "" : "md:flex md:items-end md:justify-between md:gap-8"}`}>
      <Heading className="min-w-0 break-words">
        <span className="font-display block text-3xl leading-none sm:text-5xl lg:text-6xl">
          {keyword}
        </span>
        <span className="text-outline mt-2 block text-3xl leading-tight sm:text-5xl lg:text-6xl">
          {descriptor}
        </span>
      </Heading>
      {(description || action) && (
        <div className={descriptionBelow ? "mt-2 max-w-md" : "mt-4 max-w-md md:mt-0 md:text-right"}>
          {description && <p className="text-sm text-fg2">{description}</p>}
          {action && (
            <Link
              href={action.href}
              className="mt-2 inline-flex min-h-11 min-w-11 items-center text-sm font-semibold uppercase text-fg hover:underline"
            >
              {action.label}
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
