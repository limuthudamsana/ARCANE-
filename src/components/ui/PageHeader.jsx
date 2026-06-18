export default function PageHeader({ label, title, description, cta }) {
  return (
    <section className="pb-10 text-white">
      <div className="mb-4 inline-flex items-center rounded-full border border-arcane-purple/40 bg-arcane-purple/5 px-4 py-2 text-xs uppercase tracking-[0.35em] text-arcane-purple">
        {label}
      </div>
      <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-[-0.03em] text-white sm:text-6xl">
        {title}
      </h1>
      <p className="mt-5 max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
        {description}
      </p>
      {cta && <div className="mt-8">{cta}</div>}
    </section>
  )
}
