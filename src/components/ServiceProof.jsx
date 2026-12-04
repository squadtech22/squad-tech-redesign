'use client'

// Proof blocks shared by every service page (and client pages):
//   <ProjectProofCard>  — portfolio card: visuals, numbers, before/after, review, price + CTA
//   <ServicePortfolio>  — grid of the most relevant work for a service
//   <ServiceReviews>    — reviews from clients who bought the service
//   <ServicePricing>    — packages from the service's pricing landing page
//   <ServiceFAQ>        — service FAQs (accordion)
import { memo, useState } from 'react'
import Link from 'next/link'
import { FiArrowRight, FiCheck, FiChevronDown, FiBarChart2, FiImage, FiRepeat, FiFileText } from 'react-icons/fi'
import { caseStudies } from '../data/caseStudies'
import {
  projectsForCategory,
  reviewsForCategory,
  pricingForCategory,
  faqsForCategory,
  projectHighlights,
  projectHasBeforeAfter,
  reviewForProject,
  offerForProject,
  clientForProject,
} from '../data/proof'
import { ReviewCard } from './ReviewBits'
import { Stars } from './ReviewIcons'
import ReviewAvatar from './ReviewAvatar'

const divider = { borderTop: '1px solid rgba(255,255,255,0.06)' }

function SectionHead({ eyebrow, title, accent, copy, action }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
      <div className="max-w-2xl">
        <p className="eyebrow mb-4">{eyebrow}</p>
        <h2 className="section-title">
          {title} <span className="brand-text">{accent}</span>
        </h2>
        {copy && <p className="section-copy mt-4">{copy}</p>}
      </div>
      {action}
    </div>
  )
}

export const ProjectProofCard = memo(function ProjectProofCard({ project, showClient = true }) {
  const cs = caseStudies[project.slug]
  const highlights = projectHighlights(project, 2)
  const beforeAfter = projectHasBeforeAfter(project)
  const review = reviewForProject(project)
  const offer = offerForProject(project)
  const client = showClient ? clientForProject(project) : null
  const galleryCount = cs?.portfolioImages?.length || 0

  return (
    <article className="group card p-0 overflow-hidden flex flex-col h-full hover:-translate-y-1 hover:border-white/20 transition-all duration-300">
      <Link href={`/portfolio/${project.slug}`} className="relative block aspect-[16/10] overflow-hidden bg-white/[0.03]">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {cs && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-black/65 text-white backdrop-blur">
              <FiFileText className="w-3 h-3" /> Case study
            </span>
          )}
          {cs?.metrics?.length > 0 && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-black/65 text-white backdrop-blur">
              <FiBarChart2 className="w-3 h-3" /> Results
            </span>
          )}
          {beforeAfter && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-[#e73103]/90 text-white">
              <FiRepeat className="w-3 h-3" /> Before / after
            </span>
          )}
          {galleryCount > 1 && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-black/65 text-white backdrop-blur">
              <FiImage className="w-3 h-3" /> {galleryCount} visuals
            </span>
          )}
        </div>
      </Link>

      <div className="p-5 flex flex-col flex-1">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-[#f58e1e] mb-1.5">{project.category}</p>
        <Link href={`/portfolio/${project.slug}`} className="text-white font-semibold text-base leading-snug hover:underline">
          {project.title}
        </Link>
        {client && !client.pending && (
          <Link href={`/clients/${client.slug}`} className="text-white/45 text-xs mt-1 hover:text-white transition-colors">
            Client: {client.name} →
          </Link>
        )}

        {highlights.length > 0 && (
          <div className="grid grid-cols-2 gap-2 mt-4">
            {highlights.map((h) => (
              <div key={h.label} className="rounded-xl px-3 py-2.5 border border-white/[0.06]" style={{ background: 'rgba(255,255,255,0.03)' }}>
                {h.value && <p className="text-lg font-bold brand-text leading-none mb-1">{h.value}</p>}
                <p className="text-white/55 text-[11px] leading-snug">{h.label}</p>
              </div>
            ))}
          </div>
        )}

        {review && (
          <figure className="mt-4 rounded-xl p-3 border border-white/[0.06]" style={{ background: 'rgba(255,255,255,0.02)' }}>
            <div className="flex items-center gap-2 mb-1.5">
              <ReviewAvatar t={review} size={22} />
              <span className="text-white/70 text-xs font-semibold truncate">{review.name}</span>
              <span className="ml-auto"><Stars count={review.rating} size={11} /></span>
            </div>
            <blockquote className="text-white/55 text-xs leading-relaxed line-clamp-2">&ldquo;{review.quote}&rdquo;</blockquote>
          </figure>
        )}

        <div className="mt-auto pt-5 flex items-center justify-between gap-3">
          <div className="leading-tight">
            {offer?.priceFrom ? (
              <>
                <p className="text-white/40 text-[10px] uppercase tracking-wider">Similar from</p>
                <p className="text-white font-bold text-sm">
                  {offer.priceFrom}
                  <span className="text-white/40 font-normal">{offer.period}</span>
                </p>
              </>
            ) : (
              <Link href={`/portfolio/${project.slug}`} className="text-white/60 text-xs font-semibold hover:text-white">
                View project
              </Link>
            )}
          </div>
          <div className="flex items-center gap-2">
            <Link href={`/portfolio/${project.slug}`} className="text-xs font-semibold text-white/60 hover:text-white transition-colors">
              {cs ? 'Case study' : 'View'}
            </Link>
            {offer && (
              <Link href={offer.quoteHref} className="btn-primary px-3.5 py-2 text-xs">
                Get a quote <FiArrowRight className="w-3 h-3" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </article>
  )
})

