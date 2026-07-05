export default function Loading() {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-white">
      <div className="flex flex-col items-center gap-6">
        <div className="relative flex h-32 w-32 items-center justify-center rounded-full bg-white shadow-[0_20px_60px_rgba(26,54,232,0.12)] ring-1 ring-gray-100">
          <div className="absolute inset-0 rounded-full border border-[#1a36e8]/15 animate-pulse" />
          <img
            src="/images/kshiteez.png"
            alt="Loading"
            className="h-20 w-20 object-contain"
          />
        </div>
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-gray-500">Loading</p>
          <p className="mt-2 text-sm text-gray-400">Preparing the site</p>
        </div>
      </div>
    </div>
  );
}
