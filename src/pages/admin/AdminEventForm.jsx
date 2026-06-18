import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import Select from '../../components/ui/Select'
import { fetchEventById, saveAdminEvent, fetchTicketTypes, saveAdminTicketTypes } from '../../api/arcaneApi'
import LoadingState from '../../components/ui/LoadingState'

const categories = ['Rooftop', 'Club Night', 'Concert', 'Day Party', 'Festival', 'Gala']
const statusOptions = ['draft', 'published', 'paused', 'unpublished']

const emptyTicketType = {
  name: 'General Entry',
  price: 5000,
  totalQty: 100,
  soldQty: 0,
  heldQty: 0,
  perOrderLimit: 4,
  saleWindowStart: '',
  saleWindowEnd: '',
  hidden: false,
  disabled: false,
}

function toDateTimeLocal(value) {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return date.toISOString().slice(0, 16)
}

export default function AdminEventForm() {
  const { id } = useParams()
  const [event, setEvent] = useState({ title: '', description: '', banner: '', venue: '', city: '', datetime: '', category: 'Rooftop', status: 'draft' })
  const [ticketTypes, setTicketTypes] = useState([{ ...emptyTicketType }])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    async function load() {
      if (id) {
        const data = await fetchEventById(id)
        setEvent({ ...data, datetime: toDateTimeLocal(data.datetime) })
        const tickets = await fetchTicketTypes(id)
        setTicketTypes(tickets.length ? tickets.map((ticket) => ({
          ...ticket,
          saleWindowStart: toDateTimeLocal(ticket.saleWindowStart),
          saleWindowEnd: toDateTimeLocal(ticket.saleWindowEnd),
        })) : [{ ...emptyTicketType }])
      }
      setLoading(false)
    }
    load()
  }, [id])

  if (loading) return <LoadingState />

  function updateTicketType(index, field, value) {
    setTicketTypes((current) => current.map((ticket, ticketIndex) => (
      ticketIndex === index ? { ...ticket, [field]: value } : ticket
    )))
  }

  function addTicketType() {
    setTicketTypes((current) => [...current, { ...emptyTicketType, name: `Ticket ${current.length + 1}` }])
  }

  function removeTicketType(index) {
    setTicketTypes((current) => current.length > 1 ? current.filter((_, ticketIndex) => ticketIndex !== index) : current)
  }

  async function handleSubmit(eventSubmit, nextStatus = event.status) {
    eventSubmit.preventDefault()
    const savedEvent = await saveAdminEvent({
      ...event,
      status: nextStatus,
      datetime: new Date(event.datetime).toISOString(),
      startingPrice: Math.min(...ticketTypes.map((ticket) => Number(ticket.price) || 0)),
    })
    await saveAdminTicketTypes(savedEvent.id, ticketTypes)
    navigate('/admin/events')
  }

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 text-slate-300">
        <p className="text-xs uppercase tracking-[0.35em] text-arcane-purple">{id ? 'Edit event' : 'Create event'}</p>
        <h2 className="mt-3 font-serif text-3xl font-semibold text-white">{id ? 'Update event details' : 'Create a new Arcane event'}</h2>
        <p className="mt-3 text-sm leading-7">Create the event, define ticket inventory, preview the status, and publish when ready. Backend validation will remain the final source of truth for availability.</p>
      </div>
      <form onSubmit={(eventSubmit) => handleSubmit(eventSubmit)} className="grid gap-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Event title" value={event.title} onChange={(e) => setEvent((prev) => ({ ...prev, title: e.target.value }))} required />
          <Input label="Venue" value={event.venue} onChange={(e) => setEvent((prev) => ({ ...prev, venue: e.target.value }))} required />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="City" value={event.city} onChange={(e) => setEvent((prev) => ({ ...prev, city: e.target.value }))} required />
          <Input label="Banner image URL" value={event.banner} onChange={(e) => setEvent((prev) => ({ ...prev, banner: e.target.value }))} required />
        </div>
        <Input label="Description" value={event.description} onChange={(e) => setEvent((prev) => ({ ...prev, description: e.target.value }))} required />
        <div className="grid gap-4 sm:grid-cols-3">
          <Input label="Date & time" type="datetime-local" value={event.datetime} onChange={(e) => setEvent((prev) => ({ ...prev, datetime: e.target.value }))} required />
          <Select label="Category" options={categories} value={event.category} onChange={(e) => setEvent((prev) => ({ ...prev, category: e.target.value }))} />
          <Select label="Status" options={statusOptions} value={event.status} onChange={(e) => setEvent((prev) => ({ ...prev, status: e.target.value }))} />
        </div>
        <div className="space-y-4 rounded-3xl border border-white/10 bg-slate-950/70 p-6 text-slate-300">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-arcane-purple">Ticket types</p>
              <h3 className="mt-2 text-xl font-semibold text-white">Inventory and sale windows</h3>
            </div>
            <Button type="button" variant="secondary" onClick={addTicketType}>Add ticket type</Button>
          </div>
          {ticketTypes.map((ticket, index) => (
            <div key={`${ticket.id || 'new'}-${index}`} className="rounded-3xl border border-white/10 bg-slate-900/80 p-5">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <Input label="Name" value={ticket.name} onChange={(e) => updateTicketType(index, 'name', e.target.value)} required />
                <Input label="Price (LKR)" type="number" min="0" value={ticket.price} onChange={(e) => updateTicketType(index, 'price', Number(e.target.value))} required />
                <Input label="Total quantity" type="number" min="0" value={ticket.totalQty} onChange={(e) => updateTicketType(index, 'totalQty', Number(e.target.value))} required />
                <Input label="Per-order limit" type="number" min="1" value={ticket.perOrderLimit} onChange={(e) => updateTicketType(index, 'perOrderLimit', Number(e.target.value))} required />
                <Input label="Sold quantity" type="number" min="0" value={ticket.soldQty} onChange={(e) => updateTicketType(index, 'soldQty', Number(e.target.value))} />
                <Input label="Held quantity" type="number" min="0" value={ticket.heldQty} onChange={(e) => updateTicketType(index, 'heldQty', Number(e.target.value))} />
                <Input label="Sale starts" type="datetime-local" value={ticket.saleWindowStart} onChange={(e) => updateTicketType(index, 'saleWindowStart', e.target.value)} />
                <Input label="Sale ends" type="datetime-local" value={ticket.saleWindowEnd} onChange={(e) => updateTicketType(index, 'saleWindowEnd', e.target.value)} />
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-3">
                  <label className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/80 px-4 py-2 text-sm">
                    <input type="checkbox" checked={ticket.hidden} onChange={(e) => updateTicketType(index, 'hidden', e.target.checked)} className="h-4 w-4 accent-purple-600" />
                    Hidden
                  </label>
                  <label className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/80 px-4 py-2 text-sm">
                    <input type="checkbox" checked={ticket.disabled} onChange={(e) => updateTicketType(index, 'disabled', e.target.checked)} className="h-4 w-4 accent-purple-600" />
                    Disabled
                  </label>
                </div>
                <button type="button" onClick={() => removeTicketType(index)} className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-200 hover:border-rose-400/50 hover:text-rose-200">
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-3">
          <Button type="submit">Save event</Button>
          <Button type="button" onClick={(eventSubmit) => handleSubmit(eventSubmit, 'published')}>Publish event</Button>
          <Button type="button" variant="secondary" onClick={() => navigate('/admin/events')}>Cancel</Button>
        </div>
      </form>
    </div>
  )
}
