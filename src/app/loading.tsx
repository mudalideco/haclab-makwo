export default function Loading() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      {/* Nav skeleton */}
      <div className="border-b border-[var(--border)]">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
          <div className="h-8 w-32 animate-pulse rounded bg-[var(--surface)]" />
          <div className="hidden gap-6 md:flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="h-4 w-16 animate-pulse rounded bg-[var(--surface)]"
              />
            ))}
          </div>
        </div>
      </div>

      {/* Hero skeleton */}
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-4">
        <div className="mx-auto h-12 w-3/4 max-w-2xl animate-pulse rounded bg-[var(--surface)] md:h-16" />
        <div className="mx-auto mt-4 h-4 w-1/2 max-w-md animate-pulse rounded bg-[var(--surface)]" />
        <div className="mt-8 h-12 w-48 animate-pulse rounded-xl bg-[var(--surface)]" />
      </div>

      {/* Content skeletons */}
      <div className="mx-auto max-w-7xl space-y-4 px-4 py-20">
        <div className="grid gap-4 md:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="h-32 animate-pulse rounded-xl bg-[var(--surface)]"
            />
          ))}
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-48 animate-pulse rounded-xl bg-[var(--surface)]"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
