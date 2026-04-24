function LoaderSkeleton({ cards = 8 }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: cards }).map((_, index) => (
        <div key={index} className="glass-card animate-pulse overflow-hidden">
          <div className="h-72 bg-white/[0.04]" />
          <div className="p-5">
            <div className="h-4 w-3/4 rounded-lg bg-white/[0.06]" />
            <div className="mt-3 h-3 w-full rounded-lg bg-white/[0.04]" />
            <div className="mt-2 h-3 w-2/3 rounded-lg bg-white/[0.03]" />
            <div className="mt-5 flex items-center justify-between">
              <div className="h-6 w-20 rounded-lg bg-white/[0.06]" />
              <div className="h-8 w-20 rounded-lg bg-white/[0.04]" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default LoaderSkeleton;
