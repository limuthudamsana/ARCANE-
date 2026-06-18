import { useEffect, useState } from 'react'
import { fetchAdminReconciliation } from '../../api/arcaneApi'
import LoadingState from '../../components/ui/LoadingState'

export default function AdminReconciliation() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAdminReconciliation().then((data) => {
      setItems(data)
      setLoading(false)
    })
  }, [])

  if (loading) return <LoadingState />

  return (
    <div className="space-y-6">
      {items.map((item) => (
        <div key={item.eventId} className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 text-slate-300">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-arcane-purple">{item.title}</p>
              <p className="mt-2 text-xl font-semibold text-white">Event reconciliation</p>
            </div>
            <div className="flex flex-wrap gap-3 text-sm text-slate-300">
              <span className="rounded-full bg-slate-950/80 px-3 py-2">Issued {item.issued}</span>
              <span className="rounded-full bg-slate-950/80 px-3 py-2">Scanned {item.scanned}</span>
              <span className="rounded-full bg-slate-950/80 px-3 py-2">No-shows {item.noShows}</span>
            </div>
          </div>
          <p className="mt-4 text-sm text-slate-400">Duplicates detected: {item.duplicates}</p>
        </div>
      ))}
    </div>
  )
}
