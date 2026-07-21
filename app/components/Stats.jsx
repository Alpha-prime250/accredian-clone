import { stats } from '@/app/data/siteData'

export default function Stats() {
  return (
    <section id="stats" className="section-pad !pt-0">
      <div className="container-narrow grid grid-cols-2 gap-6 rounded-xl2 border border-ink-800/5 bg-ink-900 px-6 py-10 text-white md:grid-cols-4 md:px-12">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center md:text-left">
            <p className="font-display text-3xl font-extrabold text-brand-400 md:text-4xl">{stat.value}</p>
            <p className="mt-2 text-xs text-ink-400 md:text-sm">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
