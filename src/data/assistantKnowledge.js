// Builds the site assistant's knowledge base from the same data the pages use,
// so answers stay in sync with the site. Server-side only (pages/api/assistant.js).
import { serviceMenu } from './serviceMenu'
import { serviceLandings, landingGroups } from './serviceLandings'
import { pricingPlans } from './pricingPlans'
import { GROUPS } from './faqs'
import { clients } from './clients'
import { projects } from './portfolio'
import { squadRoles, LEVELS, HOURS, linePrice, formatUSD } from './squadRoles'

const SITE = 'https://squadtechsol.com'

function servicesText() {
  return serviceMenu
    .map((c) => {
      const landing = serviceLandings[c.related]
      const pricing = landingGroups(landing)
        .map((g) =>
          (g.title ? `  ${g.title}:\n` : '') +
          g.packages.map((p) => `  - ${p.name}: ${p.price}${p.period ? ' ' + p.period : ''} — ${p.description || ''}`).join('\n'),
        )
        .join('\n')
      const items = c.items.map((i) => `  - ${i.label} (${i.href}): ${i.desc}`).join('\n')
      return `## ${c.title} — ${c.href}\n${c.description}\nSub-services:\n${items}\n${pricing ? `Pricing:\n${pricing}\n` : 'Pricing: custom fixed quote after a short call.\n'}${landing ? `Package page: /lp/${c.related}\n` : ''}`
    })
    .join('\n')
}

function marketingPlansText() {
  return pricingPlans.map((p) => `- ${p.name}: $${p.monthly}/month (20% off billed yearly) — ${p.features.join('; ')}`).join('\n')
}

function squadText() {
  const rows = squadRoles.map((r) => `- ${r.label}: ${formatUSD(linePrice({ roleId: r.id }))}/mo full-time mid-level`).join('\n')
  return `${rows}\nSeniority multipliers: ${LEVELS.map((l) => `${l.label} ×${l.factor}`).join(', ')}. Hours: ${HOURS.map((h) => `${h.label} (${h.sub}) ×${h.factor}`).join(', ')}.\nVisitors can build a team and send an inquiry at /services/dedicated-team#build-your-squad. Every placement starts with a two-week trial; swaps within 48 hours.`
}

function faqText() {
  return GROUPS.flatMap((g) => g.faqs.map((f) => `Q: ${f.q}\nA: ${f.a}`)).join('\n\n')
}

function clientsText() {
  return clients
    .filter((c) => !c.pending)
    .map((c) => `- ${c.name} (/clients/${c.slug}) — ${c.industry || ''}. ${c.summary || ''}`)
    .join('\n')
}

function portfolioText() {
  return projects.map((p) => `- ${p.title} [${p.category}] /portfolio/${p.slug}`).join('\n')
}

export const ASSISTANT_KNOWLEDGE = `
# Squad Tech Solution — site knowledge
Website: ${SITE}
Full-service digital agency: software & app development, marketing, website design, AI optimization, brand development and dedicated remote teams.
Contact: inquiry@squadtechsol.com · +1 (850) 308-0763 · 971 US Highway Suite 202N, Branchburg, NJ 08876, USA.
Book a discovery call: https://calendly.com/squadtechsolution/inquiry · Contact page: /contact · Project brief form: /start
Key pages: /services, /portfolio, /pricing, /reviews, /success-stories, /about, /team, /faq, /guarantee, /resources (free templates), /blogs, /careers, /partners.
Signature offer: we design your homepage concept free; you see it before you pay.

# Services, sub-services and pricing
${servicesText()}

# Marketing monthly plans
${marketingPlansText()}

# Dedicated team roles (Build Your Squad)
${squadText()}

# Clients with published work
${clientsText()}

# Portfolio
${portfolioText()}

# FAQs
${faqText()}
`.trim()
