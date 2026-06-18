import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import EventCard from '../components/ui/EventCard'
import { fetchEvents } from '../api/arcaneApi'
import LoadingState from '../components/ui/LoadingState'

export default function Home() {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchEvents().then((data) => {
      setEvents(data)
      setLoading(false)
    })
  }, [])

  const featured = events.filter((item) => item.featured).slice(0, 3)
  const upcoming = events.slice(0, 4)

  return (
    <div className="space-y-16 py-10 lg:py-14">
      <div className="rounded-[40px] border border-white/10 bg-slate-950/70 p-8 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-12">
        <div className="max-w-3xl">
          <span className="inline-flex rounded-full border border-arcane-purple/30 bg-arcane-purple/5 px-4 py-2 text-xs uppercase tracking-[0.35em] text-arcane-purple">
            All events
          </span>
          <h2 className="mt-5 text-5xl font-semibold leading-tight text-white sm:text-7xl">Events.</h2>
          <p className="mt-6 text-lg leading-8 text-slate-300 sm:text-xl">
            Every night on the calendar — curated, intimate, and unlocked the moment you arrive. Filter by what you’re after.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link
              to="/events"
              className="inline-flex items-center justify-center rounded-full bg-arcane-purple px-6 py-3 text-sm font-semibold text-white shadow-[0_18px_50px_-30px_rgba(124,58,237,0.9)] transition hover:bg-[#6f3fe1]"
            >
              Browse all events
            </Link>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
              Premium Sri Lankan event discovery and ticketing, tailored for modern nightlife and elevated soirées.
            </div>
          </div>
        </div>
      </div>

      <section>
        <div className="mb-8 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-arcane-purple">Featured collection</p>
            <h3 className="mt-2 text-3xl font-semibold text-white">Trending events</h3>
          </div>
          <Link to="/events" className="text-sm font-medium text-arcane-purple hover:text-white">
            View full listing
          </Link>
        </div>
        {loading ? (
          <LoadingState />
        ) : (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {featured.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </section>

      <section>
        <div className="mb-8 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-arcane-purple">Upcoming</p>
            <h3 className="mt-2 text-3xl font-semibold text-white">Secure a night to remember</h3>
          </div>
          <span className="text-sm text-slate-400">{events.length} events available</span>
        </div>
        {loading ? (
          <LoadingState />
        ) : (
          <div className="grid gap-6 lg:grid-cols-2">
            {upcoming.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
