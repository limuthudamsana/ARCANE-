export default function Select({ label, options, ...props }) {
  return (
    <label className="block text-sm text-slate-200">
      {label && <span className="mb-2 block text-xs uppercase tracking-[0.2em] text-slate-400">{label}</span>}
      <select
        className="mt-1 w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none transition focus:border-arcane-purple focus:ring-2 focus:ring-arcane-purple/20"
        {...props}
      >
        {options.map((option) => (
          <option key={option} value={option} className="bg-slate-950 text-white">
            {option}
          </option>
        ))}
      </select>
    </label>
  )
}
