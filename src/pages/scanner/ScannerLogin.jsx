import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'

export default function ScannerLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  function handleSubmit(event) {
    event.preventDefault()
    if (email && password) {
      navigate('/scanner')
    } else {
      setError('Enter your staff email and password to continue.')
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-16 sm:px-6">
      <div className="w-full max-w-md rounded-[36px] border border-white/10 bg-slate-950/80 p-8 shadow-2xl shadow-black/50 backdrop-blur-xl">
        <p className="text-xs uppercase tracking-[0.35em] text-arcane-purple">Scanner staff</p>
        <h1 className="mt-4 text-3xl font-semibold text-white">Gate staff login</h1>
        <p className="mt-4 text-sm leading-7 text-slate-400">Login to access the offline-capable scanner interface. Scans are cached locally if the connection drops.</p>
        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <Input label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          {error && <p className="text-sm text-rose-300">{error}</p>}
          <Button type="submit" className="w-full">Continue</Button>
        </form>
      </div>
    </div>
  )
}
