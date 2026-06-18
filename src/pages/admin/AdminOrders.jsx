import { useEffect, useState } from 'react'
import { fetchAdminOrders } from '../../api/arcaneApi'
import LoadingState from '../../components/ui/LoadingState'

export default function AdminOrders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAdminOrders().then((data) => {
      setOrders(data)
      setLoading(false)
    })
  }, [])

  if (loading) return <LoadingState />

  return (
    <div className="grid gap-6">
      {orders.map((order) => (
        <div key={order.id} className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 text-slate-300">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-arcane-purple">Order</p>
              <p className="mt-2 text-xl font-semibold text-white">{order.id}</p>
            </div>
            <div className="text-sm text-slate-300">{order.status} · {order.paymentStatus}</div>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <div>
              <p className="text-sm text-slate-400">Buyer</p>
              <p className="mt-2 text-white">{order.buyerName}</p>
            </div>
            <div>
              <p className="text-sm text-slate-400">Amount</p>
              <p className="mt-2 text-white">Rs {order.amount.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-sm text-slate-400">Created</p>
              <p className="mt-2 text-white">{new Date(order.createdAt).toLocaleDateString()}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
