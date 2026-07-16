import { Skeleton } from "./ui/skeleton";

export function AuthLayoutSkeleton() {
  return (
    <div className="flex min-h-screen bg-background">
      {/* Dark sidebar skeleton */}
      <div className="w-64 hidden md:flex flex-col bg-[hsl(20,25%,12%)] p-4 space-y-6">
        <div className="flex items-center gap-2 px-2">
          <Skeleton className="h-8 w-8 rounded-md bg-white/10" />
          <Skeleton className="h-4 w-16 bg-white/10" />
        </div>

        <div className="space-y-4 px-2">
          <Skeleton className="h-3 w-16 bg-white/10" />
          <Skeleton className="h-9 w-full rounded-lg bg-white/10" />
          <Skeleton className="h-9 w-full rounded-lg bg-white/10" />
          <Skeleton className="h-9 w-full rounded-lg bg-white/10" />
        </div>

        <div className="space-y-4 px-2">
          <Skeleton className="h-3 w-16 bg-white/10" />
          <Skeleton className="h-9 w-full rounded-lg bg-white/10" />
          <Skeleton className="h-9 w-full rounded-lg bg-white/10" />
        </div>

        <div className="mt-auto px-2">
          <div className="flex items-center gap-2.5 px-2 py-2">
            <Skeleton className="h-8 w-8 rounded-full bg-white/10" />
            <div className="space-y-1.5 flex-1">
              <Skeleton className="h-3 w-20 bg-white/10" />
              <Skeleton className="h-2.5 w-28 bg-white/10" />
            </div>
          </div>
        </div>
      </div>

      {/* Content area */}
      <div className="flex-1 p-4 md:p-6 space-y-4">
        <Skeleton className="h-8 w-48 rounded-lg" />
        <Skeleton className="h-4 w-64" />
        <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-28 rounded-xl" />
          ))}
        </div>
        <Skeleton className="h-64 rounded-xl" />
      </div>
    </div>
  );
}
