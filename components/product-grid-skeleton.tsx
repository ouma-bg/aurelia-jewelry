export function ProductGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <div className="mx-auto max-w-2xl text-center">
        <div className="mx-auto h-3 w-32 animate-pulse bg-[color:var(--gold)]/25" />
        <div className="mx-auto mt-5 h-12 w-80 max-w-full animate-pulse bg-[rgb(var(--surface-muted))]" />
        <div className="mx-auto mt-4 h-4 w-full max-w-lg animate-pulse bg-[rgb(var(--surface-muted))]" />
      </div>
      <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {Array.from({ length: count }).map((_, index) => (
          <div
            key={index}
            className="overflow-hidden border border-[color:var(--gold)]/15 bg-[rgb(var(--surface-muted)/0.35)]"
          >
            <div className="aspect-[4/5] animate-pulse bg-[rgb(var(--surface-muted))]" />
            <div className="space-y-3 p-5">
              <div className="h-5 w-3/4 animate-pulse bg-[rgb(var(--surface-muted))]" />
              <div className="h-4 w-1/2 animate-pulse bg-[rgb(var(--surface-muted))]" />
              <div className="h-6 w-24 animate-pulse bg-[color:var(--gold)]/20" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
