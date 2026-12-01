'use client'

import { memo, useRef, useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { FiArrowRight, FiArrowUpRight, FiExternalLink, FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import PageHero from '../components/PageHero'
import { testimonials, REVIEW_PROFILES } from '../data/testimonials'
import ReviewAvatar from '../components/ReviewAvatar'
import useScrollReveal from '../hooks/useScrollReveal'
import Footer from '../components/Footer'

const stats = [
  { value: '98%', label: 'Client Satisfaction' },
  { value: '200+', label: 'Projects Delivered' },
  { value: '67+', label: 'Global Clients' },
  { value: '94%', label: 'Client Retention' },
]

// Featured success stories: a real review paired with the work it's about.
const successStories = [
  {
    review: testimonials.find((t) => t.company === 'Furniture Guy'),
    headline: 'A complete website revamp for a UK furniture repair business',
    summary:
      'We redesigned furnitureguy.co.uk from the ground up: a bold, mobile-friendly site with before-and-after showcases, clear service areas and one-tap WhatsApp photo quotes, plus help connecting their social media.',
    image: '/portfolio/' + encodeURIComponent('Furniture Guy website design-6.png'),
    services: ['Website Design', 'Social Media Setup'],
    liveUrl: 'https://www.furnitureguy.co.uk/',
  },
].filter((s) => s.review)

function Stars({ color = '#00B67A', count = 5, size = 15 }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${count} out of 5 stars`}>
      {[...Array(5)].map((_, i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24" fill={i < count ? color : 'rgba(255,255,255,0.15)'} xmlns="http://www.w3.org/2000/svg">
          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
        </svg>
      ))}
    </div>
  )
}

function SourceLogo({ source, size = 28 }) {
  if (source === 'facebook') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" className="flex-shrink-0" aria-hidden="true">
        <rect width="24" height="24" rx="6" fill="#1877F2" />
        <path d="M13.4 19.5v-6.2h2.1l.3-2.4h-2.4V9.4c0-.7.2-1.2 1.2-1.2h1.3V6.1c-.2 0-1-.1-1.9-.1-1.9 0-3.2 1.2-3.2 3.3v1.7H8.7v2.4h2.1v6.2h2.6z" fill="#fff" />
      </svg>
    )
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className="flex-shrink-0" aria-hidden="true">
      <rect width="24" height="24" rx="4" fill="#00B67A" />
      <path d="M12 16.5l-4.5 2.7 1.2-5-4-3.5 5.2-.4L12 5.5l2.1 4.8 5.2.4-4 3.5 1.2 5z" fill="white" />
    </svg>
  )
}

export default function ReviewsPage() {
  const counts = testimonials.reduce((acc, t) => ({ ...acc, [t.source]: (acc[t.source] || 0) + 1 }), {})

  return (
    <div>
      <PageHero
        eyebrow="Reviews"
        title="What Clients Say When"
        titleAccent="The Work Speaks"
        subtitle="Real, unedited reviews from our clients on Trustpilot and Facebook. Every one links back to the original so you can check it yourself."
        breadcrumbs={[{ label: 'Reviews' }]}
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

          <div className="grid md:grid-cols-2 gap-4">
            {Object.entries(REVIEW_PROFILES).map(([key, p]) => (
              <a
                key={key}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-2xl px-6 py-5 border transition-all duration-300 hover:-translate-y-0.5"
                style={{ borderColor: `${p.color}4d`, borderLeft: `3px solid ${p.color}`, background: `${p.color}0a` }}
              >
                <SourceLogo source={key} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <Stars color={p.color} size={14} />
                  </div>
                  <p className="text-sm">
                    <span className="text-white font-semibold">{p.summary || '5-star client reviews'}</span>{' '}
                    <span className="text-white/45">on {p.label}</span>
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold flex-shrink-0 group-hover:gap-2.5 transition-all" style={{ color: p.color }}>
                  Read all <FiArrowRight className="w-4 h-4" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Success stories */}
      {successStories.length > 0 && (
        <section id="success-stories" className="py-20 scroll-mt-24" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <div className="w-full max-w-[78rem] mx-auto px-4">
            <div className="max-w-2xl mb-12">
              <p className="eyebrow mb-4">Success Stories</p>
              <h2 className="section-title">
                The Work Behind <span className="brand-text">the Reviews</span>
              </h2>
            </div>
            <div className="space-y-6">
              {successStories.map((s) => (
                <SuccessStory key={s.headline} story={s} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Review grid */}
      <section id="reviews" className="py-20 scroll-mt-24" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="w-full max-w-[78rem] mx-auto px-4">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <p className="eyebrow mb-4">Client Reviews</p>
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
          <ReviewSlider reviews={testimonials} />
        </div>
      </section>

      {/* CTA */}
      <section className="py-20" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="w-full max-w-[78rem] mx-auto px-4 text-center">
          <p className="eyebrow mb-4">Your Turn</p>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Become the Next{' '}
            <span className="brand-text">Success Story</span>
          </h2>
          <p className="section-copy max-w-md mx-auto mb-8">
            Join the brands who let us prove it first. We design your homepage concept free, and you
            see the work before you pay for it.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link href="/start" className="btn-primary px-8 py-3">
              Claim Free Offer <FiArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/portfolio" className="btn-secondary px-8 py-3">
              See the Work
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  )
}

function SuccessStory({ story }) {
  const { ref, visible } = useScrollReveal()
  const r = story.review
  const profile = REVIEW_PROFILES[r.source]
  return (
    <article
      ref={ref}
      className={`card p-0 overflow-hidden grid lg:grid-cols-2 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      style={{ borderColor: 'rgba(231,49,3,0.25)' }}
    >
      <a href={story.liveUrl} target="_blank" rel="noopener noreferrer" className="group relative block aspect-[4/3] overflow-hidden">
        <Image src={story.image} alt={`${r.company} website`} fill sizes="(max-width: 1024px) 100vw, 620px" className="object-cover transition-transform duration-700 group-hover:scale-105" />
        <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-white bg-black/60 backdrop-blur opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          Visit live site <FiExternalLink className="w-3.5 h-3.5" />
        </span>
      </a>
      <div className="p-8 md:p-10 flex flex-col">
        <div className="flex flex-wrap gap-2 mb-5">
          {story.services.map((s) => (
            <span key={s} className="px-2.5 py-1 rounded-full text-[11px] font-semibold" style={{ background: 'rgba(231,49,3,0.1)', color: '#f58e1e' }}>
              {s}
            </span>
          ))}
        </div>
        <h3 className="text-white text-xl md:text-2xl font-bold leading-snug mb-3">{story.headline}</h3>
        <p className="text-white/50 text-sm leading-relaxed mb-6">{story.summary}</p>

        <figure className="rounded-2xl p-5 mb-6 border border-white/10" style={{ background: 'rgba(255,255,255,0.03)' }}>
          <div className="flex items-center gap-3 mb-3">
            <Stars color={profile.color} count={r.rating} size={14} />
            {r.title && <span className="text-white text-sm font-semibold">{r.title}</span>}
          </div>
          <blockquote className="text-white/75 text-sm leading-relaxed">
            &ldquo;{r.quote}{r.partial ? ' …' : ''}&rdquo;
          </blockquote>
          <figcaption className="flex items-center justify-between gap-3 mt-4 text-xs">
            <span className="flex items-center gap-2.5 text-white/50">
              <ReviewAvatar t={r} size={28} />
              <span><span className="text-white font-semibold">{r.name}</span>, {r.company}</span>
            </span>
            <a href={r.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-semibold hover:underline" style={{ color: profile.color }}>
              <SourceLogo source={r.source} size={14} /> {r.partial ? 'Read full review' : `On ${profile.label}`}
            </a>
          </figcaption>
        </figure>

        <div className="mt-auto flex flex-wrap gap-3">
          <a href={story.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary px-5 py-2.5 text-sm">
            Visit Live Site <FiArrowUpRight className="w-4 h-4" />
          </a>
          <Link href="/portfolio" className="btn-secondary px-5 py-2.5 text-sm">
            More Work
          </Link>
        </div>
      </div>
    </article>
  )
}

// Horizontal review slider: scroll-snap track with arrows, dots, swipe and
// autoplay (pauses on hover/touch/focus and for reduced-motion users).
function ReviewSlider({ reviews }) {
  const trackRef = useRef(null)
  const [active, setActive] = useState(0)
  const [pages, setPages] = useState(1)
  const [paused, setPaused] = useState(false)
  const { ref: revealRef, visible } = useScrollReveal()

  // How many cards fit, and which "page" is currently showing
  const measure = useCallback(() => {
    const el = trackRef.current
    if (!el || !el.children.length) return
    const card = el.children[0]
    const step = card.offsetWidth + parseFloat(getComputedStyle(el).columnGap || 0)
    const perView = Math.max(1, Math.round(el.clientWidth / step))
    const total = Math.max(1, el.children.length - perView + 1)
    setPages(total)
    setActive(Math.min(total - 1, Math.round(el.scrollLeft / step)))
  }, [])

  useEffect(() => {
    measure()
    const el = trackRef.current
    el?.addEventListener('scroll', measure, { passive: true })
    window.addEventListener('resize', measure)
    return () => {
      el?.removeEventListener('scroll', measure)
      window.removeEventListener('resize', measure)
    }
  }, [measure])

  const goTo = useCallback((i) => {
    const el = trackRef.current
    if (!el || !el.children.length) return
    const card = el.children[0]
    const step = card.offsetWidth + parseFloat(getComputedStyle(el).columnGap || 0)
    el.scrollTo({ left: i * step, behavior: 'smooth' })
  }, [])

  const prev = () => goTo(active <= 0 ? pages - 1 : active - 1)
  const next = useCallback(() => goTo(active >= pages - 1 ? 0 : active + 1), [active, pages, goTo])

  useEffect(() => {
    if (paused || pages <= 1) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(next, 5000)
    return () => clearInterval(id)
  }, [paused, pages, next])

  return (
    <div
      ref={revealRef}
      className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Client reviews"
    >
      <div
        ref={trackRef}
        className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') { e.preventDefault(); next() }
          if (e.key === 'ArrowLeft') { e.preventDefault(); prev() }
        }}
        tabIndex={0}
      >
        {reviews.map((t, i) => (
          <div
            key={t.name}
            className={`snap-start flex-shrink-0 w-[86%] sm:w-[calc((100%-1.25rem)/2)] flex ${reviews.length > 4 ? 'lg:w-[calc((100%-2.5rem)/3)]' : ''}`}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${reviews.length}`}
          >
            <ReviewCard t={t} index={i} />
          </div>
        ))}
      </div>

      {/* Controls (hidden when every review already fits on screen) */}
      <div className={`flex items-center justify-between gap-4 mt-8 ${pages <= 1 ? 'hidden' : ''}`}>
        <div className="flex items-center gap-2" role="tablist" aria-label="Choose review">
          {Array.from({ length: pages }).map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Go to review ${i + 1}`}
              aria-selected={i === active}
              role="tab"
              className={`h-1.5 rounded-full transition-all duration-300 ${i === active ? 'w-8' : 'w-1.5 bg-white/20 hover:bg-white/40'}`}
              style={i === active ? { background: 'linear-gradient(90deg, #e73103, #f58e1e)' } : undefined}
            />
          ))}
          <span className="ml-3 text-xs text-white/35 tabular-nums">
            {active + 1} / {pages}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous review"
            className="w-11 h-11 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:border-[#f58e1e]/60 hover:-translate-x-0.5 transition-all"
            style={{ background: 'rgba(255,255,255,0.04)' }}
          >
            <FiChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next review"
            className="w-11 h-11 rounded-full flex items-center justify-center text-white hover:translate-x-0.5 transition-all"
            style={{ background: 'linear-gradient(135deg, #e73103, #f58e1e)' }}
          >
            <FiChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  )
}

