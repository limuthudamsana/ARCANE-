import { useEffect, useState } from 'react'
import { fetchAdminTickets } from '../../api/arcaneApi'
import LoadingState from '../../components/ui/LoadingState'

export default function AdminTickets() {
  const [tickets, setTickets] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAdminTickets().then((data) => {
      setTickets(data)
      setLoading(false)
    })
  }, [])

  if (loading) return <LoadingState />

  return (
    <div className="grid gap-6">
      {tickets.map((ticket) => (
        <div key={ticket.id} className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 text-slate-300">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-arcane-purple">Ticket</p>
              <p className="mt-2 text-xl font-semibold text-white">{ticket.id}</p>
            </div>
            <div className="text-sm text-slate-300">{ticket.state}</div>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <div>
              <p className="text-sm text-slate-400">Event ID</p>
              <p className="mt-2 text-white">{ticket.eventId}</p>
            </div>
            <div>
              <p className="text-sm text-slate-400">QR token</p>
              <p className="mt-2 text-white">{ticket.qrToken}</p>
            </div>
            <div>
              <p className="text-sm text-slate-400">Used at</p>
              <p className="mt-2 text-white">{ticket.usedAt ? new Date(ticket.usedAt).toLocaleString() : 'Not scanned'}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
