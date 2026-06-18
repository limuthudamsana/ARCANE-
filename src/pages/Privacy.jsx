import { Link } from 'react-router-dom'

export default function Privacy() {
  return (
    <div className="space-y-8 py-10 lg:py-14">
      <div className="rounded-[40px] border border-white/10 bg-slate-950/70 p-8 shadow-2xl shadow-black/30 sm:p-10">
        <p className="text-xs uppercase tracking-[0.35em] text-arcane-purple">Privacy notice</p>
        <h1 className="mt-4 text-4xl font-semibold text-white">Data and privacy at Arcane</h1>
        <p className="mt-6 max-w-3xl text-sm leading-8 text-slate-300">We collect only the essentials for ticket fulfillment: name, email and phone. Marketing updates are optional, and the QR ticket token never contains personal data.</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-[32px] border border-white/10 bg-slate-950/70 p-6 shadow-2xl shadow-black/30">
          <h2 className="text-xl font-semibold text-white">What we collect</h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-300">
            <li>Name, email, phone for order confirmation and ticket delivery.</li>
            <li>Order reference and ticket metadata for event access.</li>
            <li>Optional marketing consent stored separately from mandatory purchase data.</li>
          </ul>
        </section>
        <section className="rounded-[32px] border border-white/10 bg-slate-950/70 p-6 shadow-2xl shadow-black/30">
          <h2 className="text-xl font-semibold text-white">Your rights</h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-300">
            <li>Access or correct your data through our data request page.</li>
            <li>Request deletion if you no longer want us to retain your personal details.</li>
            <li>Opt out of marketing at any time; transactional emails remain necessary for ticket delivery.</li>
          </ul>
        </section>
      </div>
      <div className="rounded-[32px] border border-white/10 bg-slate-950/70 p-8 shadow-2xl shadow-black/30">
        <h2 className="text-xl font-semibold text-white">More</h2>
        <p className="mt-4 text-sm leading-7 text-slate-300">For data access, correction or deletion requests, visit the <Link to="/data-request" className="text-arcane-purple hover:text-white">Data request page</Link>. We keep this process clear and separate from purchase and ticket delivery.</p>
      </div>
    </div>
  )
}
