'use client'

import { memo } from 'react'
import Link from 'next/link'
import { FiArrowRight, FiCheck, FiArrowUpRight, FiPlus, FiBriefcase, FiUserCheck } from 'react-icons/fi'
import { getCategory } from '../data/serviceMenu'
import { getSubService } from '../data/subServices'
import { services } from '../data/services'
import useScrollReveal from '../hooks/useScrollReveal'
import Footer from '../components/Footer'
import { ServicePortfolio, ServiceReviews } from '../components/ServiceProof'

const toRgb = (hex) => (hex === '#e73103' ? '231,49,3' : '245,142,30')
const divider = { borderTop: '1px solid rgba(255,255,255,0.06)' }

const developerLevels = [
  { level: 'Junior Developer', desc: 'Well-defined tasks, fixes and smaller features under senior review.' },
  { level: 'Mid-Level Developer', desc: 'Owns features end to end and works independently in your stack.' },
  { level: 'Senior Developer', desc: 'Leads architecture, complex builds and code reviews for your team.' },
]

function Reveal({ children, className = '', delay = 0 }) {
  const { ref, visible } = useScrollReveal()
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

export default function SubServicePage({ categorySlug, id }) {
  const category = getCategory(categorySlug)
  const item = category?.items.find((i) => i.id === id)
  const detail = getSubService(categorySlug, id)
  if (!category || !item || !detail) return null

  const related = services.find((s) => s.slug === category.related)
  const quoteHref = `/start?service=${encodeURIComponent(category.title)}`
  const siblings = category.items.filter((i) => i.id !== id)
  const rgb = toRgb(category.accentColor)
  const accent = category.accentColor
  const Icon = category.icon

  return (
    <div>
      {/* Hero */}
      <section className="pt-36 pb-20 relative overflow-hidden">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[500px] pointer-events-none"
          style={{ background: `radial-gradient(ellipse, rgba(${rgb},0.08) 0%, transparent 65%)` }}
        />
        <div className="w-full max-w-[78rem] mx-auto px-4 relative z-10">
          <nav className="flex flex-wrap items-center gap-1.5 text-xs text-white/30 mb-6 font-medium">
            <Link href="/" className="hover:text-white/60 transition-colors">Home</Link>
            <span className="text-white/20">/</span>
            <Link href="/services" className="hover:text-white/60 transition-colors">Services</Link>
            <span className="text-white/20">/</span>
            <Link href={category.href} className="hover:text-white/60 transition-colors">{category.title}</Link>
            <span className="text-white/20">/</span>
            <span className="text-white/60">{item.label}</span>
          </nav>

          <div className="grid lg:grid-cols-[1.2fr_1fr] gap-12 items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-6">
                <span
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold border"
                  style={{ color: accent, background: `rgba(${rgb},0.08)`, borderColor: `rgba(${rgb},0.2)` }}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {item.label}
                </span>
                <span className="px-3 py-1.5 rounded-full text-xs font-semibold border border-white/10 text-white/50">
                  {detail.offerings.length} solutions
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-5">{detail.headline}</h1>
              <p className="section-copy text-lg mb-8">{detail.intro}</p>
              <div className="flex flex-wrap gap-3">
                <Link href={quoteHref} className="btn-primary px-6 py-3 text-sm">
                  Get a Quote <FiArrowRight className="w-4 h-4" />
                </Link>
                <a href="https://calendly.com/squadtechsolution/inquiry" target="_blank" rel="noreferrer" className="btn-secondary px-6 py-3 text-sm">
                  Book a Free Call
                </a>
              </div>
            </div>

            {/* Every project includes */}
            <div className="card p-7" style={{ borderColor: `rgba(${rgb},0.2)` }}>
              <p className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-5">Every project includes</p>
              <ul className="space-y-3 mb-7">
                {detail.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-3 text-sm text-white/75">
                    <span className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: `rgba(${rgb},0.12)` }}>
                      <FiCheck className="w-3 h-3" style={{ color: accent }} />
                    </span>
                    {d}
                  </li>
                ))}
                <li className="flex items-start gap-3 text-sm text-white/75">
                  <span className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: `rgba(${rgb},0.12)` }}>
                    <FiCheck className="w-3 h-3" style={{ color: accent }} />
                  </span>
                  Full source code ownership
                </li>
              </ul>
              <p className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-3">Built with</p>
              <div className="flex flex-wrap gap-1.5">
                {detail.tech.slice(0, 6).map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded-full text-xs font-medium border border-white/10 text-white/55" style={{ background: 'rgba(255,255,255,0.03)' }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What we build */}
      <section className="py-20" style={divider}>
        <div className="w-full max-w-[78rem] mx-auto px-4">
          <Reveal className="max-w-2xl mb-12">
            <p className="eyebrow mb-4">What We Build</p>
            <h2 className="section-title">
              {item.label} <span className="brand-text">Solutions</span>
            </h2>
          </Reveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {detail.offerings.map((o, i) => (
              <OfferingCard key={o.title} offering={o} index={i} accent={accent} rgb={rgb} quoteHref={quoteHref} />
            ))}
          </div>
        </div>
      </section>

      {/* Proof: relevant work + client reviews, before pricing */}
      <ServicePortfolio category={category} keywords={item.label.split(/[ &/]+/).filter((w) => w.length > 2)} limit={3} />
      <ServiceReviews category={category} />

      {/* Ways to work with us */}
      <section className="py-20" style={divider}>
        <div className="w-full max-w-[78rem] mx-auto px-4">
          <Reveal className="max-w-2xl mb-12">
            <p className="eyebrow mb-4">Ways to Work With Us</p>
            <h2 className="section-title">
              Pick the Model That <span className="brand-text">Fits Your Project</span>
            </h2>
          </Reveal>
          <div className="grid lg:grid-cols-2 gap-5">
            <Reveal>
              <div className="card h-full flex flex-col p-8" style={{ borderColor: `rgba(${rgb},0.3)` }}>
                <div className="flex items-center justify-between gap-3 mb-6">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest" style={{ color: accent }}>
                    <FiBriefcase className="w-4 h-4" /> Option 01 · Fixed-Scope Project
                  </span>
                </div>
                <p className="text-white/40 text-xs uppercase tracking-wider mb-1">{detail.priceFrom ? 'Starting at' : 'Pricing'}</p>
                <p className="text-3xl font-bold text-white mb-2">{detail.priceFrom || 'Custom quote'}</p>
                <p className="text-white/50 text-sm leading-relaxed mb-6">
                  A clear scope, timeline and fixed price agreed before we start. Best when you know what you want built.
                </p>
                <ul className="space-y-3 mb-8">
                  {detail.deliverables.map((d) => (
                    <li key={d} className="flex items-center gap-3 text-sm text-white/70">
                      <FiCheck className="w-4 h-4 flex-shrink-0" style={{ color: accent }} /> {d}
                    </li>
                  ))}
                </ul>
                <Link href={quoteHref} className="btn-primary px-6 py-3 text-sm mt-auto self-start">
                  Get a Quote <FiArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <div className="card h-full flex flex-col p-8">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#f58e1e] mb-6">
                  <FiUserCheck className="w-4 h-4" /> Option 02 · Hire a Developer
                </span>
                <p className="text-white/40 text-xs uppercase tracking-wider mb-1">Monthly</p>
                <p className="text-3xl font-bold text-white mb-2">Dedicated developer</p>
                <p className="text-white/50 text-sm leading-relaxed mb-6">
                  A pre-vetted developer who joins your team full-time or part-time, with a two-week trial on every placement.
                </p>
                <div className="space-y-2 mb-8">
                  {developerLevels.map((l) => (
                    <div key={l.level} className="flex items-start gap-3 px-4 py-3 rounded-xl border border-white/[0.06]" style={{ background: 'rgba(255,255,255,0.02)' }}>
                      <FiCheck className="w-4 h-4 flex-shrink-0 mt-0.5 text-[#f58e1e]" />
                      <div>
                        <p className="text-white text-sm font-semibold">{l.level}</p>
                        <p className="text-white/45 text-xs leading-relaxed">{l.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-auto flex flex-wrap gap-3">
                  <Link href="/services/dedicated-team" className="btn-secondary px-6 py-3 text-sm">
                    Hire a Developer <FiArrowRight className="w-4 h-4" />
                  </Link>
                  <Link href="/pricing" className="inline-flex items-center gap-1.5 px-2 text-sm font-semibold text-white/50 hover:text-white transition-colors">
                    View Pricing
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Tech stack */}
      <section className="py-20" style={divider}>
        <div className="w-full max-w-[78rem] mx-auto px-4 grid lg:grid-cols-[1fr_1.4fr] gap-10 items-center">
          <Reveal>
            <p className="eyebrow mb-4">Tech Stack</p>
            <h2 className="section-title mb-4">
              Proven Tools, <span className="brand-text">Chosen for Your Goals</span>
            </h2>
            <p className="section-copy">We pick the stack that fits your product, team and budget, not the latest trend.</p>
          </Reveal>
          <Reveal delay={80}>
            <div className="flex flex-wrap gap-2.5">
              {detail.tech.map((t) => (
                <span
                  key={t}
                  className="px-4 py-2.5 rounded-xl text-sm font-medium text-white/75 border border-white/10 hover:text-white hover:-translate-y-0.5 transition-all duration-200"
                  style={{ background: 'rgba(255,255,255,0.03)' }}
                >
                  {t}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Process */}
      {related?.process?.length > 0 && (
        <section className="py-20" style={divider}>
          <div className="w-full max-w-[78rem] mx-auto px-4">
            <Reveal className="max-w-2xl mb-12">
              <p className="eyebrow mb-4">Our Process</p>
              <h2 className="section-title">How We <span className="brand-text">Deliver</span></h2>
            </Reveal>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
              {related.process.map((step, i) => (
                <Reveal key={step.step} delay={i * 60}>
                  <div className="p-5 rounded-2xl border border-white/10 h-full" style={{ background: 'rgba(255,255,255,0.03)' }}>
                    <div className="text-4xl font-black leading-none mb-4 select-none" style={{ color: `rgba(${rgb},0.25)` }}>{step.step}</div>
                    <h4 className="text-white font-semibold text-sm mb-1.5">{step.title}</h4>
                    <p className="text-white/50 text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="py-20" style={divider}>
        <div className="w-full max-w-[78rem] mx-auto px-4 grid lg:grid-cols-[1fr_1.6fr] gap-10">
          <Reveal>
            <p className="eyebrow mb-4">FAQ</p>
            <h2 className="section-title">
              Questions About <span className="brand-text">{item.label}</span>
            </h2>
          </Reveal>
          <div className="space-y-3">
            {detail.faqs.map((f, i) => (
              <details
                key={f.q}
                className="group rounded-2xl border border-white/10 open:border-white/20 transition-colors"
                style={{ background: 'rgba(255,255,255,0.03)' }}
                open={i === 0}
              >
                <summary className="flex items-center justify-between gap-4 px-6 py-5 cursor-pointer list-none text-white font-semibold text-sm [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <FiPlus className="w-4 h-4 flex-shrink-0 transition-transform duration-300 group-open:rotate-45" style={{ color: accent }} />
                </summary>
                <p className="px-6 pb-5 -mt-1 text-white/55 text-sm leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Related sub-services */}
      <section className="py-20" style={divider}>
        <div className="w-full max-w-[78rem] mx-auto px-4">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <p className="eyebrow mb-3">More in {category.title}</p>
              <h2 className="section-title">Related <span className="brand-text">Services</span></h2>
            </div>
            <Link href={category.href} className="btn-secondary px-5 py-2.5 text-sm shrink-0">
              All {category.title} <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {siblings.map((s) => (
              <Link key={s.id} href={s.href} className="group card block relative overflow-hidden transition-all duration-300 hover:border-white/20 hover:-translate-y-1">
                <div
                  className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }}
                />
                <h3 className="text-white font-semibold text-sm mb-1.5">{s.label}</h3>
                <p className="text-white/40 text-xs leading-relaxed mb-4">{s.desc}</p>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold" style={{ color: accent }}>
                  Learn More <FiArrowUpRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="py-20" style={divider}>
        <div className="w-full max-w-[78rem] mx-auto px-4">
          <div className="card text-center py-14 px-6 relative overflow-hidden" style={{ borderColor: `rgba(${rgb},0.25)` }}>
            <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse at top, rgba(${rgb},0.12), transparent 60%)` }} />
            <div className="relative">
              <p className="eyebrow mb-4">Let&apos;s Make It Happen</p>
              <h2 className="text-2xl md:text-4xl font-bold text-white mb-4">
                Ready to Start Your <span className="brand-text">{item.label}</span> Project?
              </h2>
              <p className="section-copy max-w-lg mx-auto mb-8">
                Tell us what you need and get a clear plan, timeline and quote, usually within one business day.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <Link href={quoteHref} className="btn-primary px-8 py-3">
                  Get a Quote <FiArrowRight className="w-4 h-4" />
                </Link>
                <a href="https://calendly.com/squadtechsolution/inquiry" target="_blank" rel="noreferrer" className="btn-secondary px-8 py-3">
                  Book a Free Call
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  )
}

const OfferingCard = memo(function OfferingCard({ offering, index, accent, rgb, quoteHref }) {
  const { ref, visible } = useScrollReveal()
  return (
    <div
      ref={ref}
      className={`group card flex flex-col relative overflow-hidden transition-all duration-700 hover:border-white/20 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${(index % 3) * 80}ms` }}
    >
      <div
        className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }}
      />
      <div className="flex items-center justify-between gap-3 mb-5">
        <span className="text-xs font-bold tabular-nums" style={{ color: `rgba(${rgb},0.7)` }}>
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold" style={{ background: `rgba(${rgb},0.1)`, color: accent }}>
          {offering.tag}
        </span>
      </div>
      <h3 className="text-white font-semibold text-lg mb-2">{offering.title}</h3>
      <p className="text-white/50 text-sm leading-relaxed mb-6 flex-1">{offering.desc}</p>
      <Link href={quoteHref} className="inline-flex items-center gap-1.5 text-sm font-semibold self-start group/link" style={{ color: accent }}>
        Discuss This <FiArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
      </Link>
    </div>
  )
})
