'use client'

// Shared pieces for /reviews and /success-stories.
import { memo, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { FiArrowRight, FiArrowUpRight, FiExternalLink } from 'react-icons/fi'
import { REVIEW_PROFILES } from '../data/testimonials'
import ReviewAvatar from './ReviewAvatar'
import { Stars, SourceLogo } from './ReviewIcons'
import { ReviewDialog } from './ReviewWall'
import { clientForReview } from '../data/clients'
import useScrollReveal from '../hooks/useScrollReveal'

export { Stars, SourceLogo }

// Trustpilot / Facebook profile badges
export function ReviewProfiles() {
  return (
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
            <div className="mb-1">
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
  )
}

export const ReviewCard = memo(function ReviewCard({ t }) {
  const [open, setOpen] = useState(false)
  const profile = REVIEW_PROFILES[t.source]
  const client = clientForReview(t.name)
  const subtitle = t.company !== t.name ? t.company : t.service
  return (
    <article className="group card p-0 w-full h-full flex flex-col overflow-hidden transition-all duration-300 hover:border-white/20 hover:-translate-y-1">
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
            <a href={t.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[11px] font-semibold hover:underline" style={{ color: profile.color }}>
              <SourceLogo source={t.source} size={14} /> Verified {profile.label} review
            </a>
          </div>
        </div>
      </header>
      <div className="px-6 pb-6 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-3 mb-3">
          <Stars color={profile.color} count={t.rating} />
          <span className="text-white/30 text-xs">{t.date}</span>
        </div>
        {t.title && <p className="text-white font-semibold text-sm mb-2">{t.title}</p>}
        <p className="text-white/65 text-sm leading-relaxed flex-1">
          &ldquo;{t.quote}{t.partial ? ' …' : ''}&rdquo;
          {(t.partial || t.fullQuote) && (
            <button type="button" onClick={() => setOpen(true)} className="block mt-2 text-xs font-semibold hover:underline" style={{ color: profile.color }}>
              Read the full review →
            </button>
          )}
        </p>
        <div className="mt-5 pt-4 flex items-center justify-between gap-3" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold" style={{ background: 'rgba(231,49,3,0.1)', color: '#f58e1e' }}>
            {t.service}
          </span>
          {client && !client.pending && (
            <Link href={`/clients/${client.slug}`} className="inline-flex items-center gap-1 text-xs font-semibold text-white/60 hover:text-white transition-colors">
              See the work <FiArrowRight className="w-3 h-3" />
            </Link>
          )}
        </div>
      </div>
      {open && <ReviewDialog t={t} onClose={() => setOpen(false)} />}
    </article>
  )
})

// A real review paired with the work it's about
export function SuccessStory({ story }) {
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
          <blockquote className="text-white/75 text-sm leading-relaxed">&ldquo;{r.fullQuote || r.quote}{r.partial && !r.fullQuote ? ' …' : ''}&rdquo;</blockquote>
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
          {story.caseStudy && (
            <Link href={story.caseStudy} className="btn-secondary px-5 py-2.5 text-sm">
              Read Case Study
            </Link>
          )}
        </div>
      </div>
    </article>
  )
}
