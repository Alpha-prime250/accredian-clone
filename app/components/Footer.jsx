import { navLinks } from '@/app/data/siteData'

export default function Footer() {
  return (
    <footer className="border-t border-ink-800/5 bg-ink-900 text-ink-400">
      <div className="container-narrow grid gap-10 px-6 py-14 md:grid-cols-4 md:px-16">
        <div>
          <p className="font-display text-xl font-extrabold text-white">accredian</p>
          <p className="mt-1 text-xs text-ink-400">credentials that matter</p>
          <p className="mt-4 max-w-xs text-sm">
            Enterprise learning programs that turn skill gaps into measurable, on-the-job
            capability.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold text-white">Explore</p>
          <ul className="mt-4 space-y-2 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition-colors hover:text-white">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-white">Company</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href="#" className="transition-colors hover:text-white">About</a></li>
            <li><a href="#" className="transition-colors hover:text-white">Careers</a></li>
            <li><a href="#" className="transition-colors hover:text-white">Privacy Policy</a></li>
            <li><a href="#" className="transition-colors hover:text-white">Terms of Service</a></li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-white">Get in touch</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>enterprise@accredian.com</li>
            <li>+91 98765 43210</li>
            <li>
              <a href="#enquire" className="font-medium text-brand-300 hover:text-brand-200">
                Enquire now →
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5 px-6 py-6 text-center text-xs text-ink-400 md:px-16">
        © {new Date().getFullYear()} Accredian Enterprise Clone. Built for educational purposes only.
      </div>
    </footer>
  )
}
