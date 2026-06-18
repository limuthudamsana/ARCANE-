export default function PillTabs({ options, active, onChange }) {
  return (
    <div className="flex flex-wrap gap-3">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => onChange(option)}
          className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
            active === option
              ? 'border-arcane-purple bg-arcane-purple/10 text-white shadow-[0_0_20px_-12px_rgba(124,58,237,0.9)]'
              : 'border-white/10 text-slate-300 hover:border-arcane-purple/60 hover:text-white'
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  )
}
