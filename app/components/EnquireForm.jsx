'use client'

import { useState } from 'react'

const initialState = { name: '', email: '', company: '', teamSize: '', message: '' }

export default function EnquireForm() {
  const [form, setForm] = useState(initialState)
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [errorMessage, setErrorMessage] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setStatus('loading')
    setErrorMessage('')

    try {
      const response = await fetch('/api/enquire', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong. Please try again.')
      }

      setStatus('success')
      setForm(initialState)
    } catch (error) {
      setStatus('error')
      setErrorMessage(error.message)
    }
  }

  return (
    <section id="enquire" className="section-pad">
      <div className="container-narrow grid gap-10 rounded-xl2 border border-ink-800/5 bg-white px-6 py-14 shadow-card md:grid-cols-2 md:px-12">
        <div>
          <p className="eyebrow">Get in touch</p>
          <h2 className="mt-3 text-3xl font-bold text-ink-900 md:text-4xl">
            Let&rsquo;s build your team&rsquo;s learning roadmap
          </h2>
          <p className="mt-4 max-w-sm text-ink-500">
            Tell us a bit about your organization and a program consultant will follow up within
            two business days.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-1.5 block text-xs font-semibold text-ink-700">
                Full name
              </label>
              <input
                id="name"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Jordan Lee"
                className="w-full rounded-lg border border-ink-800/10 px-4 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-1.5 block text-xs font-semibold text-ink-700">
                Work email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="jordan@company.com"
                className="w-full rounded-lg border border-ink-800/10 px-4 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="company" className="mb-1.5 block text-xs font-semibold text-ink-700">
                Company
              </label>
              <input
                id="company"
                name="company"
                required
                value={form.company}
                onChange={handleChange}
                placeholder="Company name"
                className="w-full rounded-lg border border-ink-800/10 px-4 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
              />
            </div>
            <div>
              <label htmlFor="teamSize" className="mb-1.5 block text-xs font-semibold text-ink-700">
                Team size
              </label>
              <select
                id="teamSize"
                name="teamSize"
                value={form.teamSize}
                onChange={handleChange}
                className="w-full rounded-lg border border-ink-800/10 px-4 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
              >
                <option value="">Select a range</option>
                <option value="1-50">1 - 50</option>
                <option value="51-200">51 - 200</option>
                <option value="201-1000">201 - 1000</option>
                <option value="1000+">1000+</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="message" className="mb-1.5 block text-xs font-semibold text-ink-700">
              What are you hoping to solve?
            </label>
            <textarea
              id="message"
              name="message"
              rows={3}
              value={form.message}
              onChange={handleChange}
              placeholder="e.g. Upskilling our data team on ML fundamentals"
              className="w-full rounded-lg border border-ink-800/10 px-4 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            />
          </div>

          <button type="submit" disabled={status === 'loading'} className="btn-primary w-full disabled:opacity-60">
            {status === 'loading' ? 'Sending...' : 'Submit enquiry'}
          </button>

          {status === 'success' && (
            <p className="text-sm font-medium text-emerald-600">
              Thanks! Your enquiry has been received. We&rsquo;ll be in touch shortly.
            </p>
          )}
          {status === 'error' && (
            <p className="text-sm font-medium text-red-600">{errorMessage}</p>
          )}
        </form>
      </div>
    </section>
  )
}
