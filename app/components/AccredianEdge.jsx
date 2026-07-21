import { edgeFeatures } from '@/app/data/siteData'

export default function AccredianEdge() {
  return (
    <section id="edge" className="section-pad bg-ink-800/[0.02]">
      <div className="container-narrow">
        <div className="max-w-xl">
          <p className="eyebrow">The Accredian Edge</p>
          <h2 className="mt-3 text-3xl font-bold text-ink-900 md:text-4xl">
            What makes our programs stick
          </h2>
          <p className="mt-4 text-ink-500">
            We combine data-backed diagnostics, practitioner faculty, and cohort accountability so
            training translates into measurable, on-the-job capability.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {edgeFeatures.map((feature, index) => (
            <div key={feature.title} className="card">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-100 font-display text-sm font-bold text-brand-700">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-ink-900">{feature.title}</h3>
              <p className="mt-2 text-sm text-ink-500">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
