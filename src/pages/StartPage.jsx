'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { services as serviceCatalog } from '../data/services'
import { serviceMenu } from '../data/serviceMenu'
import { useSearchParams, useRouter } from 'next/navigation'
import { FiArrowRight, FiCheck, FiPhone, FiMail, FiStar } from 'react-icons/fi'
import { HiCheckCircle } from 'react-icons/hi2'
import Footer from '../components/Footer'

// Dropdown options: the current service categories
const services = serviceMenu.map((c) => c.title)

// Older links pass the original service titles (?service=WEBSITE DESIGN & DEVELOPMENT);
// map them to the category that replaced them so the form still pre-fills.
const legacyServiceTitle = Object.fromEntries(
  serviceCatalog.map((s) => [s.title, serviceMenu.find((c) => c.related === s.slug)?.title]).filter(([, t]) => t),
)

const proofPoints = [
  'Zero upfront cost — we work before you pay',
  'See the work before you commit',
  'No long-term contracts, ever',
  'Dedicated specialist on your account from day one',
  'Full-service: strategy, creative, tech & media',
]

const stats = [
  { value: '200+', label: 'Projects Delivered' },
  { value: '67+', label: 'Global Clients' },
  { value: '98%', label: 'Satisfaction Rate' },
  { value: '$0', label: 'Required Upfront' },
]

// ⚠️ DRAFT — see src/data/testimonials.js: placeholder quote matched to a real
// client logo. Replace with an approved, real statement before publishing.
const testimonial = {
  quote: 'Seeing the work before paying anything took all the risk out of the decision. Within 90 days our social channels were a real acquisition engine.',
  name: 'Julian Marsh',
  role: 'Head of Growth, Dexsora',
  initials: 'JM',
}