export function ServicePortfolio({ category, keywords, limit = 6, title = 'Work We’ve', accent = 'Shipped' }) {
  const items = projectsForCategory(category.slug, { limit, keywords })
  if (!items.length) return null
  return (
    <section id="portfolio" className="py-20 scroll-mt-24" style={divider}>
      <div className="w-full max-w-[78rem] mx-auto px-4">
        <SectionHead
          eyebrow={`${category.title} Portfolio`}
          title={title}
          accent={accent}
          copy="Case studies, visuals and the numbers behind them. Like what you see? Get a quote for something similar."
          action={
            <Link href="/portfolio" className="btn-secondary px-5 py-2.5 text-sm shrink-0">
              Full Portfolio <FiArrowRight className="w-4 h-4" />
            </Link>
          }
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((p) => (
            <ProjectProofCard key={p.slug} project={p} />
          ))}
        </div>
      </div>
    </section>
  )
}

export function ServiceReviews({ category, limit = 3 }) {
  const items = reviewsForCategory(category.slug, limit)
  if (!items.length) return null
  return (
    <section id="reviews" className="section-light py-20 scroll-mt-24">
      <div className="w-full max-w-[78rem] mx-auto px-4">
        <SectionHead
          eyebrow="Client Reviews"
          title="What Clients"
          accent="Say"
          copy="Unedited reviews from Trustpilot and Facebook. Each one links to the original."
          action={
            <Link href="/reviews" className="btn-secondary px-5 py-2.5 text-sm shrink-0">
              All Reviews <FiArrowRight className="w-4 h-4" />
            </Link>
          }
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((t) => (
            <ReviewCard key={t.name} t={t} />
          ))}
        </div>
      </div>
    </section>
  )
}

function PackageCard({ pkg, cta, quoteHref }) {
  return (
    <div
      className={`card relative flex flex-col h-full p-6 ${pkg.highlighted ? 'ring-1 ring-[#f58e1e]/60' : ''}`}
      style={pkg.highlighted ? { background: 'linear-gradient(180deg, rgba(231,49,3,0.12), rgba(255,255,255,0.03))' } : undefined}
    >
      {pkg.highlighted && pkg.badge && (
        <span className="absolute -top-3 left-6 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-white" style={{ background: 'linear-gradient(135deg, #e73103, #f58e1e)' }}>
          {pkg.badge}
        </span>
      )}
      <p className="text-white font-semibold mb-1">{pkg.name}</p>
      <p className="mb-2">
        <span className="text-3xl font-bold text-white">{pkg.price}</span>
        <span className="text-white/45 text-sm"> {pkg.period}</span>
      </p>
      {pkg.description && <p className="text-white/50 text-sm leading-relaxed mb-4">{pkg.description}</p>}
      <ul className="space-y-2 mb-6">
        {(pkg.features || []).map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-sm text-white/70">
            <FiCheck className="w-4 h-4 mt-0.5 flex-shrink-0 text-[#f58e1e]" /> {f}
          </li>
        ))}
      </ul>
      {pkg.finalPrice && <p className="text-white/35 text-xs mb-3">{pkg.finalPrice}</p>}
      <Link href={quoteHref} className={`${pkg.highlighted ? 'btn-primary' : 'btn-secondary'} mt-auto px-5 py-2.5 text-sm`}>
        {cta} <FiArrowRight className="w-4 h-4" />
      </Link>
    </div>
  )
}

