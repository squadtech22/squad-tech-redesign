'use client'

// Public inquiry form opened from the Contact page.
// UI ONLY for now: submitting shows the thank-you state but nothing is sent or saved.

import { useEffect, useState } from 'react'
import { FiX, FiSend, FiCheckCircle, FiClipboard } from 'react-icons/fi'
import { LEAD_SERVICES, BUDGETS } from '../data/sampleLeads'

const SERVICES = LEAD_SERVICES.filter((s) => s !== 'Resources')
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const inputCls = 'w-full px-3.5 py-2.5 rounded-xl border border-white/10 bg-white/5 text-sm text-white placeholder-white/30 outline-none focus:border-white/25 transition-colors [&>option]:bg-neutral-900'

export default function InquiryFormModal({ open, onClose }) {
  const empty = { name: '', email: '', phone: '', company: '', country: '', service: '', budget: '', message: '' }
  const [form, setForm] = useState(empty)
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  // Esc closes; reset the form each time it opens
  useEffect(() => {
    if (!open) return
    setForm(empty); setError(''); setSent(false)
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  if (!open) return null

  const set = (k) => (e) => { setForm((f) => ({ ...f, [k]: e.target.value })); setError('') }

  const submit = (e) => {
    e.preventDefault()
    if (!form.name.trim()) return setError('Please enter your name.')
    if (!EMAIL_RE.test(form.email.trim())) return setError('Please enter a valid email address.')
    if (!form.message.trim()) return setError('Please tell us a little about your project.')
    setSent(true)
  }

  return (
    <div
      className="fixed inset-0 z-[10000] flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(8px)' }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-white/10 p-7" style={{ background: '#0b0b0b' }}>
        {sent ? (
          <div className="text-center py-10">
            <FiCheckCircle className="w-14 h-14 mx-auto mb-5" style={{ color: '#4ade80' }} />
            <h2 className="text-2xl font-bold text-white mb-2">Thanks, {form.name.split(' ')[0]}!</h2>
            <p className="text-white/50 text-sm max-w-sm mx-auto mb-8">
              Your inquiry is in. Someone from our team will get back to you within one business day.
            </p>
            <button onClick={onClose} className="btn-primary px-6 py-2.5 text-sm">Close</button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <div className="flex items-start justify-between mb-6">
              <div>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ background: 'linear-gradient(135deg, #e73103, #f58e1e)' }}>
                  <FiClipboard className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-xl font-bold text-white">Inquiry Form</h2>
                <p className="text-white/40 text-sm mt-1">Tell us about your project and we&apos;ll come back with a plan.</p>
              </div>
              <button type="button" onClick={onClose} aria-label="Close" className="p-2 rounded-lg text-white/40 hover:text-white hover:bg-white/5 transition-colors">
                <FiX className="w-5 h-5" />
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Full name *"><input value={form.name} onChange={set('name')} placeholder="Jane Smith" className={inputCls} /></Field>
              <Field label="Email *"><input type="email" value={form.email} onChange={set('email')} placeholder="jane@company.com" className={inputCls} /></Field>
              <Field label="Phone"><input value={form.phone} onChange={set('phone')} placeholder="+1 555 000 0000" className={inputCls} /></Field>
              <Field label="Company"><input value={form.company} onChange={set('company')} placeholder="Acme Inc." className={inputCls} /></Field>
              <Field label="Service you need">
                <select value={form.service} onChange={set('service')} className={inputCls}>
                  <option value="">Select a service…</option>
                  {SERVICES.map((s) => <option key={s}>{s}</option>)}
                </select>
              </Field>
              <Field label="Budget">
                <select value={form.budget} onChange={set('budget')} className={inputCls}>
                  <option value="">Select a budget…</option>
                  {BUDGETS.map((b) => <option key={b}>{b}</option>)}
                </select>
              </Field>
              <div className="sm:col-span-2">
                <Field label="Country"><input value={form.country} onChange={set('country')} placeholder="United States" className={inputCls} /></Field>
              </div>
              <div className="sm:col-span-2">
                <Field label="Project details *">
                  <textarea rows={4} value={form.message} onChange={set('message')} placeholder="What do you need, your timeline, and anything else we should know…" className={`${inputCls} resize-none`} />
                </Field>
              </div>
            </div>

            {error && <p className="text-sm mt-4" style={{ color: '#e73103' }}>{error}</p>}

            <div className="flex justify-end gap-3 mt-7">
              <button type="button" onClick={onClose} className="px-5 py-2.5 rounded-xl text-sm font-medium border border-white/10 text-white/60 hover:text-white hover:border-white/20 transition-colors">Cancel</button>
              <button type="submit" className="btn-primary !px-6 !py-2.5 text-sm !rounded-xl"><FiSend className="w-4 h-4" /> Send Inquiry</button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="block text-xs font-medium text-white/45 mb-1.5">{label}</span>
      {children}
    </label>
  )
}
