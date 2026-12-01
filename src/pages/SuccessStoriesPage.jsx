'use client'

import Link from 'next/link'
import Image from 'next/image'
import { FiArrowRight, FiArrowUpRight, FiStar } from 'react-icons/fi'
import PageHero from '../components/PageHero'
import { testimonials } from '../data/testimonials'
import { projects } from '../data/portfolio'
import { caseStudies } from '../data/caseStudies'
import { SuccessStory, ReviewProfiles } from '../components/ReviewBits'
import useScrollReveal from '../hooks/useScrollReveal'
import Footer from '../components/Footer'

// Featured: a real client review paired with the work it's about
const featured = [
  {
    review: testimonials.find((t) => t.company === 'Furniture Guy'),
    headline: 'A complete website revamp for a UK furniture repair business',
    summary:
      'We redesigned furnitureguy.co.uk from the ground up: a bold, mobile-friendly site with before-and-after showcases, clear service areas and one-tap WhatsApp photo quotes, plus help connecting their social media.',
    image: '/portfolio/' + encodeURIComponent('Furniture Guy website design-6.png'),
    services: ['Website Design', 'Social Media Setup'],
    liveUrl: 'https://www.furnitureguy.co.uk/',
    caseStudy: '/portfolio/furniture-guy-website-design',
  },
].filter((s) => s.review)

// More stories: recent projects with full case studies
const STORY_SLUGS = [
  'minibro-ai-language-tutor',
  'nexa-career-readiness-platform',
  'inflammascan-food-scanning-app',
  'linkquran-quranic-arabic-learning',
  'metha-pani-water-ordering-platform',
  'dexsora-digital-presence',
]
const moreStories = STORY_SLUGS.map((slug) => {
  const project = projects.find((p) => p.slug === slug)
  const study = caseStudies[slug]
  return project && study ? { project, study } : null
}).filter(Boolean)

export default function SuccessStoriesPage() {
  return (
    <div>
      <PageHero
        eyebrow="Success Stories"
        title="Real Clients,"
        titleAccent="Real Results"
        subtitle="The projects behind our reviews: what our clients needed, what we built, and how it helped their business grow."
        breadcrumbs={[{ label: 'Success Stories' }]}
      />

      {/* Featured */}
      {featured.length > 0 && (
        <section className="pb-20">
          <div className="w-full max-w-[78rem] mx-auto px-4 space-y-6">
            {featured.map((s) => (
              <SuccessStory key={s.headline} story={s} />
            ))}
          </div>
        </section>
      )}

      {/* More stories */}
      <section className="py-20" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="w-full max-w-[78rem] mx-auto px-4">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <p className="eyebrow mb-4">More Stories</p>
              <h2 className="section-title">
                Products We&apos;ve <span className="brand-text">Helped Launch</span>
              </h2>
            </div>
            <Link href="/portfolio" className="btn-secondary px-5 py-2.5 text-sm shrink-0">
              Full Portfolio <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {moreStories.map((s, i) => (
              <StoryCard key={s.project.slug} story={s} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Reviews link */}
      <section className="py-20" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="w-full max-w-[78rem] mx-auto px-4">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <p className="eyebrow mb-3">Client Reviews</p>
              <h2 className="section-title">
                Don&apos;t Just Take <span className="brand-text">Our Word for It</span>
              </h2>
            </div>
            <Link href="/reviews" className="btn-primary px-6 py-3 text-sm shrink-0">
              <FiStar className="w-4 h-4" /> Read All Reviews
            </Link>
          </div>
          <ReviewProfiles />
        </div>
      </section>

      <Footer />
    </div>
  )
}

function StoryCard({ story, index }) {
  const { ref, visible } = useScrollReveal()
  const { project, study } = story
  return (
    <Link
      ref={ref}
      href={`/portfolio/${project.slug}`}
      className={`group card p-0 overflow-hidden flex flex-col transition-all duration-700 hover:border-white/20 hover:-translate-y-1 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${(index % 3) * 80}ms` }}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 400px"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="p-6 flex flex-col flex-1">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#f58e1e] mb-2">
          {study.industry || project.category}
        </p>
        <h3 className="text-white font-semibold text-lg mb-2">{project.title}</h3>
        <p className="text-white/50 text-sm leading-relaxed mb-5 line-clamp-3">{study.overview}</p>
        <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-[#f58e1e]">
          Read the Story <FiArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  )
}
