import { useEffect, useState } from 'react'
import { fetchAdminAnalytics } from '../../api/arcaneApi'
import LoadingState from '../../components/ui/LoadingState'

export default function AdminAnalytics() {
  const [analytics, setAnalytics] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAdminAnalytics().then((data) => {
      setAnalytics(data)
      setLoading(false)
    })
  }, [])

  if (loading) return <LoadingState />

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 text-slate-300">
        <p className="text-xs uppercase tracking-[0.35em] text-arcane-purple">Weekly sales</p>
        <p className="mt-4 text-4xl font-semibold text-white">{analytics.weeklySales}</p>
      </div>
      <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 text-slate-300">
        <p className="text-xs uppercase tracking-[0.35em] text-arcane-purple">Revenue</p>
        <p className="mt-4 text-4xl font-semibold text-white">Rs {analytics.revenue.toLocaleString()}</p>
      </div>
      <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 text-slate-300">
        <p className="text-xs uppercase tracking-[0.35em] text-arcane-purple">Average order</p>
        <p className="mt-4 text-4xl font-semibold text-white">Rs {analytics.averageOrder.toLocaleString()}</p>
      </div>
    </div>
  )
}
