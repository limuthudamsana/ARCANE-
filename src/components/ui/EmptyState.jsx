export default function EmptyState({ title, description, action }) {
  return (
    <div className="rounded-[32px] border border-dashed border-white/10 bg-slate-950/80 p-12 text-center text-slate-300 shadow-2xl shadow-black/30">
      <div className="mx-auto mb-4 h-12 w-12 rounded-full bg-white/5" />
      <h2 className="text-xl font-semibold text-white">{title}</h2>
      <p className="mt-3 text-sm leading-6 text-slate-400">{description}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  )
}
