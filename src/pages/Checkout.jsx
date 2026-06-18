import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { fetchEventById, fetchTicketTypes, createOrder, completeOrder } from '../api/arcaneApi'
import LoadingState from '../components/ui/LoadingState'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Select from '../components/ui/Select'
import { formatEventDate, formatEventTime, formatLKR, formatCountdown } from '../lib/utils'

export default function Checkout() {
  const { eventId } = useParams()
  const [event, setEvent] = useState(null)
  const [ticketTypes, setTicketTypes] = useState([])
  const [selectedTicketId, setSelectedTicketId] = useState('')
  const [qty, setQty] = useState(1)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [marketingConsent, setMarketingConsent] = useState(false)
  const [loading, setLoading] = useState(true)
  const [checkoutStarted, setCheckoutStarted] = useState(false)
  const [timer, setTimer] = useState(600)
  const [order, setOrder] = useState(null)
  const navigate = useNavigate()
  const isDevelopment = import.meta.env.DEV

  useEffect(() => {
    async function load() {
      const [data, tickets] = await Promise.all([fetchEventById(eventId), fetchTicketTypes(eventId)])
      setEvent(data)
      setTicketTypes(tickets)
      setSelectedTicketId(tickets[0]?.id || '')
      setLoading(false)
    }
    load()
  }, [eventId])

  useEffect(() => {
    if (!checkoutStarted) return undefined
    const timerId = window.setInterval(() => {
      setTimer((current) => {
        if (current <= 1) {
          window.clearInterval(timerId)
          return 0
        }
        return current - 1
      })
    }, 1000)
    return () => window.clearInterval(timerId)
  }, [checkoutStarted])

  const selectedTicket = useMemo(() => ticketTypes.find((ticket) => ticket.id === selectedTicketId), [ticketTypes, selectedTicketId])
  const total = (selectedTicket?.price || 0) * qty

  async function handlePlaceOrder(event) {
    event.preventDefault()
    setCheckoutStarted(true)
    const newOrder = await createOrder({ eventId, ticketTypeId: selectedTicketId, qty, buyerName: name, buyerEmail: email, buyerPhone: phone })
    setOrder(newOrder)
  }

  async function handleCompletePayment() {
    if (!order) return
    const confirmed = await completeOrder(order.id)
    navigate(`/checkout/confirmation/${confirmed.id}`)
  }

  if (loading) return <LoadingState />
  if (!event) return <div className="py-20 text-center text-slate-300">Event not found.</div>

  return (
    <div className="space-y-10 py-10 lg:py-14">
      <div className="grid gap-8 xl:grid-cols-[1.7fr_1fr]">
        <div className="space-y-6 rounded-[40px] border border-white/10 bg-slate-950/70 p-8 shadow-2xl shadow-black/30 sm:p-10">
          <div className="rounded-[28px] border border-white/10 bg-slate-900/80 p-7">
            <p className="text-xs uppercase tracking-[0.35em] text-arcane-purple">Checkout</p>
            <h1 className="mt-4 text-4xl font-semibold text-white">{event.title}</h1>
            <p className="mt-4 text-sm leading-7 text-slate-300">{event.venue}, {event.city} · {formatEventDate(event.datetime)} · {formatEventTime(event.datetime)}</p>
          </div>

          <form onSubmit={handlePlaceOrder} className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <Select label="Select ticket" options={ticketTypes.map((ticket) => `${ticket.name} — ${formatLKR(ticket.price)}`)} value={selectedTicket ? `${selectedTicket.name} — ${formatLKR(selectedTicket.price)}` : ''} onChange={(e) => {
                const value = e.target.value
                const ticket = ticketTypes.find((ticketType) => `${ticketType.name} — ${formatLKR(ticketType.price)}` === value)
                setSelectedTicketId(ticket?.id || '')
              }} />
              <label className="block text-sm text-slate-200">
                <span className="mb-2 block text-xs uppercase tracking-[0.2em] text-slate-400">Quantity</span>
                <input
                  type="number"
                  min="1"
                  max={selectedTicket?.perOrderLimit || 10}
                  value={qty}
                  onChange={(e) => setQty(Number(e.target.value))}
                  className="mt-1 w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none transition focus:border-arcane-purple focus:ring-2 focus:ring-arcane-purple/20"
                />
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <Input label="Full name" value={name} onChange={(e) => setName(e.target.value)} required />
              <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
              <Input label="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} required />
            </div>

            <label className="flex items-center gap-3 rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-4 text-sm text-slate-300">
              <input type="checkbox" checked={marketingConsent} onChange={(e) => setMarketingConsent(e.target.checked)} className="h-5 w-5 rounded border-white/20 bg-slate-950 text-arcane-purple focus:ring-arcane-purple/40" />
              <span>
                I agree to receive occasional event updates and offers. This is optional and not required to complete checkout.
              </span>
            </label>

            <div className="space-y-3 rounded-[28px] border border-white/10 bg-slate-900/80 p-6 text-sm text-slate-300">
              <div className="flex items-center justify-between text-slate-400">
                <span>Ticket</span>
                <span>{selectedTicket?.name || '-'}</span>
              </div>
              <div className="flex items-center justify-between text-slate-400">
                <span>Quantity</span>
                <span>{qty}</span>
              </div>
              <div className="flex items-center justify-between text-slate-200">
                <span className="font-semibold">Order total</span>
                <span className="font-semibold text-white">{formatLKR(total)}</span>
              </div>
              <p className="text-xs leading-6 text-slate-500">Checkout holds inventory for 10 minutes once you proceed. Payment confirmation and ticket issuance depend on backend settlement.</p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <Button type="submit">Begin checkout</Button>
              {checkoutStarted && <div className="text-sm text-slate-300">Hold timer: {formatCountdown(timer)} remaining</div>}
            </div>
          </form>

          {order && (
            <div className="rounded-[28px] border border-white/10 bg-arcane-purple/5 p-6 text-slate-200">
              <p className="text-sm uppercase tracking-[0.35em] text-arcane-purple">Hosted payment</p>
              <p className="mt-3 leading-7">Production will redirect to PayHere or OnePay hosted checkout and confirm payment from the backend webhook/IPN before any ticket is issued.</p>
              {isDevelopment ? (
                <div className="mt-5 space-y-3">
                  <p className="text-xs uppercase tracking-[0.28em] text-amber-200">Development mock only</p>
                  <Button type="button" onClick={handleCompletePayment}>Simulate backend-confirmed payment</Button>
                </div>
              ) : (
                <button type="button" disabled className="mt-5 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-400">
                  Hosted checkout integration pending
                </button>
              )}
            </div>
          )}
        </div>

        <aside className="space-y-6 rounded-[40px] border border-white/10 bg-slate-950/70 p-8 shadow-2xl shadow-black/30">
          <div className="rounded-[28px] border border-white/10 bg-slate-900/80 p-6 text-slate-300">
            <p className="text-xs uppercase tracking-[0.35em] text-arcane-purple">Important</p>
            <p className="mt-3 leading-7">Do not consider this page a guarantee of ticket issuance. Final confirmation occurs only after backend payment success and ticket creation.</p>
          </div>
          <div className="rounded-[28px] border border-arcane-purple/20 bg-arcane-purple/5 p-6 text-sm text-slate-200">
            <p className="font-semibold text-white">Payment gateway placeholder</p>
            <p className="mt-3 leading-7">A real integration will send users into a hosted checkout flow and verify the gateway callback via server webhook/IPN before marking tickets as issued.</p>
          </div>
        </aside>
      </div>
    </div>
  )
}
