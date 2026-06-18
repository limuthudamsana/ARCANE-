import { useEffect, useState } from 'react'
import { fetchAdminRefunds } from '../../api/arcaneApi'
import LoadingState from '../../components/ui/LoadingState'

export default function AdminRefunds() {
  const [refunds, setRefunds] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAdminRefunds().then((data) => {
      setRefunds(data)
      setLoading(false)
    })
  }, [])

  if (loading) return <LoadingState />

  return (
    <div className="grid gap-6">
      {refunds.map((refund) => (
        <div key={refund.id} className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 text-slate-300">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-arcane-purple">Refund request</p>
              <p className="mt-2 text-xl font-semibold text-white">{refund.id}</p>
            </div>
            <span className="rounded-full bg-slate-950/80 px-3 py-2 text-sm text-slate-200">{refund.status}</span>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-3 text-sm text-slate-300">
            <div>
              <p className="font-semibold text-white">Order</p>
              <p>{refund.orderId}</p>
            </div>
            <div>
              <p className="font-semibold text-white">Amount</p>
              <p>{refund.amount}</p>
            </div>
            <div>
              <p className="font-semibold text-white">Reason</p>
              <p>{refund.reason}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
