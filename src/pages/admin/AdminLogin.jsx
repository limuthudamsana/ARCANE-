import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import { adminLogin } from '../../api/arcaneApi'

export default function AdminLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  async function handleSubmit(event) {
    event.preventDefault()
    const user = await adminLogin({ email, password })
    if (!user) {
      setError('Invalid credentials. Use admin@arcane.lk with password Arcane123 for demo only.')
      return
    }
    navigate('/admin')
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-16 sm:px-6">
      <div className="w-full max-w-md rounded-[36px] border border-white/10 bg-slate-950/80 p-8 shadow-2xl shadow-black/50 backdrop-blur-xl">
        <p className="text-xs uppercase tracking-[0.35em] text-arcane-purple">Admin login</p>
        <h1 className="mt-4 text-3xl font-semibold text-white">Secure staff access</h1>
        <p className="mt-4 text-sm leading-7 text-slate-400">Use your admin credentials to access event management, orders, tickets and reconciliation tools.</p>
        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <Input label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          {error && <p className="text-sm text-rose-300">{error}</p>}
          <Button type="submit" className="w-full">Sign in</Button>
        </form>
      </div>
    </div>
  )
}
