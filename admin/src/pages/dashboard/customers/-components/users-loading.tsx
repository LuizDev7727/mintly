import { Skeleton } from "@/components/ui/skeleton"

// Mirrors UsersCard (avatar + name, email and date lines) and UsersPagination's
// bar, so the real content replaces this without a layout shift. The count
// matches the page size of get-customers.
const PLACEHOLDER_COUNT = 10

function UsersCardSkeleton() {
  return (
    <div className="flex items-start gap-x-3 rounded-lg border bg-card p-4">
      <Skeleton className="size-10 shrink-0 rounded-full" />
      <div className="min-w-0 flex-1 space-y-2">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-3 w-44" />
        <Skeleton className="h-3 w-28" />
      </div>
    </div>
  )
}

export function UsersLoading() {
  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: PLACEHOLDER_COUNT }, (_, index) => (
          <UsersCardSkeleton key={index} />
        ))}
      </div>

      <div className="flex items-center justify-between gap-x-2">
        <Skeleton className="h-3 w-20" />
        <div className="flex items-center gap-x-2">
          <Skeleton className="size-8" />
          <Skeleton className="size-8" />
          <Skeleton className="h-3 w-16" />
          <Skeleton className="size-8" />
          <Skeleton className="size-8" />
        </div>
      </div>
    </div>
  )
}
