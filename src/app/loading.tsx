'use client';

export default function Loading() {
  return (
    <div className="max-w-screen-2xl mx-auto px-6 sm:px-8 md:px-10 xl:px-20">
      <div className="pt-16 pb-12 md:pt-20 md:pb-14">
        <div className="h-6 w-32 bg-surface rounded-full animate-pulse mb-6" />
        <div className="h-10 w-80 bg-surface rounded-xl animate-pulse mb-4" />
        <div className="h-6 w-64 bg-surface rounded-xl animate-pulse" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-6 xl:gap-8 pb-16">
        {Array.from({ length: 18 }).map((_, i) => (
          <div key={i} className="flex flex-col gap-3">
            <div className="aspect-square rounded-2xl bg-surface animate-pulse" />
            <div className="flex flex-col gap-1.5">
              <div className="h-4 w-3/4 bg-surface rounded animate-pulse" />
              <div className="h-3 w-full bg-surface rounded animate-pulse" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
