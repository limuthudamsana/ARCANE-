import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { CalendarDays, Clock3, MapPin } from 'lucide-react'
import { fetchEventById, fetchTicketTypes } from '../api/arcaneApi'
import LoadingState from '../components/ui/LoadingState'
import EmptyState from '../components/ui/EmptyState'
import { formatEventDate, formatEventTime, formatLKR, getTicketAvailability } from '../lib/utils'

export default function EventDetail() {
  const { id } = useParams()
  const [event, setEvent] = useState(null)
  const [tickets, setTickets] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      const [eventData, ticketData] = await Promise.all([fetchEventById(id), fetchTicketTypes(id)])
      setEvent(eventData)
      setTickets(ticketData)
      setLoading(false)
    }
    load()
  }, [id])

  if (loading) return <LoadingState />
  if (!event) return <EmptyState title="Event not found" description="We could not locate that event. Try browsing the live event list." action={<Link className="rounded-full border border-arcane-purple px-5 py-3 text-sm font-semibold text-white" to="/events">Back to events</Link>} />

  return (
    <div className="space-y-10 py-10 lg:py-14">
      <section className="overflow-hidden rounded-[40px] border border-white/10 bg-slate-950/70 shadow-2xl shadow-black/30 backdrop-blur-xl">
        <div className="relative overflow-hidden">
          <img src={event.banner} alt={event.title} className="h-96 w-full object-cover object-center brightness-[0.6]" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-transparent to-transparent" />
          <div className="absolute inset-x-0 bottom-0 px-6 pb-8 pt-6 text-white sm:px-12">
            <span className="inline-flex rounded-full border border-arcane-purple/40 bg-arcane-purple/10 px-4 py-2 text-xs uppercase tracking-[0.35em] text-arcane-purple">
              {event.category}
            </span>
            <h1 className="mt-4 text-5xl font-semibold leading-tight sm:text-6xl">{event.title}</h1>
            <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-200">{event.description}</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl bg-slate-950/95 p-5 text-sm text-slate-300">
                <div className="flex items-center gap-2 text-arcane-purple"><CalendarDays className="h-4 w-4" /><span>Date</span></div>
                <p className="mt-3 text-white">{formatEventDate(event.datetime)}</p>
              </div>
              <div className="rounded-3xl bg-slate-950/95 p-5 text-sm text-slate-300">
                <div className="flex items-center gap-2 text-arcane-purple"><Clock3 className="h-4 w-4" /><span>Time</span></div>
                <p className="mt-3 text-white">{formatEventTime(event.datetime)}</p>
              </div>
              <div className="rounded-3xl bg-slate-950/95 p-5 text-sm text-slate-300">
                <div className="flex items-center gap-2 text-arcane-purple"><MapPin className="h-4 w-4" /><span>Venue</span></div>
                <p className="mt-3 text-white">{event.venue}, {event.city}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[2fr_1fr]">
        <div className="space-y-6 rounded-[32px] border border-white/10 bg-slate-950/70 p-8 shadow-2xl shadow-black/30">
          <div className="flex items-center justify-between gap-3 rounded-3xl border border-white/10 bg-slate-900/80 p-5">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-arcane-purple">Experience</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">Ticket choices</h2>
            </div>
            <span className="rounded-full bg-arcane-purple/10 px-4 py-2 text-xs uppercase tracking-[0.33em] text-arcane-purple">{event.startingPrice <= 7000 ? 'Accessible' : 'Premium'}</span>
          </div>
          <div className="space-y-4">
            {tickets.map((ticket) => (
              <div key={ticket.id} className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="text-xl font-semibold text-white">{ticket.name}</h3>
                    <p className="mt-2 text-sm text-slate-400">{getTicketAvailability(ticket)}</p>
                  </div>
                  <div className="text-right text-sm text-slate-300">
                    <p className="text-lg font-semibold text-white">{formatLKR(ticket.price)}</p>
                    <p className="mt-1">Limit {ticket.perOrderLimit} per order</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <aside className="space-y-6 rounded-[32px] border border-white/10 bg-slate-950/70 p-8 shadow-2xl shadow-black/30">
          <div className="rounded-3xl border border-arcane-purple/20 bg-arcane-purple/5 p-6 text-slate-200">
            <p className="text-xs uppercase tracking-[0.35em] text-arcane-purple">Security note</p>
            <p className="mt-3 leading-7">
              Tickets use opaque signed QR tokens only. No personal data is embedded in the QR payload.
            </p>
          </div>
          <div className="rounded-3xl bg-slate-900/80 p-6 text-sm text-slate-300">
            <p className="font-semibold text-white">Checkout</p>
            <p className="mt-3 leading-7">Select a ticket type, choose quantity, and proceed to payment. Ticket issuance is confirmed only after backend payment confirmation.</p>
          </div>
          <Link to={`/checkout/${event.id}`} className="block rounded-full bg-arcane-purple px-6 py-4 text-center text-sm font-semibold text-white shadow-[0_18px_50px_-30px_rgba(124,58,237,0.9)] hover:bg-[#6f3fe1]">
            Start checkout
          </Link>
        </aside>
      </section>
    </div>
  )
}