export default function StartPage() {
  const [focused, setFocused] = useState(null)
  const [form, setForm] = useState({ name: '', email: '', company: '', phone: '', website: '', budget: '', service: '', message: '' })
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')
  const router = useRouter()
  const searchParams = useSearchParams()

  // Prefill when arriving from the Theme Directory (/start?theme=<name>)
  useEffect(() => {
    const rawService = searchParams.get('service')
    const requestedService = legacyServiceTitle[rawService] || rawService
    if (services.includes(requestedService)) {
      setForm((f) => ({ ...f, service: requestedService }))
    }
    // Prefill from a pricing plan's "Get Started" (/start?plan=Growth Plan (yearly))
    const plan = searchParams.get('plan')
    if (plan) {
      setForm((f) => ({ ...f, message: f.message || `I'm interested in the ${plan.slice(0, 80)}.` }))
    }
    const theme = searchParams.get('theme')
    if (theme) {
      setForm((f) => ({
        ...f,
        service: 'Website Design',
        message: `I'm interested in having you set up, customise, and optimise the "${theme}" theme for my business.`,
      }))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    setError('')
    try {
      const res = await fetch('/api/strategy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const text = await res.text()
      const data = text ? JSON.parse(text) : {}
      if (!res.ok) throw new Error(data.error || 'Server error. Please try again.')
      router.push('/thank-you?type=project')
    } catch (err) {
      setError(err.message.includes('JSON') ? 'Could not reach the server. Please try again.' : err.message)
      setStatus('idle')
    }
  }

  return (
    <div className="min-h-screen font-sans">
      {/* Minimal header */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10" style={{ background: 'rgba(6,6,6,0.92)', backdropFilter: 'blur(20px)' }}>
        <div className="w-full max-w-[90rem] mx-auto px-6 py-3 flex items-center justify-between">
          <Link href="/">
            <img src="/images/logo.avif" alt="Squadtech Solution" className="h-10 w-auto object-contain" loading="eager" fetchPriority="high" />
          </Link>
          <div className="flex items-center gap-6">
            <a href="tel:+18503080763" className="hidden sm:flex items-center gap-2 text-white/50 hover:text-white transition-colors text-sm">
              <FiPhone className="w-3.5 h-3.5" /> +1 (850) 308-0763
            </a>
            <a href="mailto:inquiry@squadtechsol.com" className="hidden md:flex items-center gap-2 text-white/50 hover:text-white transition-colors text-sm">
              <FiMail className="w-3.5 h-3.5" /> inquiry@squadtechsol.com
            </a>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 text-xs font-medium text-white/60" style={{ background: 'rgba(255,255,255,0.04)' }}>
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              Taking on new clients
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <div className="pt-20 min-h-screen">
        {/* Background glows */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 left-0 w-[600px] h-[600px] rounded-full opacity-30" style={{ background: 'radial-gradient(circle, rgba(231,49,3,0.12) 0%, transparent 70%)' }} />
          <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full opacity-20" style={{ background: 'radial-gradient(circle, rgba(245,142,30,0.10) 0%, transparent 70%)' }} />
        </div>

        <div className="relative z-10 w-full max-w-[90rem] mx-auto px-6 py-12 lg:py-16">
          <div className="grid lg:grid-cols-[1fr_480px] xl:grid-cols-[1fr_520px] gap-12 xl:gap-20 items-start">

            {/* Left — copy */}
            <div className="lg:sticky lg:top-28">
              {/* Eyebrow */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-6 border border-white/10 text-white/60" style={{ background: 'rgba(255,255,255,0.04)' }}>
                <FiStar className="w-3.5 h-3.5" style={{ color: '#f58e1e' }} />
                Free strategy session — no commitment required
              </div>

              {/* Headline */}
              <h1 className="font-bold leading-[1.08] mb-6 text-white" style={{ fontSize: 'clamp(2.4rem, 4.5vw, 3.8rem)' }}>
                Get a Custom<br />
                <span style={{ background: 'linear-gradient(135deg, #e73103, #f58e1e)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                  Digital Strategy
                </span><br />
                Built for Your Brand
              </h1>

              <p className="text-white/60 text-lg leading-relaxed mb-8 max-w-lg">
                Fill out the form and our team will review your goals, build a custom plan, and present it to you — completely free. No pitch deck. No pressure. Just a real strategy.
              </p>

              {/* Proof points */}
              <ul className="space-y-3 mb-10">
                {proofPoints.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <HiCheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: '#e73103' }} />
                    <span className="text-white/70 text-sm leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>

              {/* Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-3 mb-10">
                {stats.map((stat, i) => (
                  <div key={i} className="rounded-2xl border border-white/10 text-center py-5 px-3" style={{ background: 'rgba(255,255,255,0.03)' }}>
                    <p className="text-2xl font-bold mb-1" style={{ color: i % 2 === 0 ? '#e73103' : '#f58e1e' }}>{stat.value}</p>
                    <p className="text-white/40 text-xs leading-tight">{stat.label}</p>
                  </div>
                ))}
              </div>

              {/* Testimonial */}
              <div className="rounded-2xl border border-white/10 p-6" style={{ background: 'rgba(255,255,255,0.03)' }}>
                <div className="text-3xl font-serif leading-none mb-3 select-none" style={{ color: 'rgba(231,49,3,0.4)' }}>"</div>
                <p className="text-white/70 text-sm leading-relaxed mb-4 italic">"{testimonial.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0" style={{ background: 'linear-gradient(135deg, #e73103, #f58e1e)' }}>
                    {testimonial.initials}
                  </div>
                  <div>
                    <p className="text-white text-sm font-semibold">{testimonial.name}</p>
                    <p className="text-white/40 text-xs">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right — form */}
            <div>
              <div className="rounded-3xl border border-white/10 overflow-hidden" style={{ background: 'rgba(255,255,255,0.04)' }}>
                {/* Form header */}
                <div className="px-8 pt-8 pb-6 border-b border-white/10" style={{ background: 'linear-gradient(135deg, rgba(231,49,3,0.08), rgba(245,142,30,0.04))' }}>
                  <h2 className="text-white font-bold text-xl mb-1">Start Your Free Strategy Session</h2>
                  <p className="text-white/50 text-sm">We'll respond within 24 hours with a custom plan.</p>
                </div>

                {status === 'success' ? (
                  <div className="px-8 py-16 text-center">
                    <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: 'linear-gradient(135deg, #e73103, #f58e1e)' }}>
                      <span className="text-white text-2xl font-bold">✓</span>
                    </div>
                    <h3 className="text-white text-xl font-bold mb-2">Request Sent!</h3>
                    <p className="text-white/50 text-sm">Check your inbox — we'll follow up within 24 hours with your custom strategy.</p>
                  </div>
                ) : null}
                <form
                  onSubmit={handleSubmit}
                  className="start-form px-8 py-8 space-y-5"
                  style={{ display: status === 'success' ? 'none' : undefined }}
                >
                  {/* Name + Email */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field label="Full Name" required focused={focused} name="name">
                      <input
                        type="text"
                        name="name"
                        placeholder="Your full name"
                        required
                        value={form.name}
                        onChange={set('name')}
                        onFocus={() => setFocused('name')}
                        onBlur={() => setFocused(null)}
                      />
                    </Field>
                    <Field label="Email Address" required focused={focused} name="email">
                      <input
                        type="email"
                        name="email"
                        placeholder="you@company.com"
                        required
                        value={form.email}
                        onChange={set('email')}
                        onFocus={() => setFocused('email')}
                        onBlur={() => setFocused(null)}
                      />
                    </Field>
                  </div>

                  {/* Company + Phone */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field label="Company / Brand" required focused={focused} name="company">
                      <input
                        type="text"
                        name="company"
                        placeholder="Company or brand name"
                        required
                        value={form.company}
                        onChange={set('company')}
                        onFocus={() => setFocused('company')}
                        onBlur={() => setFocused(null)}
                      />
                    </Field>
                    <Field label="Phone Number" required focused={focused} name="phone">
                      <input
                        type="tel"
                        name="phone"
                        placeholder="+1 (555) 000-0000"
                        required
                        value={form.phone}
                        onChange={set('phone')}
                        onFocus={() => setFocused('phone')}
                        onBlur={() => setFocused(null)}
                      />
                    </Field>
                  </div>

                  {/* Website + Budget */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field label="Website" focused={focused} name="website">
                      <input
                        type="text"
                        name="website"
                        placeholder="www.website.com"
                        value={form.website}
                        onChange={set('website')}
                        onFocus={() => setFocused('website')}
                        onBlur={() => setFocused(null)}
                      />
                    </Field>
                    <Field label="Estimated Budget" required focused={focused} name="budget">
                      <input
                        type="text"
                        name="budget"
                        placeholder="Add your estimated budget"
                        required
                        value={form.budget}
                        onChange={set('budget')}
                        onFocus={() => setFocused('budget')}
                        onBlur={() => setFocused(null)}
                      />
                    </Field>
                  </div>

                  {/* Service */}
                  <Field label="Service Interested In" required focused={focused} name="service">
                    <select
                      name="service"
                      required
                      value={form.service}
                      onChange={set('service')}
                      onFocus={() => setFocused('service')}
                      onBlur={() => setFocused(null)}
                    >
                      <option value="" disabled hidden>Choose a service</option>
                      {services.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </Field>

                  {/* Message */}
                  <Field label="Tell Us About Your Project" focused={focused} name="message">
                    <textarea
                      name="message"
                      placeholder="Tell us about your project, goals, timeline, or anything else that helps."
                      rows={4}
                      value={form.message}
                      onChange={set('message')}
                      onFocus={() => setFocused('message')}
                      onBlur={() => setFocused(null)}
                    />
                  </Field>

                  {error && (
                    <p className="text-red-400 text-sm text-center">{error}</p>
                  )}

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full py-4 rounded-2xl font-bold text-white text-base flex items-center justify-center gap-2 transition-all duration-200 hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed"
                    style={{
                      background: 'linear-gradient(135deg, #e73103, #f58e1e)',
                      boxShadow: '0 20px 52px rgba(231,49,3,0.28)',
                    }}
                  >
                    {status === 'loading' ? 'Sending…' : <><span>Send My Free Strategy Request</span> <FiArrowRight className="w-5 h-5" /></>}
                  </button>

                  <p className="text-center text-white/30 text-xs">
                    No spam. No contracts. 100% free consultation.
                  </p>
                </form>
              </div>

              {/* Trust badges below form */}
              <div className="mt-5 flex flex-wrap items-center justify-center gap-4">
                {['See the work first', 'No upfront payment', 'Reply within 24h'].map((badge) => (
                  <span key={badge} className="flex items-center gap-1.5 text-white/40 text-xs">
                    <FiCheck className="w-3.5 h-3.5 text-green-400" />
                    {badge}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}

function Field({ label, required, children, focused, name }) {
  const isActive = focused === name
  return (
    <div>
      <label className="block text-xs font-semibold text-white/50 mb-1.5 uppercase tracking-wider">
        {label}{required && <span className="text-red-400 ml-0.5">*</span>}
      </label>
      <div
        className="rounded-xl border transition-all duration-200 overflow-hidden"
        style={{
          background: 'rgba(255,255,255,0.05)',
          borderColor: isActive ? 'rgba(231,49,3,0.5)' : 'rgba(255,255,255,0.1)',
          boxShadow: isActive ? '0 0 0 3px rgba(231,49,3,0.08)' : 'none',
        }}
      >
        {children}
      </div>
    </div>
  )
}
