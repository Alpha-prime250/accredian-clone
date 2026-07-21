import { steps } from '@/app/data/siteData'

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section-pad bg-ink-800/[0.02]">
      <div className="container-narrow">
        <div className="max-w-xl">
          <p className="eyebrow">How it works</p>
          <h2 className="mt-3 text-3xl font-bold text-ink-900 md:text-4xl">
            From skill gap to measurable impact, in four steps
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-4">
          {steps.map((step, index) => (
            <div key={step.title} className="relative">
              <div className="card h-full">
                <span className="font-display text-3xl font-extrabold text-brand-200">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-4 text-base font-semibold text-ink-900">{step.title}</h3>
                <p className="mt-2 text-sm text-ink-500">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <span className="pointer-events-none absolute right-[-14px] top-1/2 hidden -translate-y-1/2 text-ink-300 md:block">
                  →
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
