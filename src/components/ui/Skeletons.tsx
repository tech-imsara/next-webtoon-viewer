export function SeriesGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className="space-y-3">
          <div className="skeleton aspect-[3/4] w-full rounded-[22px]" />
          <div className="skeleton h-3 w-1/3 rounded-full" />
          <div className="skeleton h-4 w-4/5 rounded-full" />
          <div className="skeleton h-2.5 w-1/2 rounded-full" />
        </div>
      ))}
    </div>
  );
}

export function ReaderSkeleton() {
  return (
    <div className="mx-auto w-full max-w-[680px] space-y-3 px-4 py-6" aria-hidden>
      <div className="skeleton-dark aspect-[3/4] w-full rounded-2xl" />
      <div className="skeleton-dark aspect-[4/3] w-full rounded-2xl" />
      <div className="skeleton-dark aspect-[3/4] w-full rounded-2xl" />
      <div className="skeleton-dark aspect-[16/9] w-full rounded-2xl" />
    </div>
  );
}

export function CatalogRowSkeleton() {
  return (
    <div className="space-y-3">
      {Array.from({ length: 4 }, (_, index) => (
        <div key={index} className="flex items-center gap-3 rounded-2xl border border-paper-line p-3">
          <div className="skeleton aspect-[4/3] w-16 rounded-xl" />
          <div className="flex-1 space-y-2">
            <div className="skeleton h-3.5 w-1/2 rounded-full" />
            <div className="skeleton h-2.5 w-1/4 rounded-full" />
          </div>
        </div>
      ))}
    </div>
  );
}
