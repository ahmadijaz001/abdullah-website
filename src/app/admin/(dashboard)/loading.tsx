/** Instant skeleton while an admin page's data loads — keeps nav feeling responsive. */
export default function AdminLoading() {
  return (
    <div className="animate-pulse">
      <div className="h-9 w-48 rounded-lg bg-emerald/10" />
      <div className="mt-2 h-4 w-80 max-w-full rounded bg-border/60" />
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-28 rounded-xl border border-border/70 bg-white p-5 shadow-soft">
            <div className="h-5 w-5 rounded bg-emerald/10" />
            <div className="mt-4 h-6 w-16 rounded bg-border/60" />
          </div>
        ))}
      </div>
      <div className="mt-8 h-64 rounded-xl border border-border/70 bg-white shadow-soft" />
    </div>
  );
}
