'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { FiSend, FiMapPin, FiPhone, FiMail, FiCalendar, FiArrowRight, FiFileText, FiMessageSquare } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import PageHero from '../components/PageHero'
import useScrollReveal from '../hooks/useScrollReveal'
import Footer from '../components/Footer'
import { serviceMenu } from '../data/serviceMenu'

const info = [
  { icon: FiMapPin, label: 'Address', value: '971 US Highway Suite 202N, Branchburg, NJ 08876, United States', href: null },
  { icon: FiPhone, label: 'Phone', value: '+1 (850) 308-0763', href: 'tel:+18503080763' },
  { icon: FiMail, label: 'Email', value: 'inquiry@squadtechsol.com', href: 'mailto:inquiry@squadtechsol.com' },
]

const CALENDLY = 'https://calendly.com/squadtechsolution/inquiry'
const WHATSAPP = 'https://wa.me/14029010977?text=' + encodeURIComponent("Hi Squad Tech, I'd like to talk about a project.")

const openAssistant = () => window.dispatchEvent(new CustomEvent('squad:open-assistant'))
const scrollToId = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

const channels = [
  {
    icon: FiFileText,
    color: '#e73103',
    title: 'Inquiry Form',
    copy: 'Share your goals, scope and timeline in one place. We reply with a clear next step, not a generic auto-responder.',
    action: { label: 'Fill the form', onClick: () => scrollToId('inquiry') },
    tag: 'Reply within 24h',
  },
  {
    icon: FiCalendar,
    color: '#f58e1e',
    title: 'Book a Free Call',
    copy: 'Pick a 30-minute slot that suits you. No pitch, no pressure, just an honest conversation about your growth.',
    action: { label: 'Pick a time', onClick: () => scrollToId('book') },
    tag: 'Free consultation',
  },
  {
    icon: FaWhatsapp,
    color: '#25D366',
    title: 'Chat on WhatsApp',
    copy: 'Prefer a chat thread? Message us on WhatsApp and talk straight to the team.',
    action: { label: 'Message on WhatsApp', href: WHATSAPP },
  },
  {
    icon: FiMessageSquare,
    color: '#a78bfa',
    title: "Let's Talk",
    copy: 'Ask our assistant about services, prices or past work. It points you to the right page or passes your inquiry to the team.',
    action: { label: 'Start a chat', onClick: openAssistant },
    tag: 'Instant answers',
  },
]

const faqs = [
  {
    q: 'How does your no-upfront model work?',
    a: 'We build your project first — fully designed and developed — before any payment is required. If you love it, you pay. If not, you walk away at zero cost.',
  },
  {
    q: 'How quickly can you start?',
    a: 'We can usually begin within 2–5 business days of an initial call. Most projects are in your hands within 2–4 weeks.',
  },
  {
    q: 'Do you work with international clients?',
    a: 'Yes. We serve clients across the US, UK, Europe, and beyond. Our team operates across multiple time zones.',
  },
  {
    q: 'What information do I need to get started?',
    a: 'Just a brief overview of your brand, your goals, and what you\'ve tried before. We handle the rest in the discovery call.',
  },
]

