import { testimonials } from '@/app/data/siteData'

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-pad bg-ink-800/[0.02]">
      <div className="container-narrow">
        <div className="max-w-xl">
          <p className="eyebrow">Testimonials</p>
          <h2 className="mt-3 text-3xl font-bold text-ink-900 md:text-4xl">What L&amp;D leaders say</h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <figure key={testimonial.name} className="card flex flex-col justify-between">
              <blockquote className="text-sm leading-relaxed text-ink-700">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 border-t border-ink-800/5 pt-4">
                <p className="text-sm font-semibold text-ink-900">{testimonial.name}</p>
                <p className="text-xs text-ink-400">{testimonial.company}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
