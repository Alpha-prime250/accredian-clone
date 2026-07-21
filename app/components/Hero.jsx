const checks = ['Tailored Solutions', 'Industry Insights', 'Expert Guidance']

export default function Hero() {
  return (
    <section id="home" className="section-pad pt-10 md:pt-14">
      <div className="container-narrow overflow-hidden rounded-xl2 bg-brand-50">
        <div className="grid items-center gap-10 px-6 py-14 md:grid-cols-2 md:px-12 md:py-20">
          <div>
            <p className="eyebrow mb-5">Corporate upskilling, done right</p>
            <h1 className="text-4xl font-extrabold leading-[1.08] text-ink-900 md:text-5xl">
              Next-Gen <span className="text-brand-600">Expertise</span>
              <br />
              For Your <span className="text-brand-600">Enterprise</span>
            </h1>
            <p className="mt-6 max-w-md text-base text-ink-500 md:text-lg">
              Cultivate high-performance teams through expert learning designed around your
              organization&rsquo;s real skill gaps.
            </p>

            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-3">
              {checks.map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm font-medium text-ink-700">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                      <path d="M2 6.2L4.6 8.8L10 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#enquire" className="btn-primary">
                Enquire Now
              </a>
              <a href="#how-it-works" className="btn-secondary">
                See how it works
              </a>
            </div>
          </div>

          <div className="relative mx-auto flex h-72 w-full max-w-md items-center justify-center rounded-xl2 bg-gradient-to-br from-brand-600 to-brand-800 text-white shadow-card md:h-96">
            <div className="px-8 text-center">
              <p className="text-sm font-medium uppercase tracking-widest text-brand-100">Enterprise Learning</p>
              <p className="mt-3 font-display text-2xl font-bold">
                Built for teams that need real, measurable capability growth
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