export default function ContactPage() {
  return (
    <div>
      <PageHero
        eyebrow="Get in Touch"
        title="Let's Build Something"
        titleAccent="Great"
        subtitle="Send an inquiry, book a free call, message us on WhatsApp, or chat with our assistant. Pick whatever is easiest. There's no commitment and no pitch."
        breadcrumbs={[{ label: 'Contact' }]}
      />

      {/* Ways to reach us */}
      <section className="pb-20">
        <div className="w-full max-w-[78rem] mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-5">
            {channels.map((c, i) => (
              <ChannelCard key={c.title} channel={c} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry form */}
      <section id="inquiry" className="py-20 scroll-mt-24" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="w-full max-w-[78rem] mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <ContactInfo />
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Calendly booking */}
      <section id="book" className="py-20 scroll-mt-24" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="w-full max-w-[78rem] mx-auto px-4">
          <CalendlyBlock />
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="w-full max-w-[78rem] mx-auto px-4">
          <FaqBlock />
        </div>
      </section>
      <Footer />
    </div>
  )
}

function ChannelCard({ channel, index }) {
  const { ref, visible } = useScrollReveal()
  const { icon: Icon, color, title, copy, action, tag } = channel
  const btnClass = 'btn-primary px-5 py-2.5 text-sm'

  return (
    <div
      ref={ref}
      className={`card p-7 flex flex-col transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      style={{ transitionDelay: `${index * 70}ms` }}
    >
      <div className="flex items-start gap-4 flex-1">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: `${color}1f`, border: `1px solid ${color}33` }}
        >
          <Icon className="w-5 h-5" style={{ color }} />
        </div>
        <div>
          <h3 className="text-white font-bold text-lg mb-1.5">{title}</h3>
          <p className="text-white/50 text-sm leading-relaxed">{copy}</p>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-3 mt-6 sm:pl-16">
        {action.href ? (
          <a href={action.href} target="_blank" rel="noopener noreferrer" className={btnClass}>
            {action.label} <FiArrowRight className="w-4 h-4" />
          </a>
        ) : (
          <button type="button" onClick={action.onClick} className={btnClass}>
            {action.label} <FiArrowRight className="w-4 h-4" />
          </button>
        )}
        {tag && (
          <span
            className="text-xs font-semibold px-3 py-1.5 rounded-full"
            style={{ color, background: `${color}14`, border: `1px solid ${color}29` }}
          >
            {tag}
          </span>
        )}
      </div>
    </div>
  )
}

function CalendlyBlock() {
  const { ref, visible } = useScrollReveal()
  // Only load the iframe once the section has scrolled into view (visible is
  // client-only and never flips back), so Calendly doesn't slow the first paint
  const embedUrl = visible
    ? `${CALENDLY}?${new URLSearchParams({
        embed_domain: window.location.hostname,
        embed_type: 'Inline',
        hide_gdpr_banner: '1',
        primary_color: 'e73103',
      })}`
    : null

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
    >
      <div className="max-w-2xl mb-10">
        <p className="eyebrow mb-4">Book a Free Call</p>
        <h2 className="section-title mb-4">
          Pick a time that <span className="brand-text">suits you</span>
        </h2>
        <p className="section-copy">
          30 minutes with our team. Choose a slot below and the calendar invite lands in your inbox straight away.
        </p>
      </div>
      <div className="rounded-2xl overflow-hidden border border-white/10 bg-white">
        {embedUrl ? (
          <iframe
            src={embedUrl}
            title="Book a free call with Squad Tech on Calendly"
            className="w-full block"
            style={{ height: 700, border: 0 }}
          />
        ) : (
          <div className="h-[700px] flex items-center justify-center text-sm text-black/40">Loading calendar…</div>
        )}
      </div>
      <p className="text-white/40 text-xs mt-4">
        Calendar not loading?{' '}
        <a href={CALENDLY} target="_blank" rel="noreferrer" className="text-white/70 underline underline-offset-2 hover:text-white">
          Open it on Calendly
        </a>
      </p>
    </div>
  )
}

function ContactInfo() {
  const { ref, visible } = useScrollReveal()

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
    >
      <p className="eyebrow mb-4">Inquiry Form</p>
      <h2 className="section-title mb-4">
        Tell us what you <span className="brand-text">want built</span>
      </h2>
      <p className="section-copy mb-8">
        A few lines is enough. We read every message and come back with a clear next step within one business day.
      </p>

      {/* Info cards */}
      <div className="space-y-4">
        {info.map((item, i) => (
          <div key={i} className="card flex items-start gap-4 p-5">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{
                background: i % 2 === 0 ? 'rgba(231,49,3,0.12)' : 'rgba(245,142,30,0.12)',
                border: `1px solid ${i % 2 === 0 ? 'rgba(231,49,3,0.2)' : 'rgba(245,142,30,0.2)'}`,
              }}
            >
              <item.icon
                className="w-4 h-4"
                style={{ color: i % 2 === 0 ? '#e73103' : '#f58e1e' }}
              />
            </div>
            <div>
              <div className="text-white/40 text-xs font-semibold uppercase tracking-wider mb-1">
                {item.label}
              </div>
              {item.href
                ? <a href={item.href} className="text-white text-sm font-medium hover:text-white/70 transition-colors">{item.value}</a>
                : <div className="text-white text-sm font-medium">{item.value}</div>
              }
            </div>
          </div>
        ))}
      </div>

    </div>
  )
}

function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', service: '', message: '' })
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')
  const router = useRouter()
  const { ref, visible } = useScrollReveal()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    setError('')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const text = await res.text()
      const data = text ? JSON.parse(text) : {}
      if (!res.ok) throw new Error(data.error || 'Server error. Please try again.')
      setForm({ name: '', email: '', service: '', message: '' })
      router.push('/thank-you?type=contact')
    } catch (err) {
      setError(err.message.includes('JSON') ? 'Could not reach the server. Please try again.' : err.message)
      setStatus('idle')
    }
  }

  return (
    <div
      ref={ref}
      className={`card p-7 md:p-8 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
    >
      {status === 'success' ? (
        <div className="text-center py-14">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
            style={{ background: 'linear-gradient(135deg, #e73103, #f58e1e)' }}
          >
            <span className="text-white text-2xl font-bold">✓</span>
          </div>
          <h3 className="text-white text-xl font-bold mb-2">Message Sent!</h3>
          <p className="text-white/50 text-sm">We'll be in touch within 24 business hours.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <h3 className="text-white font-bold text-lg mb-5">Send a Message</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-white/60 text-xs font-semibold uppercase tracking-wider mb-2">
                Your Name
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="John Doe"
                className="w-full rounded-xl px-4 py-3 text-white text-sm outline-none transition-all duration-200 border border-white/10 focus:border-white/25"
                style={{ background: 'rgba(255,255,255,0.05)' }}
              />
            </div>
            <div>
              <label className="block text-white/60 text-xs font-semibold uppercase tracking-wider mb-2">
                Email Address
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="john@company.com"
                className="w-full rounded-xl px-4 py-3 text-white text-sm outline-none transition-all duration-200 border border-white/10 focus:border-white/25"
                style={{ background: 'rgba(255,255,255,0.05)' }}
              />
            </div>
          </div>
          <div>
            <label className="block text-white/60 text-xs font-semibold uppercase tracking-wider mb-2">
              Service Interested In
            </label>
            <select
              value={form.service}
              onChange={(e) => setForm({ ...form, service: e.target.value })}
              className="w-full rounded-xl px-4 py-3 text-white/70 text-sm outline-none transition-all duration-200 border border-white/10 focus:border-white/25"
              style={{ background: 'rgba(10,10,10,0.95)' }}
            >
              <option value="">Select a service...</option>
              {serviceMenu.map((s) => (
                <option key={s.slug}>{s.title}</option>
              ))}
              <option>Not sure — let&apos;s discuss</option>
            </select>
          </div>
          <div>
            <label className="block text-white/60 text-xs font-semibold uppercase tracking-wider mb-2">
              Your Message
            </label>
            <textarea
              required
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Tell us about your project, goals, and timeline..."
              className="w-full rounded-xl px-4 py-3 text-white text-sm outline-none transition-all duration-200 border border-white/10 focus:border-white/25 resize-none"
              style={{ background: 'rgba(255,255,255,0.05)' }}
            />
          </div>
          {error && (
            <p className="text-red-400 text-sm text-center">{error}</p>
          )}
          <button
            type="submit"
            disabled={status === 'loading'}
            className="btn-primary w-full py-3.5 text-sm disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {status === 'loading' ? 'Sending…' : <><span>Send Message</span> <FiSend className="w-4 h-4" /></>}
          </button>
        </form>
      )}
    </div>
  )
}

function FaqBlock() {
  const { ref, visible } = useScrollReveal()

  return (
    <div>
      <div
        ref={ref}
        className={`max-w-2xl mb-10 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      >
        <p className="eyebrow mb-4">FAQ</p>
        <h2 className="section-title">
          Common <span className="brand-text">Questions</span>
        </h2>
      </div>
      <div className="grid md:grid-cols-2 gap-5">
        {faqs.map((faq, i) => (
          <FaqCard key={i} faq={faq} index={i} />
        ))}
      </div>
    </div>
  )
}

function FaqCard({ faq, index }) {
  const { ref, visible } = useScrollReveal()
  return (
    <div
      ref={ref}
      className={`card transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      style={{ transitionDelay: `${index * 70}ms` }}
    >
      <h4 className="text-white font-semibold text-sm mb-2">{faq.q}</h4>
      <p className="text-white/50 text-sm leading-relaxed">{faq.a}</p>
    </div>
  )
}
