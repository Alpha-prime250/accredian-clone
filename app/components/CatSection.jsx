import { catInfo } from '@/app/data/siteData'

export default function CatSection() {
  return (
    <section id="cat" className="section-pad">
      <div className="container-narrow grid items-center gap-10 rounded-xl2 bg-brand-700 px-6 py-14 text-white md:grid-cols-2 md:px-12">
        <div>
          <p className="eyebrow !text-brand-200">{catInfo.eyebrow}</p>
          <h2 className="mt-3 text-3xl font-bold leading-tight md:text-4xl">{catInfo.title}</h2>
          <p className="mt-4 text-brand-100">{catInfo.description}</p>
          <a href="#enquire" className="btn-secondary mt-7 !border-white/30 !bg-transparent !text-white hover:!bg-white hover:!text-brand-700">
            Request a CAT demo
          </a>
        </div>

        <ul className="space-y-4">
          {catInfo.points.map((point) => (
            <li key={point} className="flex items-start gap-3 rounded-xl bg-white/10 p-4">
              <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-white/20 text-xs font-bold">
                ✓
              </span>
              <span className="text-sm text-brand-50">{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
