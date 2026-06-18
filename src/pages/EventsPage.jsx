import { useEffect, useMemo, useState } from 'react'
import { Search, Sparkles } from 'lucide-react'
import EventCard from '../components/ui/EventCard'
import PageHeader from '../components/ui/PageHeader'
import PillTabs from '../components/ui/PillTabs'
import Select from '../components/ui/Select'
import LoadingState from '../components/ui/LoadingState'
import EmptyState from '../components/ui/EmptyState'
import { searchEvents } from '../api/arcaneApi'

const categories = ['All', 'Club Night', 'Concert', 'Day Party', 'Festival', 'Gala', 'Rooftop']
const dateOptions = ['Any date', 'July', 'August', 'Next 30 days']
const priceOptions = ['Any price', 'Under Rs 8,000', 'Rs 8,000+']

export default function EventsPage() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [dateFilter, setDateFilter] = useState('Any date')
  const [priceFilter, setPriceFilter] = useState('Any price')
  const [sortBy, setSortBy] = useState('Date')
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    searchEvents({ query, category, dateFilter, priceFilter, sortBy }).then((data) => {
      if (!active) return
      setEvents(data)
      setLoading(false)
    })
    return () => {
      active = false
    }
  }, [query, category, dateFilter, priceFilter, sortBy])

  const resultCount = events.length
  const summary = useMemo(() => `${resultCount} EVENTS FOUND`, [resultCount])

  return (
    <div className="space-y-14 py-10 lg:py-14">
      <div className="rounded-[40px] border border-white/10 bg-slate-950/70 p-8 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-12">
        <PageHeader
          label="ALL EVENTS"
          title="Events."
          description="Every night on the calendar — curated, intimate, and unlocked the moment you arrive. Filter by what you’re after."
        />
      </div>

      <section className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <div className="space-y-6 rounded-[32px] border border-white/10 bg-slate-950/70 p-6 shadow-2xl shadow-black/30 sm:p-8">
          <div className="grid gap-4 sm:grid-cols-3">
            <label className="relative flex w-full items-center text-slate-300">
              <Search className="pointer-events-none absolute left-4 h-4 w-4 text-arcane-purple" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name, venue, city or artist."
                className="w-full rounded-3xl border border-white/10 bg-slate-950/80 py-3 pl-11 pr-4 text-sm text-white outline-none transition focus:border-arcane-purple focus:ring-2 focus:ring-arcane-purple/20"
              />
            </label>
            <Select label="Date" options={dateOptions} value={dateFilter} onChange={(e) => setDateFilter(e.target.value)} />
            <Select label="Price" options={priceOptions} value={priceFilter} onChange={(e) => setPriceFilter(e.target.value)} />
          </div>

          <div className="space-y-5">
            <PillTabs options={categories} active={category} onChange={setCategory} />
            <div className="grid gap-4 rounded-3xl border border-white/10 bg-slate-950/80 p-5 sm:grid-cols-[1fr_auto] sm:items-center">
              <div className="flex items-center gap-2 text-sm uppercase tracking-[0.35em] text-arcane-purple">
                <Sparkles className="h-4 w-4" />
                {summary}
              </div>
              <Select label="Sort by" options={['Date', 'Price']} value={sortBy} onChange={(e) => setSortBy(e.target.value)} />
            </div>
          </div>
        </div>

        <div className="space-y-6 rounded-[32px] border border-white/10 bg-slate-950/70 p-6 shadow-2xl shadow-black/30 sm:p-8">
          <div className="rounded-[28px] border border-white/10 bg-slate-900/75 p-6 text-sm text-slate-300">
            <p className="font-semibold text-white">High-demand note</p>
            <p className="mt-3 leading-7">
              All availability is based on trusted ticket inventory from the backend API. If checkout becomes momentarily metered, your cart will hold inventory while payment completes.
            </p>
          </div>
          <div className="rounded-[28px] border border-white/10 bg-slate-900/75 p-6 text-sm text-slate-300">
            <p className="font-semibold text-white">Privacy & consent</p>
            <p className="mt-3 leading-7">
              Checkout collects only name, email and phone. Marketing consent is optional and not pre-selected.
            </p>
          </div>
        </div>
      </section>

      {loading ? (
        <LoadingState />
      ) : resultCount === 0 ? (
        <EmptyState
          title="No events match that search."
          description="Try a different keyword, category or date range to discover Arcane events."
        />
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      )}
    </div>
  )
}
