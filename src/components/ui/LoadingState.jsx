export default function LoadingState() {
  return (
    <div className="rounded-[32px] border border-white/10 bg-slate-950/80 p-12 text-center text-slate-300 shadow-2xl shadow-black/30">
      <div className="mx-auto mb-4 h-12 w-12 animate-pulse rounded-full bg-arcane-purple/40" />
      <p className="text-base font-medium">Loading Arcane content...</p>
      <p className="mt-2 text-sm text-slate-500">Please wait while the latest events and details load from the platform.</p>
    </div>
  )
}
