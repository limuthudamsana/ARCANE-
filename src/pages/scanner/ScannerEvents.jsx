import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { fetchScannerEvents, scanTicket, loadScannerQueue, saveScannerQueue, syncScannerQueue } from '../../api/arcaneApi'
import LoadingState from '../../components/ui/LoadingState'
import Button from '../../components/ui/Button'

export default function ScannerEvents() {
  const { eventId } = useParams()
  const [events, setEvents] = useState([])
  const [activeEvent, setActiveEvent] = useState(null)
  const [scanInput, setScanInput] = useState('')
  const [message, setMessage] = useState(null)
  const [offline, setOffline] = useState(false)
  const [syncQueue, setSyncQueue] = useState(loadScannerQueue())
  const navigate = useNavigate()

  useEffect(() => {
    fetchScannerEvents().then((data) => {
      setEvents(data)
      if (eventId) {
        setActiveEvent(data.find((item) => item.id === eventId) || data[0])
      } else {
        setActiveEvent(data[0] || null)
      }
    })
  }, [eventId])

  useEffect(() => {
    function onOnline() {
      setOffline(false)
      if (syncQueue.length) {
        syncScannerQueue(syncQueue).then((synced) => {
          setSyncQueue([])
          saveScannerQueue([])
          setMessage({ type: 'success', text: `Synced ${synced.length} cached scans.` })
        })
      }
    }
    function onOffline() {
      setOffline(true)
      setMessage({ type: 'warning', text: 'Offline mode active. Scans will be cached.' })
    }
    window.addEventListener('online', onOnline)
    window.addEventListener('offline', onOffline)
    return () => {
      window.removeEventListener('online', onOnline)
      window.removeEventListener('offline', onOffline)
    }
  }, [syncQueue])

  async function handleScan() {
    if (!activeEvent) return
    if (offline) {
      const queue = [...syncQueue, { eventId: activeEvent.id, qrToken: scanInput, timestamp: new Date().toISOString() }]
      saveScannerQueue(queue)
      setSyncQueue(queue)
      setMessage({ type: 'info', text: 'Tickets cached for offline scanning. Sync pending scans when connection returns.' })
      setScanInput('')
      return
    }
    const result = await scanTicket(activeEvent.id, scanInput)
    setMessage({ type: result.status, text: result.message })
    setScanInput('')
  }

  if (!events.length) return <LoadingState />

  return (
    <div className="space-y-8">
      <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
        <div className="rounded-[32px] border border-white/10 bg-slate-950/70 p-6 shadow-2xl shadow-black/30">
          <p className="text-xs uppercase tracking-[0.35em] text-arcane-purple">Active event</p>
          <select
            value={activeEvent?.id || ''}
            onChange={(e) => navigate(`/scanner/events/${e.target.value}`)}
            className="mt-4 w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none focus:border-arcane-purple focus:ring-2 focus:ring-arcane-purple/20"
          >
            {events.map((event) => (
              <option key={event.id} value={event.id}>{event.title}</option>
            ))}
          </select>
          {activeEvent && (
            <div className="mt-6 rounded-[28px] border border-white/10 bg-slate-900/80 p-6 text-slate-300">
              <p className="text-sm text-arcane-purple uppercase tracking-[0.35em]">{activeEvent.category}</p>
              <h2 className="mt-3 text-2xl font-semibold text-white">{activeEvent.title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-400">{activeEvent.venue}, {activeEvent.city}</p>
            </div>
          )}
        </div>

        <div className="rounded-[32px] border border-white/10 bg-slate-950/70 p-6 shadow-2xl shadow-black/30">
          <p className="text-xs uppercase tracking-[0.35em] text-arcane-purple">Scanner status</p>
          <div className="mt-5 space-y-4">
            <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-4 text-sm text-slate-300">
              <p className="font-semibold text-white">{offline ? 'Offline mode active' : 'Online'}</p>
              <p className="mt-2">{offline ? 'Scans are stored locally until connectivity returns.' : 'Ready to validate tickets and sync logs.'}</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-4 text-sm text-slate-300">
              <p className="font-semibold text-white">Tickets cached for offline scanning</p>
              <p className="mt-2">{syncQueue.length ? `Sync pending scans: ${syncQueue.length}` : 'No pending scans.'}</p>
              {!offline && syncQueue.length > 0 && <p className="mt-2 text-arcane-purple">Reconnected, syncing.</p>}
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-[32px] border border-white/10 bg-slate-950/70 p-8 shadow-2xl shadow-black/30">
        <div className="mb-6 rounded-[28px] border border-dashed border-arcane-purple/30 bg-slate-900/70 p-6 text-center">
          <div className="mx-auto flex aspect-video max-w-2xl items-center justify-center rounded-3xl border border-white/10 bg-black/60">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-arcane-purple">Camera scanner</p>
              <p className="mt-3 text-sm text-slate-300">Camera access and hardware scanning connect to the backend validation endpoint in production.</p>
            </div>
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-[2fr_1fr]">
          <input
            value={scanInput}
            onChange={(e) => setScanInput(e.target.value)}
            placeholder="Scan or paste QR token"
            className="rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-4 text-lg text-white outline-none transition focus:border-arcane-purple focus:ring-2 focus:ring-arcane-purple/20"
          />
          <Button type="button" onClick={handleScan} className="w-full">Submit scan</Button>
        </div>
        {message && (
          <div className={`mt-6 rounded-3xl p-5 text-sm ${message.type === 'valid' ? 'bg-emerald-500/10 text-emerald-200' : message.type === 'already-used' || message.type === 'invalid' ? 'bg-rose-500/10 text-rose-200' : 'bg-amber-500/10 text-amber-200'}`}>
            <strong className="text-white">
              {message.type === 'valid' ? 'Valid — admit' : message.type === 'already-used' ? 'Already Used' : message.type === 'wrong-event' ? 'Wrong Event' : message.type === 'invalid' ? 'Invalid/Forged' : 'Scanner notice'}
            </strong>
            <span className="ml-2">{message.text}</span>
          </div>
        )}
      </div>

      <div className="rounded-[32px] border border-white/10 bg-slate-950/70 p-6 shadow-2xl shadow-black/30">
        <h2 className="text-lg font-semibold text-white">Scan result guide</h2>
        <ul className="mt-4 space-y-3 text-sm text-slate-300">
          <li><strong className="text-white">Valid — admit:</strong> Ticket is authentic and for this event.</li>
          <li><strong className="text-white">Already Used:</strong> Ticket has been admitted before.</li>
          <li><strong className="text-white">Invalid/Forged:</strong> Token is not recognized.</li>
          <li><strong className="text-white">Wrong Event:</strong> Ticket is valid but for a different event.</li>
        </ul>
      </div>
    </div>
  )
}
