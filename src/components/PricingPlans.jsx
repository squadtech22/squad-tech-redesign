'use client'

import { useState } from 'react'
import Link from 'next/link'
import { FiCheckCircle, FiArrowRight } from 'react-icons/fi'
import { pricingPlans, YEARLY_DISCOUNT, yearlyPerMonth } from '../data/pricingPlans'
import useScrollReveal from '../hooks/useScrollReveal'

const MARKETING_SERVICE = 'DIGITAL MARKETING (SEO, SMO, PPC)'

export default function PricingPlans({ eyebrow = 'Pricing', className = '' }) {
  const [yearly, setYearly] = useState(false)
  const { ref, visible } = useScrollReveal()
  const pct = Math.round(YEARLY_DISCOUNT * 100)

  return (
    <section className={`py-20 relative overflow-hidden ${className}`}>
      {/* Soft arch pattern backdrop */}
      <div
        className="absolute inset-x-0 top-0 h-[420px] pointer-events-none opacity-[0.35]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 100%, transparent 58%, rgba(255,255,255,0.035) 59%, rgba(255,255,255,0.035) 100%)',
          backgroundSize: '130px 160px',
          maskImage: 'linear-gradient(to bottom, black, transparent)',
          WebkitMaskImage: 'linear-gradient(to bottom, black, transparent)',
        }}
      />
      <div className="w-full max-w-[78rem] mx-auto px-4 relative z-10">
        {/* Header */}
        <div
          ref={ref}
          className={`text-center max-w-2xl mx-auto mb-12 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <p className="eyebrow mb-4">{eyebrow}</p>
          <h2 className="section-title mb-8">
            Simple Plans, <span className="brand-text">Monthly or Yearly</span>
          </h2>

          {/* Billing toggle */}
          <div
            role="radiogroup"
            aria-label="Billing period"
            className="relative inline-grid grid-cols-2 p-1 rounded-full border border-white/15"
            style={{ background: 'rgba(255,255,255,0.04)' }}
          >
            <span
              aria-hidden="true"
              className="absolute top-1 bottom-1 left-1 w-[calc(50%-0.25rem)] rounded-full transition-transform duration-300 ease-out"
              style={{
                background: 'linear-gradient(135deg, #e73103, #f58e1e)',
                transform: yearly ? 'translateX(100%)' : 'translateX(0)',
                boxShadow: '0 4px 18px rgba(231,49,3,0.35)',
              }}
            />
            {['Monthly', 'Yearly'].map((label) => {
              const isOn = (label === 'Yearly') === yearly
              return (
                <button
                  key={label}
                  type="button"
                  role="radio"
                  aria-checked={isOn}
                  onClick={() => setYearly(label === 'Yearly')}
                  className={`relative z-10 px-6 py-2 text-xs font-bold uppercase tracking-wider transition-colors duration-300 ${isOn ? 'text-white' : 'text-white/50 hover:text-white'}`}
                >
                  {label}
                </button>
              )
            })}
          </div>
          <p className="mt-3 text-sm text-white/60">
            Save <span className="text-[#f58e1e] font-semibold">{pct}%</span> on yearly subscription
          </p>
        </div>

        {/* Plans */}
        <div className="grid md:grid-cols-3 gap-5 items-stretch">
          {pricingPlans.map((plan, i) => (
            <PlanCard key={plan.name} plan={plan} yearly={yearly} index={i} />
          ))}
        </div>

        <p className="text-center text-white/30 text-xs mt-8">
          Prices in USD. Monthly plans run month-to-month, cancel anytime. Yearly plans are billed once a year.
        </p>
      </div>
    </section>
  )
}

function PlanCard({ plan, yearly, index }) {
  const { ref, visible } = useScrollReveal()
  const featured = Boolean(plan.badge)
  const perMonth = yearly ? yearlyPerMonth(plan) : plan.monthly
  const billing = yearly ? 'yearly' : 'monthly'
  const href = `/start?service=${encodeURIComponent(MARKETING_SERVICE)}&plan=${encodeURIComponent(`${plan.name} (${billing})`)}`

  return (
    <div
      ref={ref}
      className={`group relative flex flex-col rounded-3xl p-7 border transition-all duration-700 hover:-translate-y-1.5 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{
        transitionDelay: `${index * 90}ms`,
        background: featured
          ? 'linear-gradient(180deg, rgba(231,49,3,0.12), rgba(255,255,255,0.04) 45%)'
          : 'rgba(255,255,255,0.045)',
        borderColor: featured ? 'rgba(245,142,30,0.45)' : 'rgba(255,255,255,0.08)',
        boxShadow: featured ? '0 0 40px rgba(231,49,3,0.18)' : undefined,
      }}
    >
      {plan.badge && (
        <span
          className="absolute -top-3 right-6 px-3 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider text-white"
          style={{ background: 'linear-gradient(135deg, #e73103, #f58e1e)', boxShadow: '0 6px 18px rgba(231,49,3,0.4)' }}
        >
          {plan.badge}
        </span>
      )}

      <span className="self-start px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-white border border-white/15" style={{ background: 'rgba(255,255,255,0.06)' }}>
        {plan.name}
      </span>

      {/* Price */}
      <div className="mt-6 mb-1 flex items-start gap-1">
        <span className="text-white text-lg font-bold mt-2">$</span>
        <span key={perMonth} className="mega-item-in text-6xl font-black leading-none brand-text tabular-nums">
          {perMonth}
        </span>
        <span className="text-white/70 text-sm self-end mb-1.5 ml-1">/month</span>
      </div>
      <p className="text-xs text-white/40 h-4 mb-4">
        {yearly ? (
          <>
            Billed <span className="text-white/70 font-semibold">${(perMonth * 12).toLocaleString()}</span> yearly
            <span className="line-through text-white/25 ml-2">${(plan.monthly * 12).toLocaleString()}</span>
          </>
        ) : (
          plan.blurb
        )}
      </p>

      {/* Features */}
      <ul className="space-y-3.5 mb-8 flex-1 pt-5 border-t border-white/[0.06]">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-3 text-sm text-white/80">
            <FiCheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-[#f58e1e]" />
            {f}
          </li>
        ))}
      </ul>

      <Link
        href={href}
        className="group/btn relative flex items-center justify-center gap-2 w-full py-3.5 rounded-full text-sm font-bold uppercase tracking-wider text-white overflow-hidden transition-all duration-300 hover:shadow-[0_8px_28px_rgba(231,49,3,0.45)]"
        style={{ background: featured ? 'linear-gradient(135deg, #e73103, #f58e1e)' : 'linear-gradient(135deg, rgba(231,49,3,0.85), rgba(245,142,30,0.85))' }}
      >
        Get Started
        <FiArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
      </Link>
    </div>
  )
}
