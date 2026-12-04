'use client'

import { memo } from 'react'
import Link from 'next/link'
import { FiArrowRight, FiCheck, FiArrowUpRight, FiArrowDown } from 'react-icons/fi'
import { serviceMenu, getCategory } from '../data/serviceMenu'
import { services } from '../data/services'
import useScrollReveal from '../hooks/useScrollReveal'
import Footer from '../components/Footer'
import PricingPlans from '../components/PricingPlans'
import { ServicePortfolio, ServiceReviews, ServicePricing, ServiceFAQ, ServiceJumpNav } from '../components/ServiceProof'
import SquadBuilder from '../components/SquadBuilder'

const toRgb = (hex) => (hex === '#e73103' ? '231,49,3' : '245,142,30')

export default function ServiceCategoryPage({ slug }) {
  const category = getCategory(slug)
  if (!category) return null

  const related = services.find((s) => s.slug === category.related)
  const others = serviceMenu.filter((c) => c.slug !== slug).slice(0, 3)
  const rgb = toRgb(category.accentColor)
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
          <nav className="flex items-center gap-1.5 text-xs text-white/30 mb-6 font-medium">
            <Link href="/" className="hover:text-white/60 transition-colors">Home</Link>
            <span className="text-white/20">/</span>
            <Link href="/services" className="hover:text-white/60 transition-colors">Services</Link>
            <span className="text-white/20">/</span>
            <span className="text-white/60">{category.title}</span>
          </nav>

          <div className="grid lg:grid-cols-[1.15fr_1fr] gap-12 items-center">
            <div>
              <div
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-6 border"
                style={{ color: category.accentColor, background: `rgba(${rgb},0.08)`, borderColor: `rgba(${rgb},0.2)` }}
              >
                <Icon className="w-3.5 h-3.5" />
                {category.title}
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-5">{category.tagline}</h1>
              <p className="section-copy text-lg mb-8">{category.intro}</p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://calendly.com/squadtechsolution/inquiry"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary px-6 py-3 text-sm"
                >
                  Get Started Free <FiArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={slug === 'dedicated-team' ? '#build-your-squad' : '#pricing'}
                  className="btn-secondary px-6 py-3 text-sm"
                >
                  {slug === 'dedicated-team' ? 'Build Your Squad' : 'See Pricing'}
                </a>
              </div>
            </div>

            {/* Jump list */}
            <div className="card p-6" style={{ borderColor: `rgba(${rgb},0.2)` }}>
              <p className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-4">What&apos;s Included</p>
              <ul className={category.items.length > 8 ? 'grid sm:grid-cols-2 gap-1' : 'space-y-1'}>
                {category.items.map((item, i) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="group flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-white/70 hover:text-white hover:bg-white/[0.04] transition-all duration-200"
                    >
                      <span className="text-xs font-bold w-6 tabular-nums" style={{ color: `rgba(${rgb},0.7)` }}>
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="flex-1">{item.label}</span>
                      <FiArrowDown
                        className="w-3.5 h-3.5 opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200"
                        style={{ color: category.accentColor }}
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <ServiceJumpNav
        items={[
          { label: 'Services', href: '#services' },
          { label: 'Portfolio', href: '#portfolio' },
          { label: 'Reviews', href: '#reviews' },
          { label: slug === 'dedicated-team' ? 'Build Your Squad' : 'Pricing', href: slug === 'dedicated-team' ? '#build-your-squad' : '#pricing' },
          { label: 'FAQs', href: '#faqs' },
        ]}
      />

      {/* Sub-services */}
      <section id="services" className="py-20 scroll-mt-28">
        <div className="w-full max-w-[78rem] mx-auto px-4">
          <div className="max-w-2xl mb-12">
            <p className="eyebrow mb-4">Our {category.title} Services</p>
            <h2 className="section-title">
              Everything You Need, <span className="brand-text">Under One Roof</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            {category.items.map((item, i) => (
              <SubServiceCard key={item.id} item={item} index={i} category={category} />
            ))}
          </div>
        </div>
      </section>

      {/* Dedicated Team: build-your-squad cart (replaces the plain price list) */}
      {slug === 'dedicated-team' && <SquadBuilder />}

      {/* Portfolio → reviews → pricing: proof first, then price */}
      <ServicePortfolio category={category} />
      <ServiceReviews category={category} />

      {/* Monthly / yearly plans (Marketing) or the service's packages */}
      {slug === 'marketing' ? (
        <div id="pricing" className="scroll-mt-24">
          <PricingPlans className="border-t border-white/[0.06]" />
        </div>
      ) : slug !== 'dedicated-team' ? (
        <ServicePricing category={category} />
      ) : null}

      {/* Process */}
      {related?.process?.length > 0 && (
        <section className="py-20" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <div className="w-full max-w-[78rem] mx-auto px-4">
            <div className="max-w-2xl mb-12">
              <p className="eyebrow mb-4">Our Process</p>
              <h2 className="section-title">
                How We <span className="brand-text">Deliver</span>
              </h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
              {related.process.map((step) => (
                <div
                  key={step.step}
                  className="p-5 rounded-2xl border border-white/10"
                  style={{ background: 'rgba(255,255,255,0.03)' }}
                >
                  <div className="text-4xl font-black leading-none mb-4 select-none" style={{ color: `rgba(${rgb},0.25)` }}>
                    {step.step}
                  </div>
                  <h4 className="text-white font-semibold text-sm mb-1.5">{step.title}</h4>
                  <p className="text-white/50 text-sm leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <ServiceFAQ category={category} />

      {/* Other categories */}
      <section className="py-20" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="w-full max-w-[78rem] mx-auto px-4">
          <div className="flex items-end justify-between gap-4 mb-10">
            <div>
              <p className="eyebrow mb-3">Explore More</p>
              <h2 className="section-title">Other <span className="brand-text">Services</span></h2>
            </div>
            <Link href="/services" className="btn-secondary px-5 py-2.5 text-sm shrink-0">
              View All <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {others.map((c) => (
              <OtherCategoryCard key={c.slug} category={c} />
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  )
}

const SubServiceCard = memo(function SubServiceCard({ item, index, category }) {
  const { ref, visible } = useScrollReveal()
  const rgb = toRgb(category.accentColor)

  return (
    <div
      id={item.id}
      ref={ref}
      className={`group card relative overflow-hidden scroll-mt-28 transition-all duration-700 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${(index % 2) * 80}ms` }}
    >
      <div
        className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 group-target:opacity-100 transition-opacity duration-500"
        style={{ background: `linear-gradient(90deg, transparent, ${category.accentColor}, transparent)` }}
      />
      <div className="flex items-start gap-4 mb-4">
        <span
          className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 text-sm font-bold"
          style={{ background: `rgba(${rgb},0.12)`, border: `1px solid rgba(${rgb},0.22)`, color: category.accentColor }}
        >
          {String(index + 1).padStart(2, '0')}
        </span>
        <div>
          <h3 className="text-white font-semibold text-lg mb-1.5">{item.label}</h3>
          <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
        </div>
      </div>
      <ul className="space-y-2 pt-4 border-t border-white/5">
        {item.points.map((point) => (
          <li key={point} className="flex items-center gap-3 text-sm text-white/70">
            <span
              className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: `rgba(${rgb},0.12)` }}
            >
              <FiCheck className="w-3 h-3" style={{ color: category.accentColor }} />
            </span>
            {point}
          </li>
        ))}
      </ul>
      {item.hasPage && (
        <Link
          href={item.href}
          className="inline-flex items-center gap-1.5 mt-5 text-sm font-semibold group/more"
          style={{ color: category.accentColor }}
        >
          Explore {item.label} <FiArrowRight className="w-4 h-4 transition-transform group-hover/more:translate-x-1" />
        </Link>
      )}
    </div>
  )
})

const OtherCategoryCard = memo(function OtherCategoryCard({ category }) {
  const rgb = toRgb(category.accentColor)
  const Icon = category.icon
  return (
    <Link
      href={category.href}
      className="group card block relative overflow-hidden transition-all duration-300 hover:border-white/20"
    >
      <div
        className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `linear-gradient(90deg, transparent, ${category.accentColor}, transparent)` }}
      />
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
        style={{ background: `rgba(${rgb},0.1)`, border: `1px solid rgba(${rgb},0.2)` }}
      >
        <Icon className="w-4 h-4" style={{ color: category.accentColor }} />
      </div>
      <h3 className="text-white font-semibold text-sm mb-1.5">{category.title}</h3>
      <p className="text-white/40 text-xs leading-relaxed mb-4">{category.description}</p>
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold" style={{ color: category.accentColor }}>
        Learn More <FiArrowUpRight className="w-3 h-3" />
      </span>
    </Link>
  )
})
