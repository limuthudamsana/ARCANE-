import { useEffect, useState } from 'react'
import { fetchAdminMetrics } from '../../api/arcaneApi'
import LoadingState from '../../components/ui/LoadingState'

export default function AdminDashboard() {
  const [metrics, setMetrics] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAdminMetrics().then((data) => {
      setMetrics(data)
      setLoading(false)
    })
  }, [])

  if (loading) return <LoadingState />

  const cards = [
    ['Events', metrics.eventCount],
    ['Revenue', `Rs ${metrics.revenue.toLocaleString()}`],
    ['Remaining inventory', metrics.remainingInventory],
    ['Tickets issued', metrics.ticketCount],
    ['Scanned tickets', metrics.scannedCount],
    ['No-shows', metrics.noShows],
    ['Duplicate scans', metrics.duplicateCount],
  ]

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.35em] text-arcane-purple">Admin dashboard</p>
        <h1 className="mt-2 text-3xl font-semibold text-white">Event operations overview</h1>
      </div>
      <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-4">
        {cards.map(([label, value]) => (
          <div key={label} className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 text-slate-300">
            <p className="text-xs uppercase tracking-[0.35em] text-arcane-purple">{label}</p>
            <p className="mt-4 text-3xl font-semibold text-white">{value}</p>
          </div>
        ))}
      </div>
      <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 text-sm leading-7 text-slate-300">
        Charts remain disabled until the backend provides real time-series data. Phase 1 shows concrete metrics from the API adapter only.
      </div>
    </div>
  )
}
