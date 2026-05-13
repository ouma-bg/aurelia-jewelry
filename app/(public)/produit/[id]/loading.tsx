export default function Loading() {
  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 lg:grid-cols-2">
      <div>
        <div className="aspect-square animate-pulse border border-[color:var(--gold)]/15 bg-[rgb(var(--surface-muted))]" />
        <div className="mt-4 grid grid-cols-4 gap-3">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="aspect-square animate-pulse border border-[color:var(--gold)]/15 bg-[rgb(var(--surface-muted))]"
            />
          ))}
        </div>
      </div>
      <div className="space-y-5">
        <div className="h-10 w-3/4 animate-pulse bg-[rgb(var(--surface-muted))]" />
        <div className="h-10 w-32 animate-pulse bg-[color:var(--gold)]/20" />
        <div className="mt-10 space-y-4">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="h-5 w-full animate-pulse bg-[rgb(var(--surface-muted))]"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