const ReviewCard = memo(function ReviewCard({ t }) {
  const profile = REVIEW_PROFILES[t.source]
  const subtitle = t.company !== t.name ? t.company : t.service
  return (
    <article className="group card p-0 w-full flex flex-col overflow-hidden transition-all duration-300 hover:border-white/20">
      {/* Profile header */}
      <header className="relative px-6 pt-6 pb-5" style={{ background: `linear-gradient(180deg, ${profile.color}14, transparent)` }}>
        <div className="flex items-center gap-4">
          <span className="inline-flex rounded-full p-[3px] flex-shrink-0 transition-transform duration-300 group-hover:scale-105" style={{ background: 'linear-gradient(135deg, #e73103, #f58e1e)' }}>
            <span className="block rounded-full p-[2px] bg-[#0b0b0b]">
              <ReviewAvatar t={t} size={64} />
            </span>
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-white text-base font-bold truncate">{t.name}</p>
            <p className="text-white/50 text-xs truncate mb-1.5">{subtitle}</p>
            <a
              href={t.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[11px] font-semibold hover:underline"
              style={{ color: profile.color }}
            >
              <SourceLogo source={t.source} size={14} /> Verified {profile.label} review
            </a>
          </div>
        </div>
      </header>

      {/* Review */}
      <div className="px-6 pb-6 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-3 mb-3">
          <Stars color={profile.color} count={t.rating} />
          <span className="text-white/30 text-xs">{t.date}</span>
        </div>
        {t.title && <p className="text-white font-semibold text-sm mb-2">{t.title}</p>}
        <p className="text-white/65 text-sm leading-relaxed flex-1">
          &ldquo;{t.quote}{t.partial ? ' …' : ''}&rdquo;
          {t.partial && (
            <a href={t.url} target="_blank" rel="noopener noreferrer" className="block mt-2 text-xs font-semibold hover:underline" style={{ color: profile.color }}>
              Read the full review →
            </a>
          )}
        </p>
        <div className="mt-5 pt-4" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold" style={{ background: 'rgba(231,49,3,0.1)', color: '#f58e1e' }}>
            {t.service}
          </span>
        </div>
      </div>
    </article>
  )
})
