'use client'

import Link from 'next/link'
import { FiHeart, FiShoppingBag, FiCloud, FiTruck, FiBookOpen, FiHome, FiHexagon, FiCoffee, FiPenTool, FiArrowUpRight } from 'react-icons/fi'
import useScrollReveal from '../hooks/useScrollReveal'

// Industries we've worked in, each with real clients from our portfolio and
// reviews. `href` points to the industry page when one exists (/for/<slug>).
const industriesHelped = [
  { name: 'Healthcare & Medical', icon: FiHeart, clients: ['Squad Medical Supply', 'SG Medical Supply', 'Unity Health Source', 'InflammaScan'], href: '/for/healthcare' },
  { name: 'E-Commerce', icon: FiShoppingBag, clients: ['AAA DME', 'Altivox Health', 'Metha Pani'], href: '/for/ecommerce' },
  { name: 'SaaS & Technology', icon: FiCloud, clients: ['SaaS Diplomacy', 'Nexa', 'Smart Billing'], href: '/for/saas' },
  { name: 'Automotive', icon: FiTruck, clients: ['JJ AutoSales', 'Atlas Automotive', 'Auto Trader', 'Shinkyowa'], href: '/portfolio' },
  { name: 'Education & EdTech', icon: FiBookOpen, clients: ['MiniBro', 'LinkQuran', 'Nexa'], href: '/portfolio' },
  { name: 'Home Services', icon: FiHome, clients: ['Furniture Guy'], href: '/portfolio/furniture-guy-website-design' },
  { name: 'Web3 & Blockchain', icon: FiHexagon, clients: ['Dexsora'], href: '/portfolio/dexsora-digital-presence' },
  { name: 'Food & Beverage', icon: FiCoffee, clients: ['Metha Pani', 'Wok Master'], href: '/portfolio/metha-pani-water-ordering-platform' },
  { name: 'Marketing & Creative', icon: FiPenTool, clients: ['Medora Marketing', 'Digital Creative Agency'], href: '/portfolio' },
]

export default function IndustriesHelped() {
  const { ref, visible } = useScrollReveal()
  return (
    <section className="py-24" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div className="w-full max-w-[78rem] mx-auto px-4">
        <div
          ref={ref}
          className={`flex flex-wrap items-end justify-between gap-6 mb-12 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="max-w-2xl">
            <p className="eyebrow mb-4">Industries We Helped</p>
            <h2 className="section-title">
              Real Results Across <span className="brand-text">{industriesHelped.length} Industries</span>
            </h2>
          </div>
          <p className="text-white/50 text-sm max-w-sm">
            From medical suppliers to AI language apps, we&apos;ve built brands, websites and growth engines for businesses in every stage.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {industriesHelped.map((ind, i) => (
            <IndustryCard key={ind.name} industry={ind} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function IndustryCard({ industry, index }) {
  const { ref, visible } = useScrollReveal()
  const Icon = industry.icon
  const accent = index % 2 === 0 ? '#e73103' : '#f58e1e'
  const rgb = index % 2 === 0 ? '231,49,3' : '245,142,30'
  return (
    <Link
      ref={ref}
      href={industry.href}
      className={`group card relative overflow-hidden flex flex-col transition-all duration-700 hover:border-white/20 hover:-translate-y-1 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${(index % 3) * 70}ms` }}
    >
      <div
        className="absolute -top-16 -right-16 w-40 h-40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: `radial-gradient(circle, rgba(${rgb},0.18), transparent 70%)` }}
      />
      <div className="flex items-start justify-between gap-3 mb-5">
        <span
          className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
          style={{ background: `rgba(${rgb},0.12)`, border: `1px solid rgba(${rgb},0.25)` }}
        >
          <Icon className="w-5 h-5" style={{ color: accent }} />
        </span>
        <FiArrowUpRight
          className="w-5 h-5 text-white/25 transition-all duration-300 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </div>
      <h3 className="text-white font-semibold text-lg mb-3">{industry.name}</h3>
      <div className="flex flex-wrap gap-1.5 mt-auto">
        {industry.clients.map((c) => (
          <span key={c} className="px-2.5 py-1 rounded-full text-[11px] font-medium border border-white/10 text-white/55" style={{ background: 'rgba(255,255,255,0.03)' }}>
            {c}
          </span>
        ))}
      </div>
    </Link>
  )
}
