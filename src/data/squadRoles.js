// Pricing for the "Build Your Squad" builder on /services/dedicated-team.
//
// Roles come from the Dedicated Team category in serviceMenu.js. `base` is the
// indicative monthly price for a full-time (40h/week) MID-LEVEL hire, in USD.
// Anchored to the published numbers in serviceLandings.js
// (dev: Junior $1,000–1,500 · Associate $1,500–2,500 · Senior $2,500–3,500;
//  Part-Time $1,800 · Full-Time $3,200 for senior talent).
//
// TODO(pricing): review every `base` below — these are starting estimates.
import { getCategory } from './serviceMenu'

const BASE_PRICES = {
  'graphics-designer': 1200,
  'social-media-manager': 1200,
  'full-stack-developer': 2000,
  'marketing-manager': 1800,
  'video-editor': 1200,
  'media-buyer': 1500,
  'software-engineer': 2200,
  'human-resource': 1000,
  recruiter: 1000,
  'performance-marketer': 1600,
  'community-manager': 1000,
  'project-manager': 1600,
  'ui-ux-designer': 1500,
  'illustrator-sketch-artist': 1200,
  'content-writer': 900,
  'devops-engineer': 2400,
}
const DEFAULT_BASE = 1400

export const LEVELS = [
  { id: 'junior', label: 'Junior', factor: 0.7, desc: 'Scoped tasks under senior review' },
  { id: 'mid', label: 'Mid-level', factor: 1, desc: 'Owns work end to end' },
  { id: 'senior', label: 'Senior', factor: 1.5, desc: 'Leads, sets standards, mentors' },
]

export const HOURS = [
  { id: 'full', label: 'Full-time', sub: '40 h/week', factor: 1 },
  { id: 'part', label: 'Part-time', sub: '20 h/week', factor: 0.55 },
]

// Group roles so the picker is easy to scan
const GROUP_OF = {
  'full-stack-developer': 'Engineering',
  'software-engineer': 'Engineering',
  'devops-engineer': 'Engineering',
  'ui-ux-designer': 'Design & Creative',
  'graphics-designer': 'Design & Creative',
  'video-editor': 'Design & Creative',
  'illustrator-sketch-artist': 'Design & Creative',
  'social-media-manager': 'Marketing & Growth',
  'marketing-manager': 'Marketing & Growth',
  'media-buyer': 'Marketing & Growth',
  'performance-marketer': 'Marketing & Growth',
  'community-manager': 'Marketing & Growth',
  'content-writer': 'Marketing & Growth',
  'project-manager': 'Operations & People',
  'human-resource': 'Operations & People',
  recruiter: 'Operations & People',
}

export const ROLE_GROUPS = ['Engineering', 'Design & Creative', 'Marketing & Growth', 'Operations & People']

export const squadRoles = (getCategory('dedicated-team')?.items || []).map((item) => ({
  id: item.id,
  label: item.label,
  desc: item.desc,
  points: item.points,
  group: GROUP_OF[item.id] || 'Operations & People',
  base: BASE_PRICES[item.id] ?? DEFAULT_BASE,
}))

export const getRole = (id) => squadRoles.find((r) => r.id === id)

// Monthly price for one line, rounded to the nearest $10
export function linePrice({ roleId, level = 'mid', hours = 'full', qty = 1 }) {
  const role = getRole(roleId)
  if (!role) return 0
  const lf = LEVELS.find((l) => l.id === level)?.factor ?? 1
  const hf = HOURS.find((h) => h.id === hours)?.factor ?? 1
  return Math.round((role.base * lf * hf) / 10) * 10 * qty
}

export const formatUSD = (n) => `$${n.toLocaleString('en-US')}`
