'use client'

import { useState } from 'react'
import { navLinks } from '@/app/data/siteData'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  const handleLinkClick = () => setOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-ink-800/5 bg-white/90 backdrop-blur">
      <div className="container-narrow flex items-center justify-between px-6 py-4 lg:px-10">
        <a href="#home" className="flex flex-col leading-none">
          <span className="font-display text-xl font-extrabold text-brand-700">accredian</span>
          <span className="text-[10px] font-medium tracking-wide text-ink-400">credentials that matter</span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink-700 transition-colors hover:text-brand-700"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <a href="#enquire" className="btn-primary">
            Enquire Now
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle navigation menu"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-800/10 lg:hidden"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            {open ? (
              <path d="M4 4L16 16M16 4L4 16" stroke="#0b1220" strokeWidth="1.8" strokeLinecap="round" />
            ) : (
              <path d="M2.5 5H17.5M2.5 10H17.5M2.5 15H17.5" stroke="#0b1220" strokeWidth="1.8" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="border-t border-ink-800/5 bg-white px-6 pb-6 lg:hidden">
          <nav className="flex flex-col gap-1 pt-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="rounded-lg px-2 py-2.5 text-sm font-medium text-ink-700 hover:bg-brand-50 hover:text-brand-700"
              >
                {link.label}
              </a>
            ))}
            <a href="#enquire" onClick={handleLinkClick} className="btn-primary mt-3 w-full">
              Enquire Now
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
