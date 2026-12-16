import Link from "next/link";

import { PhotoSlot } from "@/components/ui/PhotoSlot";

export interface HeroCommunityProps {
  nextEvent?: {
    slug: string;
    title: string;
    startsAt: string;
  };
  photoUrl?: string;
}

function formatEventDate(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Date TBA";
  }

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    timeZone: "Asia/Kolkata",
  }).format(date);
}

export function HeroCommunity({
  nextEvent,
  photoUrl,
}: HeroCommunityProps) {
  return (
    <section
      aria-label="CoRE community"
      className="mx-auto w-full max-w-md"
    >
      <div className="w-full overflow-hidden rounded-sm">
        <PhotoSlot
          aspect="4:3"
          src={photoUrl}
          alt="CoRE team members working together"
          placeholder="Photo here: team at work"
          className="rounded-sm"
        />

        {nextEvent && (
          <Link
            href={`/events?event=${encodeURIComponent(nextEvent.slug)}`}
            className="flex min-w-0 items-center gap-4 border border-t-0 border-line bg-card px-4 py-3 transition-colors hover:bg-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fg"
          >
            <time
              dateTime={nextEvent.startsAt}
              className="shrink-0 font-mono text-xs text-fg3"
            >
              {formatEventDate(nextEvent.startsAt)}
            </time>

            <span className="min-w-0 flex-1 text-sm font-medium text-fg">
              {nextEvent.title}
            </span>

            <span className="shrink-0 text-sm text-fg3" aria-hidden="true">
              →
            </span>
            <span className="sr-only">View event</span>
          </Link>
        )}
      </div>
    </section>
  );
}
