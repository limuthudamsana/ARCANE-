import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { fetchAdminEvents } from '../../api/arcaneApi'
import LoadingState from '../../components/ui/LoadingState'
import Button from '../../components/ui/Button'

export default function AdminEvents() {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAdminEvents().then((data) => {
      setEvents(data)
      setLoading(false)
    })
  }, [])

  if (loading) return <LoadingState />

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-arcane-purple">Events</p>
          <h2 className="text-3xl font-semibold text-white">Manage published and draft events</h2>
        </div>
        <Link to="/admin/events/new"><Button>Create event</Button></Link>
      </div>
      <div className="space-y-4">
        {events.map((event) => (
          <div key={event.id} className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 text-slate-300 shadow-lg shadow-black/20">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xl font-semibold text-white">{event.title}</p>
                <p className="mt-2 text-sm text-slate-400">{event.venue}, {event.city} • {event.category}</p>
              </div>
              <div className="flex flex-wrap gap-3 text-sm text-slate-300">
                <span className="rounded-full border border-white/10 bg-slate-950/70 px-3 py-2">{event.status}</span>
                <Link to={`/admin/events/${event.id}/edit`} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white hover:border-arcane-purple/50">Edit</Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
