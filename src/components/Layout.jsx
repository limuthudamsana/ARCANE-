import { Link, Outlet } from 'react-router-dom'
import Navbar from './Navbar'

export default function Layout() {
  return (
    <div className="min-h-screen overflow-hidden text-slate-100 relative">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(124,58,237,0.18),_transparent_22%),radial-gradient(circle_at_80%_10%,_rgba(147,51,234,0.14),_transparent_18%),radial-gradient(circle_at_60%_80%,_rgba(79,70,229,0.08),_transparent_24%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-[#12082a]/80 to-transparent" />
      <Navbar />
      <main className="relative mx-auto w-full max-w-7xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">
        <Outlet />
      </main>
      <footer className="relative border-t border-white/10 bg-slate-950/70">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 px-4 py-6 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>ARCANE uses only necessary buyer details for ticket delivery.</p>
          <div className="flex flex-wrap gap-4">
            <Link to="/privacy" className="hover:text-white">Privacy notice</Link>
            <Link to="/data-request" className="hover:text-white">Data request</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
