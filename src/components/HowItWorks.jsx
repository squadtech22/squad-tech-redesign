'use client'

// Home: the four steps from first click to launch, ending in one clear action.
import Link from 'next/link'
import { FiArrowRight, FiMessageSquare, FiEye, FiCheckCircle, FiTrendingUp } from 'react-icons/fi'

const steps = [
  { icon: FiMessageSquare, title: 'Tell us what you need', desc: 'Pick a service or describe your goal. A discovery call is usually available within 48 hours.' },
  { icon: FiEye, title: 'See it before you pay', desc: 'We design your homepage concept free, or send a fixed quote, so you judge real work first.' },
  { icon: FiCheckCircle, title: 'Approve & kick off', desc: 'Happy with it? Approve the scope and price. No long-term lock-ins.' },
  { icon: FiTrendingUp, title: 'Launch & grow', desc: 'We ship, report on real numbers, and stay on to support and scale.' },
]

export default function HowItWorks() {
  return (
    <section className="py-24" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div className="w-full max-w-[78rem] mx-auto px-4">
        <div className="max-w-2xl mb-12">
          <p className="eyebrow mb-4">How It Works</p>
          <h2 className="section-title">
            From First Click to <span className="brand-text">Launch</span>
          </h2>
        </div>
        <ol className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((s, i) => {
            const Icon = s.icon
            return (
              <li key={s.title} className="card relative">
                <span className="absolute top-5 right-5 text-4xl font-black text-white/[0.06] select-none">{String(i + 1).padStart(2, '0')}</span>
                <span className="w-11 h-11 rounded-xl flex items-center justify-center mb-4" style={{ background: 'rgba(231,49,3,0.12)', border: '1px solid rgba(231,49,3,0.25)' }}>
                  <Icon className="w-5 h-5 text-[#f58e1e]" />
                </span>
                <h3 className="text-white font-semibold mb-1.5">{s.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{s.desc}</p>
              </li>
            )
          })}
        </ol>
        <div className="flex flex-wrap gap-3 mt-10">
          <Link href="/start" className="btn-primary px-6 py-3 text-sm">
            Claim Your Free Concept <FiArrowRight className="w-4 h-4" />
          </Link>
          <Link href="/contact" className="btn-secondary px-6 py-3 text-sm">
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  )
}
