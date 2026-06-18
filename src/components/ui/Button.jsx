export default function Button({ type = 'button', variant = 'primary', children, ...props }) {
  const base = 'inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition duration-200 focus:outline-none focus:ring-2 focus:ring-arcane-purple/40'
  const styles = {
    primary: 'bg-arcane-purple text-[#09090B] shadow-[0_16px_36px_-30px_rgba(203,195,227,0.55)] hover:-translate-y-0.5 hover:bg-arcane-glow',
    secondary: 'border border-arcane-purple/25 bg-white/[0.04] text-zinc-100 hover:border-arcane-purple/45 hover:bg-white/[0.07]',
    ghost: 'text-slate-200 hover:text-white',
  }

  return (
    <button type={type} className={`${base} ${styles[variant] || styles.primary}`} {...props}>
      {children}
    </button>
  )
}
