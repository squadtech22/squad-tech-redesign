// "Proof" helpers: gather portfolio work, reviews, pricing and FAQs for a
// service category so every service page can show the same four blocks.
import { projects } from './portfolio'
import { caseStudies } from './caseStudies'
import { testimonials } from './testimonials'
import { clients } from './clients'
import { serviceLandings, landingGroups } from './serviceLandings'
import { GROUPS } from './faqs'

// Service category slug -> portfolio.json categories (and extra project slugs)
const CATEGORY_PORTFOLIO = {
  'software-development': { categories: ['Software & App Development'] },
  marketing: { categories: ['Social Media', 'Media'] },
  'website-design': { categories: ['Website Design'] },
  'ai-optimization': { slugs: ['minibro-ai-language-tutor', 'inflammascan-food-scanning-app', 'nexa-career-readiness-platform', 'linkquran-quranic-arabic-learning'] },
  'brand-development': { categories: ['Branding'] },
  'dedicated-team': { categories: ['Remote'], slugs: ['shinkyowa-admin-panel', 'furniture-guy-social-media'] },
}

// Sub-service id -> keywords used to rank the most relevant projects first
const projectText = (p) => `${p.title} ${p.description} ${(p.tags || []).join(' ')}`.toLowerCase()

export function projectsForCategory(slug, { limit = 6, keywords = [] } = {}) {
  const map = CATEGORY_PORTFOLIO[slug] || {}
  const picked = projects.filter((p) => (map.categories || []).includes(p.category) || (map.slugs || []).includes(p.slug))
  // Case-study-backed projects first (they have numbers & visuals), then keyword relevance
  const score = (p) =>
    (caseStudies[p.slug] ? 10 : 0) +
    (caseStudies[p.slug]?.metrics?.length ? 5 : 0) +
    keywords.reduce((n, k) => n + (projectText(p).includes(k.toLowerCase()) ? 3 : 0), 0)
  return [...picked].sort((a, b) => score(b) - score(a)).slice(0, limit)
}

// Reviews from clients who bought this service; falls back to the strongest reviews.
export function reviewsForCategory(slug, limit = 3) {
  const names = new Set(clients.filter((c) => c.services.includes(slug)).flatMap((c) => c.reviews))
  const matched = testimonials.filter((t) => names.has(t.name))
  const rest = testimonials.filter((t) => !names.has(t.name))
  return [...matched, ...rest].slice(0, limit)
}

export function pricingForCategory(category) {
  const landing = serviceLandings[category.related]
  return {
    groups: landingGroups(landing),
    hasLanding: Boolean(landing),
    landingHref: landing ? `/lp/${category.related}` : null,
    note: landing?.pricingNote || landing?.guarantee || null,
  }
}

export function faqsForCategory(category, limit = 6) {
  const landing = serviceLandings[category.related]
  const own = landing?.faqs || []
  const general = GROUPS.flatMap((g) => g.faqs)
  return [...own, ...general].slice(0, limit)
}

// Headline numbers for a portfolio card: case-study metrics, else the card's results list
export function projectHighlights(project, n = 2) {
  const cs = caseStudies[project.slug]
  if (cs?.metrics?.length) return cs.metrics.slice(0, n).map((m) => ({ value: m.value, label: m.label }))
  return (project.results || []).slice(0, n).map((r) => ({ value: null, label: r }))
}

// Before/after visuals where a case study has them (any gallery image whose alt mentions before/after)
export function projectHasBeforeAfter(project) {
  const cs = caseStudies[project.slug]
  const text = JSON.stringify(cs || {}) + project.description
  return /before[- ]and[- ]after|before\/after/i.test(text)
}

export function reviewForProject(project) {
  const client = clients.find((c) => c.projects.includes(project.slug))
  if (!client) return null
  return testimonials.find((t) => client.reviews.includes(t.name)) || null
}

// Portfolio category -> the service category (for "Start from $X" + quote CTA)
const PORTFOLIO_TO_SERVICE = {
  'Website Design': { landing: 'web-development', service: 'Website Design', href: '/services/website-design' },
  Branding: { landing: 'brand-identity', service: 'Brand Development', href: '/services/brand-development' },
  'Social Media': { landing: 'social-media-marketing', service: 'Marketing', href: '/services/marketing' },
  Media: { landing: 'media-production', service: 'Marketing', href: '/services/marketing' },
  'Software & App Development': { landing: 'custom-software-mobile-app-development', service: 'Software Development', href: '/services/software-development' },
  Remote: { landing: 'dedicated-remote-staff', service: 'Dedicated Team', href: '/services/dedicated-team' },
}

// Lowest non-zero package price for the project's service, e.g. "$510/month"
export function offerForProject(project) {
  const map = PORTFOLIO_TO_SERVICE[project.category]
  if (!map) return null
  const pkgs = landingGroups(serviceLandings[map.landing]).flatMap((g) => g.packages)
  const priced = pkgs
    .map((p) => ({ p, n: Number(String(p.price).match(/\d[\d,]*/)?.[0].replace(/,/g, '') || 0) }))
    .filter((x) => x.n > 0)
    .sort((a, b) => a.n - b.n)[0]
  return {
    service: map.service,
    serviceHref: map.href,
    priceFrom: priced ? `$${priced.n.toLocaleString('en-US')}` : null,
    period: priced && /month/.test(priced.p.period || '') ? '/mo' : '',
    quoteHref: `/start?service=${encodeURIComponent(map.service)}`,
  }
}

export function clientForProject(project) {
  return clients.find((c) => c.projects.includes(project.slug)) || null
}
