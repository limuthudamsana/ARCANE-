import { useEffect, useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { fetchOrder } from '../api/arcaneApi'
import LoadingState from '../components/ui/LoadingState'
import EmptyState from '../components/ui/EmptyState'
import Button from '../components/ui/Button'
import { formatLKR } from '../lib/utils'

export default function CheckoutConfirmation() {
  const { orderId } = useParams()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    fetchOrder(orderId).then((data) => {
      setOrder(data)
      setLoading(false)
    })
  }, [orderId])

  if (loading) return <LoadingState />
  if (!order) return <EmptyState title="Order not found" description="We were unable to find that confirmation. Please return to events." action={<Button onClick={() => navigate('/events')}>Browse events</Button>} />

  return (
    <div className="space-y-10 py-10 lg:py-14">
      <div className="rounded-[40px] border border-white/10 bg-slate-950/70 p-8 shadow-2xl shadow-black/30 sm:p-10">
        <div className="space-y-4 text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-arcane-purple">Confirmation</p>
          <h1 className="text-4xl font-semibold text-white">Your order is confirmed</h1>
          <p className="mx-auto max-w-2xl text-sm leading-7 text-slate-300">Your payment has been marked paid in this mock flow. Real ticket issuance is only final after backend webhook validation.</p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 text-slate-300">
            <p className="text-xs uppercase tracking-[0.35em] text-arcane-purple">Order ref</p>
            <p className="mt-4 text-xl font-semibold text-white">{order.id}</p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 text-slate-300">
            <p className="text-xs uppercase tracking-[0.35em] text-arcane-purple">Amount paid</p>
            <p className="mt-4 text-xl font-semibold text-white">{formatLKR(order.amount)}</p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 text-slate-300">
            <p className="text-xs uppercase tracking-[0.35em] text-arcane-purple">Email status</p>
            <p className="mt-4 text-xl font-semibold text-white">{order.emailStatus === 'sent' ? 'Email sent' : 'Pending'}</p>
          </div>
        </div>
        <div className="mt-10 rounded-[28px] bg-arcane-purple/5 p-6 text-sm text-slate-200">
          <p className="font-semibold text-white">What happens next</p>
          <ul className="mt-4 space-y-3 list-disc pl-5 text-slate-300">
            <li>Your order reference is stored for ticket retrieval at My Tickets.</li>
            <li>Tickets will be delivered by email with QR codes once backend confirmation is finalized.</li>
            <li>If the email does not arrive, use the My Tickets page to resend or download.</li>
          </ul>
        </div>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link to="/my-tickets" className="rounded-full bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/20">
            Retrieve tickets
          </Link>
          <Button onClick={() => navigate('/events')}>Continue browsing</Button>
        </div>
      </div>
    </div>
  )
}
