'use client'

// Home: three case studies with numbers, visuals, reviews and a price to start.
import Link from 'next/link'
import { FiArrowRight } from 'react-icons/fi'
import { projects } from '../data/portfolio'
import { ProjectProofCard } from './ServiceProof'

// Hand-picked to cover web, software and branding; edit to feature other work.
const FEATURED = ['furniture-guy-website-design', 'shinkyowa-admin-panel', 'dexsora-brand-identity']

export default function FeaturedWork() {
  const items = FEATURED.map((s) => projects.find((p) => p.slug === s)).filter(Boolean)
  return (
    <section id="portfolio" className="py-24" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div className="w-full max-w-[78rem] mx-auto px-4">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="eyebrow mb-4">Proof</p>
            <h2 className="section-title">
              Work That <span className="brand-text">Speaks for Itself</span>
            </h2>
            <p className="section-copy mt-4">Case studies with the visuals, the numbers and what the client said.</p>
          </div>
          <Link href="/portfolio" className="btn-secondary px-5 py-2.5 text-sm shrink-0">
            View All Work <FiArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((p) => (
            <ProjectProofCard key={p.slug} project={p} />
          ))}
        </div>
      </div>
    </section>
  )
}
