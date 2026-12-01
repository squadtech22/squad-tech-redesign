'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { FiArrowRight, FiCheck, FiDownload, FiLinkedin, FiLoader } from 'react-icons/fi'
import { NEWSLETTER_CONSENT_TEXT, LINKEDIN_NEWSLETTER_URL } from '../data/newsletter'
import useScrollReveal from '../hooks/useScrollReveal'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function NewsletterSignup() {
  const pathname = usePathname()
  const [email, setEmail] = useState('')
  const [consent, setConsent] = useState(false)
  const [website, setWebsite] = useState('') // honeypot
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [error, setError] = useState('')
  const { ref, visible } = useScrollReveal()

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    if (!EMAIL_RE.test(email.trim())) return setError('Please enter a valid email address.')
    if (!consent) return setError('Please tick the box to agree to receive our emails.')
    setStatus('loading')
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), consent: true, source: pathname, website }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error || 'Could not subscribe right now. Please try again.')
      setStatus('success')
    } catch (err) {
      setStatus('error')
      setError(err.message)
    }
  }

  return (
    <section className="py-24 relative overflow-hidden" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div
        className="absolute -left-40 top-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(231,49,3,0.12), transparent 65%)' }}
      />
      <div
        ref={ref}
        className={`w-full max-w-[78rem] mx-auto px-4 relative z-10 grid lg:grid-cols-2 gap-14 items-center transition-all duration-700 ${
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        {/* Left: copy + form */}
        <div>
          <p className="eyebrow mb-4">Newsletter</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white leading-[1.08] mb-5">
            Get the Squad&apos;s notes <span className="brand-text">in your inbox</span>
          </h2>
          <p className="section-copy max-w-lg mb-8">
            One email a month. What we shipped, what we learned, free downloadable reports, and one growth or AI tip you can use the same day.
          </p>

          {status === 'success' ? (
            <div className="mega-item-in max-w-lg rounded-2xl border border-green-500/30 bg-green-500/[0.06] px-6 py-5" role="status">
              <p className="flex items-center gap-2 text-white font-semibold">
                <span className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center"><FiCheck className="w-4 h-4 text-white" /></span>
                You&apos;re subscribed!
              </p>
              <p className="text-white/55 text-sm mt-2">
                Check your inbox for a welcome email. You can unsubscribe at any time.
              </p>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="max-w-lg">
              <div className="flex flex-col sm:flex-row gap-3">
                <label htmlFor="newsletter-email" className="sr-only">Email address</label>
                <input
                  id="newsletter-email"
                  type="email"
                  autoComplete="email"
                  placeholder="Your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 min-w-0 px-5 py-3.5 rounded-xl text-sm text-white placeholder-white/35 border border-white/15 bg-white/[0.06] outline-none focus:border-[#f58e1e]/70 focus:bg-white/[0.08] transition-colors"
                  required
                />
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="group inline-flex items-center justify-center gap-3 pl-6 pr-1.5 py-1.5 rounded-xl text-sm font-bold text-white transition-all duration-300 hover:shadow-[0_10px_30px_rgba(231,49,3,0.45)] disabled:opacity-70"
                  style={{ background: 'linear-gradient(135deg, #e73103, #f58e1e)' }}
                >
                  Subscribe
                  <span className="w-9 h-9 rounded-lg bg-white flex items-center justify-center text-[#e73103] transition-transform duration-300 group-hover:translate-x-0.5">
                    {status === 'loading' ? <FiLoader className="w-4 h-4 animate-spin" /> : <FiArrowRight className="w-4 h-4" />}
                  </span>
                </button>
              </div>

              {/* Honeypot (hidden from people) */}
              <input type="text" name="website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} className="hidden" aria-hidden="true" />

              <label className="mt-4 flex items-start gap-3 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 w-4 h-4 flex-shrink-0 accent-[#e73103] cursor-pointer"
                />
                <span className="text-xs text-white/55 leading-relaxed">
                  {NEWSLETTER_CONSENT_TEXT}{' '}
                  <Link href="/privacy-policy" className="underline hover:text-white">Privacy Policy</Link>
                </span>
              </label>

              {error && <p className="mt-3 text-sm text-red-400" role="alert">{error}</p>}

              <p className="mt-4 text-xs text-white/40">
                No spam, ever.{' '}
                <a href={LINKEDIN_NEWSLETTER_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[#4a9eda] hover:underline">
                  <FiLinkedin className="w-3.5 h-3.5" /> Prefer LinkedIn? Subscribe there
                </a>
              </p>
            </form>
          )}
        </div>

        {/* Right: sample email preview */}
        <div className="relative lg:pl-8">
          <div className="relative max-w-[520px] mx-auto lg:ml-auto animate-float motion-reduce:animate-none">
            <div className="rounded-3xl bg-white text-[#111] shadow-[0_30px_80px_rgba(0,0,0,0.55)] overflow-hidden">
              <div className="flex items-center gap-3 px-6 py-4 border-b border-black/[0.07]">
                <span className="w-10 h-10 rounded-full flex items-center justify-center text-white font-black text-sm" style={{ background: 'linear-gradient(135deg, #e73103, #f58e1e)' }}>
                  ST
                </span>
                <div className="leading-tight">
                  <p className="text-sm font-semibold">Squad Tech Solution</p>
                  <p className="text-xs text-black/45">to you, once a month</p>
                </div>
              </div>
              <div className="px-6 pt-5 pb-6">
                <p className="text-xl md:text-2xl font-semibold leading-snug mb-3">3 things we shipped this month</p>
                <p className="text-sm text-black/60 leading-relaxed mb-4">
                  Hi, quick one this month. We rebuilt furnitureguy.co.uk around one-tap WhatsApp quotes, published our MiniBro AI tutor case study, and added a free website audit checklist you can download today.
                </p>
                <div className="relative aspect-[16/8] rounded-2xl overflow-hidden bg-black/5">
                  <Image
                    src="/portfolio/case-studies/furnitureguy-2.jpg"
                    alt="Furniture Guy website, featured in the newsletter"
                    fill
                    sizes="(max-width: 1024px) 90vw, 480px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>
            <Link
              href="/resources"
              className="absolute -bottom-5 left-6 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-[#111] text-xs font-bold shadow-xl hover:-translate-y-0.5 transition-transform"
            >
              Free reports inside <FiDownload className="w-3.5 h-3.5 text-[#e73103]" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
