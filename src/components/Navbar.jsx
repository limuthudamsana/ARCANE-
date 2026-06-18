import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Sparkles } from 'lucide-react'

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Events', to: '/events' },
  { label: 'My Tickets', to: '/my-tickets' },
]

function NavLinkItem({ to, label }) {
  return (
    <NavLink
      end={to === '/'}
      to={to}
      className={({ isActive }) =>
        `relative rounded-full px-3 py-2 text-sm font-medium transition ${
          isActive
            ? 'text-white before:absolute before:-bottom-1 before:left-1/2 before:h-0.5 before:w-8 before:-translate-x-1/2 before:rounded-full before:bg-arcane-purple'
            : 'text-slate-300 hover:text-white'
        }`
      }
    >
      {label}
    </NavLink>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="relative z-20 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="text-lg font-semibold uppercase tracking-[0.4em] text-white">
          ARCANE
        </Link>

        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-200 hover:bg-white/10 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation menu"
        >
          <span>{open ? 'Close' : 'Menu'}</span>
        </button>

        <nav className={`${open ? 'flex' : 'hidden'} absolute left-4 right-4 top-full mt-3 flex-col gap-2 rounded-3xl border border-white/10 bg-slate-950/95 p-4 shadow-2xl shadow-black/30 md:static md:flex md:w-auto md:flex-row md:items-center md:gap-6 md:bg-transparent md:p-0 md:shadow-none`}>
          {navItems.map((item) => (
            <NavLinkItem key={item.to} {...item} />
          ))}
        </nav>

        <Link
          to="/events"
          className="inline-flex items-center gap-2 rounded-full bg-arcane-purple px-4 py-2 text-sm font-semibold text-[#09090B] shadow-[0_16px_40px_-28px_rgba(203,195,227,0.7)] transition duration-200 hover:-translate-y-0.5 hover:bg-arcane-glow"
        >
          <Sparkles className="h-4 w-4" />
          Browse events
        </Link>
      </div>
    </header>
  )
}
