import { ArrowRight, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatLKR, formatEventShortDate, formatEventTime } from '../../lib/utils'

export default function EventCard({ event }) {
  return (
    <Link
      to={`/events/${event.id}`}
      className="group relative flex flex-col overflow-hidden rounded-[32px] border border-white/10 bg-slate-950/80 shadow-2xl shadow-black/30 transition duration-300 hover:-translate-y-1 hover:border-arcane-purple/40"
    >
      <div className="relative overflow-hidden bg-slate-900">
        <img src={event.banner} alt={event.title} className="h-52 w-full object-cover brightness-[0.72] transition duration-500 group-hover:scale-105" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent" />
        <div className="absolute left-4 top-4 rounded-3xl bg-slate-950/85 px-4 py-2 text-sm font-semibold uppercase tracking-[0.18em] text-white/85 shadow-lg shadow-black/25">
          {formatEventShortDate(event.datetime)}
        </div>
        {event.featured && (
          <div className="absolute right-4 top-4 rounded-full border border-arcane-purple/25 bg-[#16131d]/90 px-3 py-1 text-[11px] uppercase tracking-[0.3em] text-arcane-purple shadow-lg shadow-black/20">
            Featured
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-4 p-6">
        <span className="text-xs uppercase tracking-[0.4em] text-arcane-purple">{event.category}</span>
        <div>
          <h3 className="text-2xl font-semibold leading-tight text-white sm:text-3xl">{event.title}</h3>
          <p className="mt-3 text-sm leading-6 text-slate-300 line-clamp-2">{event.venue}, {event.city}</p>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-slate-400">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-arcane-purple" />
            <span>{event.venue}</span>
          </div>
          <span>{formatEventTime(event.datetime)}</span>
        </div>
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-white/10 pt-4 text-sm text-slate-300">
          <span className="font-semibold text-white">From {formatLKR(event.startingPrice)}</span>
          <ArrowRight className="h-5 w-5 text-arcane-purple transition group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  )
}