export function ServicePricing({ category }) {
  const { groups, landingHref, note } = pricingForCategory(category)
  const quoteHref = `/start?service=${encodeURIComponent(category.title)}`

  return (
    <section id="pricing" className="py-20 scroll-mt-24" style={divider}>
      <div className="w-full max-w-[78rem] mx-auto px-4">
        <SectionHead
          eyebrow={`${category.title} Pricing`}
          title="Clear Prices,"
          accent="No Surprises"
          copy={note || 'Every project is scoped and priced before any work starts.'}
          action={
            landingHref && (
              <Link href={landingHref} className="btn-secondary px-5 py-2.5 text-sm shrink-0">
                Package Details <FiArrowRight className="w-4 h-4" />
              </Link>
            )
          }
        />
        {groups.length === 0 ? (
          <div className="card p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <p className="text-white text-xl font-semibold mb-2">Custom quote, scoped to your project</p>
              <p className="text-white/55 text-sm leading-relaxed">
                {category.title} work depends on your data, tools and goals. Tell us what you want to automate and we&apos;ll come back with a fixed price before anything starts.
              </p>
            </div>
            <Link href={quoteHref} className="btn-primary px-6 py-3 text-sm shrink-0">
              Get a Fixed Quote <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="space-y-12">
            {groups.map((g, gi) => (
              <div key={g.title || gi}>
                {g.title && (
                  <div className="mb-6">
                    {g.eyebrow && <p className="text-xs font-semibold uppercase tracking-widest text-[#f58e1e] mb-1">{g.eyebrow}</p>}
                    <h3 className="text-white text-xl font-semibold">{g.title}</h3>
                    {g.intro && <p className="text-white/50 text-sm mt-2 max-w-3xl">{g.intro}</p>}
                  </div>
                )}
                <div className={`grid gap-5 md:grid-cols-2 ${g.packages.length >= 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
                  {g.packages.map((pkg) => (
                    <PackageCard key={pkg.name} pkg={pkg} cta={pkg.price === '$0' ? 'Claim Free Concept' : 'Get Started'} quoteHref={quoteHref} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export function ServiceFAQ({ category, faqs: given }) {
  const faqs = given || faqsForCategory(category)
  const [open, setOpen] = useState(0)
  if (!faqs.length) return null
  return (
    <section id="faqs" className="section-light py-20 scroll-mt-24">
      <div className="w-full max-w-[78rem] mx-auto px-4 grid lg:grid-cols-[1fr_1.6fr] gap-10">
        <div>
          <p className="eyebrow mb-4">FAQs</p>
          <h2 className="section-title">
            {category.title} <span className="brand-text">Questions</span>
          </h2>
          <p className="section-copy mt-4">Can&apos;t find your answer? Ask our assistant (bottom right) or talk to the team.</p>
          <Link href="/contact" className="btn-primary px-6 py-3 text-sm mt-6">
            Contact Us <FiArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <div key={f.q} className="card p-0 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="text-white font-semibold text-sm md:text-base">{f.q}</span>
                  <FiChevronDown className={`w-4 h-4 flex-shrink-0 text-[#e73103] transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                <div className="grid transition-all duration-300" style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}>
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-white/65 text-sm leading-relaxed">{f.a}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// Sticky in-page nav so visitors can jump straight to the proof they want
export function ServiceJumpNav({ items }) {
  return (
    <div className="sticky top-[72px] z-30 border-y border-white/[0.06]" style={{ background: 'color-mix(in srgb, #060606 85%, transparent)', backdropFilter: 'blur(16px)' }}>
      <div className="w-full max-w-[78rem] mx-auto px-4 flex gap-1 overflow-x-auto py-2 text-sm">
        {items.map((it) => (
          <a key={it.href} href={it.href} className="px-3.5 py-1.5 rounded-full whitespace-nowrap text-white/60 hover:text-white hover:bg-white/5 transition-colors">
            {it.label}
          </a>
        ))}
      </div>
    </div>
  )
}
