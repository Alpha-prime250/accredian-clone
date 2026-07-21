'use client'

import { useState } from 'react'
import { faqs } from '@/app/data/siteData'

function FaqItem({ faq, isOpen, onToggle }) {
  return (
    <div className="rounded-xl border border-ink-800/10">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
      >
        <span className="text-sm font-semibold text-ink-900 md:text-base">{faq.question}</span>
        <span
          className={`flex h-7 w-7 flex-none items-center justify-center rounded-full bg-brand-50 text-brand-700 transition-transform duration-200 ${
            isOpen ? 'rotate-45' : ''
          }`}
          aria-hidden="true"
        >
          +
        </span>
      </button>
      {isOpen && (
        <div className="px-5 pb-5 text-sm text-ink-500">{faq.answer}</div>
      )}
    </div>
  )
}

export default function Faqs() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faqs" className="section-pad">
      <div className="container-narrow">
        <div className="max-w-xl">
          <p className="eyebrow">FAQs</p>
          <h2 className="mt-3 text-3xl font-bold text-ink-900 md:text-4xl">Frequently asked questions</h2>
        </div>

        <div className="mt-10 space-y-4 md:max-w-3xl">
          {faqs.map((faq, index) => (
            <FaqItem
              key={faq.question}
              faq={faq}
              isOpen={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? -1 : index)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
