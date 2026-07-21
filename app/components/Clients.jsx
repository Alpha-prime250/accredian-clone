import { clients } from '@/app/data/siteData'

export default function Clients() {
  return (
    <section id="clients" className="section-pad">
      <div className="container-narrow">
        <div className="text-center">
          <p className="eyebrow justify-center">Trusted by teams at</p>
          <h2 className="mt-3 text-2xl font-bold text-ink-900 md:text-3xl">
            Enterprises that partner with us
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {clients.map((client) => (
            <div
              key={client}
              className="flex items-center justify-center rounded-xl border border-ink-800/5 bg-ink-800/[0.02] px-4 py-6 text-center text-sm font-semibold text-ink-500 transition-colors hover:border-brand-200 hover:text-brand-700"
            >
              {client}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
