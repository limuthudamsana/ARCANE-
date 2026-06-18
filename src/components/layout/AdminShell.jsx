import { NavLink, Outlet } from 'react-router-dom'

const adminNav = [
  { label: 'Dashboard', to: '/admin' },
  { label: 'Events', to: '/admin/events' },
  { label: 'Orders', to: '/admin/orders' },
  { label: 'Tickets', to: '/admin/tickets' },
  { label: 'Refunds', to: '/admin/refunds' },
  { label: 'Reconciliation', to: '/admin/reconciliation' },
  { label: 'Analytics', to: '/admin/analytics' },
]

export default function AdminShell() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
        <div className="rounded-[32px] border border-white/10 bg-slate-950/95 p-6 shadow-2xl shadow-black/30">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-arcane-purple">Admin panel</p>
              <h1 className="mt-2 text-3xl font-semibold text-white">Arcane control center</h1>
            </div>
            <div className="flex flex-wrap gap-2">
              {adminNav.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `rounded-full border px-4 py-2 text-sm transition ${
                      isActive ? 'border-arcane-purple bg-arcane-purple/10 text-white' : 'border-white/10 text-slate-300 hover:border-arcane-purple/50 hover:text-white'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </div>
          <Outlet />
        </div>
      </div>
    </div>
  )
}
