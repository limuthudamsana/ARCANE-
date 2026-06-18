export default function Button({ type = 'button', variant = 'primary', children, ...props }) {
  const base = 'inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-arcane-purple/50'
  const styles = {
    primary: 'bg-arcane-purple text-white shadow-[0_16px_40px_-28px_rgba(124,58,237,0.9)] hover:bg-[#6f3fe1]',
    secondary: 'border border-white/10 bg-white/5 text-slate-100 hover:border-arcane-purple/50 hover:bg-white/10',
    ghost: 'text-slate-200 hover:text-white',
  }

  return (
    <button type={type} className={`${base} ${styles[variant] || styles.primary}`} {...props}>
      {children}
    </button>
  )
}
