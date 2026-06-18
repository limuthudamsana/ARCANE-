export default function DataRequest() {
  return (
    <div className="space-y-8 py-10 lg:py-14">
      <div className="rounded-[40px] border border-white/10 bg-slate-950/70 p-8 shadow-2xl shadow-black/30 sm:p-10">
        <p className="text-xs uppercase tracking-[0.35em] text-arcane-purple">Data request</p>
        <h1 className="mt-4 text-4xl font-semibold text-white">Access, correct or delete your data</h1>
        <p className="mt-6 max-w-3xl text-sm leading-8 text-slate-300">Arcane supports PDPA-compliant data requests. Submit your request below and our team will respond with next steps for order and ticket data access.</p>
      </div>
      <div className="rounded-[32px] border border-white/10 bg-slate-950/70 p-8 shadow-2xl shadow-black/30">
        <div className="grid gap-6 sm:grid-cols-3">
          <div>
            <h2 className="text-lg font-semibold text-white">Request type</h2>
            <p className="mt-3 text-sm text-slate-300">Access, correction, deletion or marketing opt-out.</p>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-white">What we need</h2>
            <p className="mt-3 text-sm text-slate-300">Email, phone, order reference, and a short description of your request.</p>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-white">Response</h2>
            <p className="mt-3 text-sm text-slate-300">We will work with you to confirm identity and complete the request. This page is a UI placeholder for Phase 1.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
