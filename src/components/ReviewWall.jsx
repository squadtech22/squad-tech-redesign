'use client'

// Review wall (home + /reviews): summary header, two auto-scrolling rows of
// compact review cards, and an on-site dialog with the full review text.
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { FiArrowRight, FiArrowUpRight, FiX } from 'react-icons/fi'
import { testimonials, REVIEW_PROFILES } from '../data/testimonials'
import { clientForReview } from '../data/clients'
import ReviewAvatar from './ReviewAvatar'
import { Stars, SourceLogo } from './ReviewIcons'

export function ReviewDialog({ t, onClose }) {
  useEffect(() => {
    if (!t) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [t, onClose])

  if (!t) return null
  const profile = REVIEW_PROFILES[t.source]
  const client = clientForReview(t.name)
  const text = t.fullQuote || t.quote

  return (
    <div
      className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Review by ${t.name}`}
    >
      <div
        className="relative w-full max-w-xl max-h-[85vh] overflow-y-auto rounded-3xl bg-white text-[#111] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center bg-black/5 hover:bg-black/10 transition-colors"
          aria-label="Close review"
        >
          <FiX className="w-4 h-4" />
        </button>
        <div className="p-7 md:p-9">
          <div className="flex items-center gap-4 mb-5">
            <ReviewAvatar t={t} size={64} />
            <div className="min-w-0">
              <p className="font-bold text-lg leading-tight">{t.name}</p>
              <p className="text-sm text-black/55">
                {t.company !== t.name ? `${t.company} · ` : ''}
                {t.country}
              </p>
            </div>
          </div>
          <div className="flex items-center justify-between gap-3 mb-4">
            <Stars color={profile.color} count={t.rating} size={18} />
            <span className="text-xs text-black/45">{t.date}</span>
          </div>
          {t.title && <p className="font-semibold text-base mb-2">{t.title}</p>}
          <blockquote className="text-[15px] leading-relaxed text-black/75 whitespace-pre-line">&ldquo;{text}&rdquo;</blockquote>
          <div className="mt-6 pt-5 border-t border-black/10 flex flex-wrap items-center gap-3">
            <a
              href={t.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold border border-black/10 hover:border-black/30 transition-colors"
            >
              <SourceLogo source={t.source} size={16} /> Verify on {profile.label} <FiArrowUpRight className="w-3.5 h-3.5" />
            </a>
            {client && (
              <Link
                href={`/clients/${client.slug}`}
                onClick={onClose}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold text-white"
                style={{ background: 'linear-gradient(135deg, #e73103, #f58e1e)' }}
              >
                See the work for {client.name} <FiArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function WallCard({ t, onOpen }) {
  const profile = REVIEW_PROFILES[t.source]
  return (
    <button
      type="button"
      onClick={() => onOpen(t)}
      className="group text-left w-[320px] md:w-[360px] flex-shrink-0 mx-2.5 rounded-2xl p-5 bg-white border border-black/[0.07] shadow-[0_8px_24px_rgba(120,60,20,0.06)] hover:border-[#e73103]/40 hover:-translate-y-0.5 transition-all duration-300"
    >
      <div className="flex items-center gap-3 mb-3">
        <ReviewAvatar t={t} size={42} />
        <div className="min-w-0 flex-1">
          <p className="font-semibold text-sm text-[#111] truncate">{t.name}</p>
          <p className="flex items-center gap-1.5 text-[11px] font-medium text-black/50">
            <SourceLogo source={t.source} size={12} /> {profile.label} review
          </p>
        </div>
        <span className="text-sm font-bold text-[#111]">{t.rating.toFixed(1)}</span>
      </div>
      <Stars color={profile.color} count={t.rating} size={13} />
      <p className="mt-2.5 text-[13.5px] leading-relaxed text-black/70 line-clamp-4">&ldquo;{t.quote}&rdquo;</p>
      <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#d9480f] group-hover:gap-2 transition-all">
        Read full review <FiArrowRight className="w-3 h-3" />
      </span>
    </button>
  )
}

function Row({ items, reverse, onOpen }) {
  const track = [...items, ...items]
  return (
    <div className="relative overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
      <div
        className="flex w-max hover:[animation-play-state:paused] motion-reduce:animate-none"
        style={{ animation: `marquee ${items.length * 7}s linear infinite${reverse ? ' reverse' : ''}` }}
      >
        {track.map((t, i) => (
          <WallCard key={`${t.name}-${i}`} t={t} onOpen={onOpen} />
        ))}
      </div>
    </div>
  )
}

export default function ReviewWall({ eyebrow = 'Client feedback', title, subtitle, showAllLink = true, className = '' }) {
  const [open, setOpen] = useState(null)
  const half = Math.ceil(testimonials.length / 2)
  const counts = testimonials.reduce((acc, t) => ({ ...acc, [t.source]: (acc[t.source] || 0) + 1 }), {})

  return (
    <section className={`section-light py-20 md:py-24 overflow-hidden ${className}`}>
      <div className="w-full max-w-[78rem] mx-auto px-4 mb-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="eyebrow mb-4">{eyebrow}</p>
            <h2 className="section-title">
              {title || (
                <>
                  Rated <span className="brand-text">5 Stars</span> by the Clients We Build For
                </>
              )}
            </h2>
            <p className="section-copy mt-4">
              {subtitle ||
                `${testimonials.length} five-star reviews from real clients on Trustpilot and Facebook. Click any review to read it in full.`}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {Object.entries(REVIEW_PROFILES).map(([key, p]) => (
              <a
                key={key}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white border border-black/[0.08] hover:border-black/25 transition-colors"
              >
                <SourceLogo source={key} size={22} />
                <span className="leading-tight">
                  <span className="block"><Stars color={p.color} size={12} /></span>
                  <span className="block text-xs font-semibold text-[#111] mt-0.5">
                    {counts[key] || 0} reviews on {p.label}
                  </span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>

      <Row items={testimonials.slice(0, half)} onOpen={setOpen} />
      <Row items={testimonials.slice(half)} reverse onOpen={setOpen} />

      {showAllLink && (
        <div className="w-full max-w-[78rem] mx-auto px-4 mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link href="/reviews" className="btn-primary px-6 py-3 text-sm">
            Read all {testimonials.length} reviews <FiArrowRight className="w-4 h-4" />
          </Link>
          <Link href="/success-stories" className="btn-secondary px-6 py-3 text-sm">
            See the work behind them
          </Link>
        </div>
      )}

      <ReviewDialog t={open} onClose={() => setOpen(null)} />
    </section>
  )
}
