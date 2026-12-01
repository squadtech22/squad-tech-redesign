// Monthly / yearly marketing plans shown by components/PricingPlans.jsx
// (on /pricing and /services/marketing).
//
// `monthly` is the price per month when billed monthly. Yearly billing takes
// YEARLY_DISCOUNT off; the per-month yearly price is rounded to whole dollars.

export const YEARLY_DISCOUNT = 0.2

export const pricingPlans = [
  {
    name: 'Starter Plan',
    monthly: 83,
    blurb: 'For small businesses getting found online.',
    features: [
      'Basic SEO Optimization',
      'Social Media Management (2 Platforms)',
      'Monthly Performance Reports',
      'Email Support',
    ],
  },
  {
    name: 'Growth Plan',
    monthly: 208,
    badge: 'Best Value',
    blurb: 'For brands ready to grow traffic and leads.',
    features: [
      'Comprehensive SEO Strategy',
      'Social Media Management (3 Platforms)',
      'Content Creation (2 Blog Posts/Month)',
      'Monthly Analytics Review',
      'Priority Email and Phone Support',
    ],
  },
  {
    name: 'Pro Plan',
    monthly: 420,
    blurb: 'For businesses scaling across every channel.',
    features: [
      'Advanced SEO Optimization and Strategy',
      'Social Media Management (4 Platforms)',
      'Content Creation (4 Blog Posts/Month)',
      'Customized Marketing Campaigns',
      'Quarterly Strategy Sessions',
      'Dedicated Account Manager',
      '24/7 Priority Support',
    ],
  },
]

export const yearlyPerMonth = (plan) => Math.round(plan.monthly * (1 - YEARLY_DISCOUNT))
