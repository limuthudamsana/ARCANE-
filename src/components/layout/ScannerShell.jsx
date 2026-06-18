import { Link, Outlet } from 'react-router-dom'

export default function ScannerShell() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 rounded-[32px] border border-white/10 bg-slate-950/95 p-6 shadow-2xl shadow-black/30 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-arcane-purple">Gate scanner</p>
            <h1 className="mt-2 text-3xl font-semibold text-white">Offline-ready scanning</h1>
          </div>
          <Link
            to="/scanner/login"
            className="rounded-full border border-white/10 bg-arcane-purple px-5 py-3 text-sm font-semibold text-white shadow-[0_16px_40px_-30px_rgba(124,58,237,0.9)] hover:bg-[#6f3fe1]"
          >
            Staff login
          </Link>
        </div>
        <Outlet />
      </div>
    </div>
  )
}
