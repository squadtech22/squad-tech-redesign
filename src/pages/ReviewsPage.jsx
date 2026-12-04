'use client'

import Link from 'next/link'
import { FiArrowRight, FiAward } from 'react-icons/fi'
import PageHero from '../components/PageHero'
import { testimonials, REVIEW_PROFILES } from '../data/testimonials'
import { ReviewCard, SourceLogo } from '../components/ReviewBits'
import useScrollReveal from '../hooks/useScrollReveal'
import Footer from '../components/Footer'
import ReviewWall from '../components/ReviewWall'

const stats = [
  { value: '98%', label: 'Client Satisfaction' },
  { value: '200+', label: 'Projects Delivered' },
  { value: '67+', label: 'Global Clients' },
  { value: '94%', label: 'Client Retention' },
]

export default function ReviewsPage() {
  const counts = testimonials.reduce((acc, t) => ({ ...acc, [t.source]: (acc[t.source] || 0) + 1 }), {})

  return (
    <div>
      <PageHero
        eyebrow="Client Reviews"
        title="What Clients Say When"
        titleAccent="The Work Speaks"
        subtitle="Real, unedited reviews from our clients on Trustpilot and Facebook. Every one links back to the original so you can check it yourself."
        breadcrumbs={[{ label: 'Client Reviews' }]}
      />

      {/* Stats + review profiles */}
      <section className="pb-14">
        <div className="w-full max-w-[78rem] mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {stats.map((s) => (
              <div key={s.label} className="card text-center py-6">
                <p className="text-2xl md:text-3xl font-bold brand-text mb-1">{s.value}</p>
                <p className="text-white/40 text-xs uppercase tracking-wider">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Scrolling review wall — click any review to read it in full */}
      <ReviewWall
        eyebrow="Client feedback"
        title={<>Every Review, <span className="brand-text">Word for Word</span></>}
        showAllLink={false}
      />

      {/* All reviews */}
      <section id="reviews" className="py-20 scroll-mt-24">
        <div className="w-full max-w-[78rem] mx-auto px-4">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <p className="eyebrow mb-4">All Reviews</p>
              <h2 className="section-title">
                In Their <span className="brand-text">Own Words</span>
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {Object.entries(counts).map(([key, n]) => (
                <span key={key} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold border border-white/10 text-white/60" style={{ background: 'rgba(255,255,255,0.03)' }}>
                  <SourceLogo source={key} size={14} /> {n} on {REVIEW_PROFILES[key].label}
                </span>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {testimonials.map((t, i) => (
              <RevealCard key={t.name} index={i}>
                <ReviewCard t={t} />
              </RevealCard>
            ))}
          </div>

          {/* Link to success stories */}
          <Link
            href="/success-stories"
            className="group mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-4 rounded-2xl px-6 py-5 border border-white/10 hover:border-[#f58e1e]/40 transition-all"
            style={{ background: 'rgba(255,255,255,0.03)' }}
          >
            <span className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(231,49,3,0.12)', border: '1px solid rgba(231,49,3,0.25)' }}>
              <FiAward className="w-5 h-5 text-[#f58e1e]" />
            </span>
            <p className="flex-1 text-sm">
              <span className="text-white font-semibold">See the work behind the reviews.</span>{' '}
              <span className="text-white/45">Real projects, real clients and the results we delivered.</span>
            </p>
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#f58e1e] group-hover:gap-2.5 transition-all">
              Success Stories <FiArrowRight className="w-4 h-4" />
            </span>
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="w-full max-w-[78rem] mx-auto px-4 text-center">
          <p className="eyebrow mb-4">Your Turn</p>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Become the Next <span className="brand-text">Success Story</span>
          </h2>
          <p className="section-copy max-w-md mx-auto mb-8">
            Join the brands who let us prove it first. We design your homepage concept free, and you see the work before you pay for it.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link href="/start" className="btn-primary px-8 py-3">
              Claim Free Offer <FiArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/success-stories" className="btn-secondary px-8 py-3">
              Success Stories
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  )
}

function RevealCard({ children, index }) {
  const { ref, visible } = useScrollReveal()
  return (
    <div
      ref={ref}
      className={`h-full transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      style={{ transitionDelay: `${(index % 3) * 80}ms` }}
    >
      {children}
    </div>
  )
}
