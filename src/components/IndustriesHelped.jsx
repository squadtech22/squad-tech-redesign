'use client'

import Link from 'next/link'
import { FiHeart, FiShoppingBag, FiCloud, FiTruck, FiHome, FiStar, FiTool, FiArrowUpRight } from 'react-icons/fi'
import useScrollReveal from '../hooks/useScrollReveal'

// Industries shown on /about. `href` goes to the industry page (/for/<slug>)
// where one exists. `clients` are real clients from our portfolio and reviews;
// leave it empty if none are public yet.
const industriesHelped = [
  {
    name: 'E-Commerce',
    icon: FiShoppingBag,
    desc: 'Online stores, paid social and conversion-focused product pages.',
    clients: ['AAA DME', 'Altivox Health', 'Metha Pani'],
    href: '/for/ecommerce',
  },
  {
    name: 'SaaS',
    icon: FiCloud,
    desc: 'Product sites, apps and demand generation for software companies.',
    clients: ['SaaS Diplomacy', 'Nexa', 'Smart Billing'],
    href: '/for/saas',
  },
  {
    name: 'Healthcare',
    icon: FiHeart,
    desc: 'Websites, branding and e-commerce for medical suppliers and health apps.',
    clients: ['Squad Medical Supply', 'SG Medical Supply', 'Unity Health Source', 'InflammaScan'],
    href: '/for/healthcare',
  },
  {
    name: 'Real Estate',
    icon: FiHome,
    desc: 'Listing sites, lead generation and local SEO for agents and property businesses.',
    clients: [],
    href: '/for/real-estate',
  },
  {
    name: 'Entrepreneurs & Founders',
    icon: FiStar,
    desc: 'Personal brands, social media growth and launch-ready products for founders.',
    clients: ['Haider Ali', 'MiniBro', 'LinkQuran'],
    href: '/services/marketing',
  },
  {
    name: 'AutoTrade',
    icon: FiTruck,
    desc: 'Dealer websites, inventory platforms and branding for the auto trade.',
    clients: ['JJ AutoSales', 'Auto Trader', 'Atlas Automotive', 'Shinkyowa'],
    href: '/portfolio',
  },
  {
    name: 'Furniture & Upholstery',
    icon: FiTool,
    desc: 'Websites that turn furniture repair and upholstery enquiries into booked jobs.',
    clients: ['Furniture Guy'],
    href: '/portfolio/furniture-guy-website-design',
  },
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
              Trusted Across <span className="brand-text">{industriesHelped.length} Industries</span>
            </h2>
          </div>
          <p className="text-white/50 text-sm max-w-sm">
            From medical suppliers to AI language apps, we&apos;ve built brands, websites and growth engines for businesses in every stage.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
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
      <h3 className="text-white font-semibold text-lg mb-2">{industry.name}</h3>
      <p className="text-white/50 text-sm leading-relaxed mb-4">{industry.desc}</p>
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
