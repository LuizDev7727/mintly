import { Skeleton } from "@/components/ui/skeleton"

export function SearchResultsSkeleton() {
  return (
    <div
      role="status"
      aria-label="Searching"
      className="flex flex-col gap-1 p-1"
    >
      <Skeleton className="mx-2 my-1.5 h-3 w-12" />

      <div className="flex items-start gap-2 px-2 py-1.5">
        <Skeleton className="aspect-video h-9 shrink-0 rounded-sm" />
        <div className="flex min-w-0 flex-1 flex-col gap-1.5 py-0.5">
          <Skeleton className="h-3.5 w-2/5" />
          <Skeleton className="h-3 w-3/5" />
        </div>
      </div>

      <div className="flex items-start gap-2 px-2 py-1.5">
        <Skeleton className="aspect-video h-9 shrink-0 rounded-sm" />
        <div className="flex min-w-0 flex-1 flex-col gap-1.5 py-0.5">
          <Skeleton className="h-3.5 w-1/3" />
          <Skeleton className="h-3 w-1/2" />
        </div>
      </div>

      <div className="flex items-start gap-2 px-2 py-1.5">
        <Skeleton className="aspect-video h-9 shrink-0 rounded-sm" />
        <div className="flex min-w-0 flex-1 flex-col gap-1.5 py-0.5">
          <Skeleton className="h-3.5 w-1/2" />
          <Skeleton className="h-3 w-2/3" />
        </div>
      </div>
    </div>
  )
}
