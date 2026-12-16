
import { Skeleton } from "@/components/ui/skeleton";

interface HeroCommunitySkeletonProps {
  showNextEvent?: boolean;
}

export function HeroCommunitySkeleton({
  showNextEvent = true,
}: HeroCommunitySkeletonProps) {
  return (
    <section
      aria-label="Loading CoRE community section"
      aria-busy="true"
      className="mx-auto w-full max-w-md"
    >
      <div className="w-full">
        <Skeleton className="aspect-[4/3] w-full rounded-sm" />

        {showNextEvent && (
          <div className="flex items-center gap-4 border border-t-0 border-line bg-card px-4 py-3">
            <Skeleton className="h-4 w-12 shrink-0" />
            <Skeleton className="h-4 min-w-0 flex-1" />
            <Skeleton className="h-4 w-4 shrink-0" />
          </div>
        )}
      </div>
    </section>
  );
}
