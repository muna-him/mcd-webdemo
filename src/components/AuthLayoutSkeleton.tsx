import { Skeleton } from "./ui/skeleton";

export function AuthLayoutSkeleton() {
  return (
    <div className="flex min-h-screen bg-[hsl(40,20%,97%)]">
      {/* Dark obsidian sidebar skeleton */}
      <div className="w-[260px] hidden md:flex flex-col bg-obsidian border-r border-white/10 p-4 space-y-6">
        <div className="flex items-center gap-3 px-2">
          <Skeleton className="h-10 w-10 rounded-xl bg-white/10" />
          <div className="space-y-1">
            <Skeleton className="h-4 w-20 bg-white/10" />
            <Skeleton className="h-3 w-14 bg-white/5" />
          </div>
        </div>

        <div className="space-y-3 px-2">
          <Skeleton className="h-3 w-16 bg-white/10" />
          <Skeleton className="h-10 w-full rounded-xl bg-white/10" />
          <Skeleton className="h-10 w-full rounded-xl bg-white/10" />
          <Skeleton className="h-10 w-full rounded-xl bg-white/10" />
        </div>

        <div className="space-y-3 px-2">
          <Skeleton className="h-3 w-20 bg-white/10" />
          <Skeleton className="h-10 w-full rounded-xl bg-white/10" />
          <Skeleton className="h-10 w-full rounded-xl bg-white/10" />
          <Skeleton className="h-10 w-full rounded-xl bg-white/10" />
        </div>

        <div className="mt-auto px-2 pt-4 border-t border-white/10">
          <div className="flex items-center gap-3">
            <Skeleton className="h-9 w-9 rounded-full bg-white/15" />
            <div className="space-y-1.5 flex-1">
              <Skeleton className="h-3.5 w-24 bg-white/15" />
              <Skeleton className="h-2.5 w-32 bg-white/10" />
            </div>
          </div>
        </div>
      </div>

      {/* Content area */}
      <div className="flex-1 p-6 md:p-8 space-y-6 max-w-7xl">
        <div className="flex justify-between items-center">
          <div className="space-y-2">
            <Skeleton className="h-8 w-56 rounded-lg" />
            <Skeleton className="h-4 w-72" />
          </div>
          <Skeleton className="h-10 w-28 rounded-xl" />
        </div>
        <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-32 rounded-2xl" />
          ))}
        </div>
        <Skeleton className="h-96 rounded-2xl" />
      </div>
    </div>
  );
}
