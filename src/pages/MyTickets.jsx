import { useState } from 'react'
import { fetchMyTickets, resendTickets } from '../api/arcaneApi'
import LoadingState from '../components/ui/LoadingState'
import EmptyState from '../components/ui/EmptyState'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'
import { formatLKR } from '../lib/utils'

export default function MyTickets() {
  const [buyerEmail, setBuyerEmail] = useState('')
  const [buyerPhone, setBuyerPhone] = useState('')
  const [reference, setReference] = useState('')
  const [results, setResults] = useState(null)
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState('')

  async function handleSearch(event) {
    event.preventDefault()
    setLoading(true)
    const matches = await fetchMyTickets({ buyerEmail, buyerPhone, reference })
    setResults(matches)
    setStatus(matches.length ? '' : 'No matching orders found. Please try your email, phone or order reference.' )
    setLoading(false)
  }

  async function handleResend(orderId) {
    await resendTickets(orderId)
    setStatus('Resend request sent. Check your email for the ticket link.')
  }

  return (
    <div className="space-y-10 py-10 lg:py-14">
      <div className="rounded-[40px] border border-white/10 bg-slate-950/70 p-8 shadow-2xl shadow-black/30 sm:p-10">
        <div className="space-y-4 text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-arcane-purple">My Tickets</p>
          <h1 className="text-4xl font-semibold text-white">Recover your order</h1>
          <p className="mx-auto max-w-2xl text-sm leading-7 text-slate-300">No account needed. Enter your email, phone, or reference to retrieve tickets and resend the email if required.</p>
        </div>

        <form onSubmit={handleSearch} className="mt-10 grid gap-4 sm:grid-cols-3">
          <Input label="Email" type="email" value={buyerEmail} onChange={(e) => setBuyerEmail(e.target.value)} />
          <Input label="Phone" value={buyerPhone} onChange={(e) => setBuyerPhone(e.target.value)} />
          <Input label="Order reference" value={reference} onChange={(e) => setReference(e.target.value)} />
          <div className="sm:col-span-3">
            <Button type="submit" className="w-full">Find tickets</Button>
          </div>
        </form>
        {status && <p className="mt-4 text-sm text-rose-300">{status}</p>}
      </div>

      {loading ? <LoadingState /> : results && (
        results.length ? (
          <div className="space-y-6">
            {results.map((order) => (
              <div key={order.id} className="rounded-[32px] border border-white/10 bg-slate-950/70 p-6 shadow-2xl shadow-black/30">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.35em] text-arcane-purple">Order {order.id}</p>
                    <h2 className="mt-2 text-2xl font-semibold text-white">{order.buyerName}</h2>
                    <p className="mt-2 text-sm text-slate-400">{order.buyerEmail} · {order.buyerPhone}</p>
                  </div>
                  <div className="rounded-full bg-slate-900/90 px-4 py-2 text-sm text-slate-200">{order.paymentStatus === 'paid' ? 'Paid' : 'Pending'}</div>
                </div>
                <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-4 text-slate-300">
                    <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Tickets</p>
                    <p className="mt-3 text-lg font-semibold text-white">{order.tickets.length}</p>
                  </div>
                  <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-4 text-slate-300">
                    <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Amount</p>
                    <p className="mt-3 text-lg font-semibold text-white">{formatLKR(order.amount)}</p>
                  </div>
                  <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-4 text-slate-300">
                    <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Email</p>
                    <p className="mt-3 text-sm text-white">{order.emailStatus === 'sent' ? 'Delivered' : 'Pending'}</p>
                  </div>
                </div>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="text-sm text-slate-400">Order created: {new Date(order.createdAt).toLocaleDateString()}</div>
                  <Button type="button" onClick={() => handleResend(order.id)}>Resend ticket link</Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState title="No tickets found" description="If you just purchased tickets, wait a few moments and try again using your order reference or email." />
        )
      )}
    </div>
  )
}
