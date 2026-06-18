import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import EventCard from '../components/ui/EventCard'
import GhostCursor from '../components/ui/GhostCursor'
import AnimatedH3 from '../components/ui/AnimatedH3'
import ShinyText from '../components/ui/ShinyText'
import StatsSection from '../components/ui/StatsSection'
import { fetchEvents, fetchPlatformStats } from '../api/arcaneApi'
import LoadingState from '../components/ui/LoadingState'

export default function Home() {
  const [events, setEvents] = useState([])
  const [stats, setStats] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([fetchEvents(), fetchPlatformStats()]).then(([data, statData]) => {
      setEvents(data)
      setStats(statData)
      setLoading(false)
    })
  }, [])

  const featured = events.filter((item) => item.featured).slice(0, 3)
  const upcoming = events.slice(0, 4)

  return (
    <div className="space-y-16 py-10 lg:py-14">
      <section className="relative overflow-hidden rounded-[32px] border border-arcane-purple/15 bg-[#09090B]/95 p-8 shadow-[0_30px_100px_-80px_rgba(203,195,227,0.45)] sm:p-12 lg:p-14">
        <GhostCursor
          color="#CBC3E3"
          brightness={0.65}
          trailLength={10}
          inertia={0.25}
          grainIntensity={0.015}
          bloomStrength={0.12}
          bloomRadius={0.45}
          bloomThreshold={0.08}
          edgeIntensity={0}
          fadeDelayMs={120}
          fadeDurationMs={600}
          zIndex={5}
        />
        <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_18%_15%,rgba(203,195,227,0.10),transparent_28%),linear-gradient(135deg,rgba(255,255,255,0.05),transparent_35%)]" />
        <div className="relative z-10 max-w-4xl">
          <ShinyText
            text="PREMIUM EVENT EXPERIENCE"
            speed={4.8}
            color="#A1A1AA"
            shineColor="#CBC3E3"
            spread={110}
            direction="left"
            delay={0.4}
            className="text-xs font-semibold uppercase tracking-[0.22em]"
          />
          <AnimatedH3
            text="Discover curated nights with Arcane."
            className="mt-5 max-w-4xl text-zinc-100"
            delay={0.08}
            stagger={0.022}
          />
          <p className="mt-6 max-w-2xl text-base leading-8 text-zinc-400 sm:text-lg">
            Every night on the calendar — curated, intimate, and unlocked the moment you arrive. Filter by what you’re after.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link
              to="/events"
              className="inline-flex items-center justify-center rounded-full bg-arcane-purple px-6 py-3 text-sm font-semibold text-[#09090B] shadow-[0_18px_50px_-34px_rgba(203,195,227,0.75)] transition duration-200 hover:-translate-y-0.5 hover:bg-arcane-glow"
            >
              Browse all events
            </Link>
            <div className="rounded-3xl border border-arcane-purple/15 bg-white/[0.04] p-4 text-sm leading-6 text-zinc-400">
              Premium Sri Lankan event discovery and ticketing, tailored for modern nightlife and elevated soirées.
            </div>
          </div>
        </div>
      </section>

      {loading ? (
        <LoadingState />
      ) : (
        <StatsSection stats={stats} />
      )}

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
