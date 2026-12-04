// Client registry — powers the clickable client logos (components/Clients.jsx)
// and the client pages at /clients/<slug>.
//
// Each client links together what we already publish about them:
//   projects — portfolio slugs (src/data/portfolio.json / caseStudies.js)
//   reviews  — `name` values from src/data/testimonials.js
//   services — service category slugs (src/data/serviceMenu.js)
//
// `inStrip: false` keeps a client out of the home logo marquee (e.g. no
// transparent logo yet) while still giving them a page.
//
// TODO(content): clients marked `pending: true` have no published case study
// or review yet. Add their projects / results / summary when available.

export const clients = [
  {
    slug: 'furniture-guy',
    name: 'Furniture Guy',
    logo: '/Reviews/' + encodeURIComponent('Furniture Guy - Logo Design - 3.png'),
    inStrip: false,
    industry: 'Home Services / Furniture Repair',
    location: 'Bedfordshire, United Kingdom',
    website: 'https://www.furnitureguy.co.uk/',
    summary:
      'An on-site furniture repair business we rebranded, then gave a new website, a custom CMS with a lead inbox, and a coordinated social presence.',
    services: ['website-design', 'brand-development', 'software-development', 'marketing'],
    projects: ['furniture-guy-website-design', 'furniture-guy-branding', 'furniture-guy-custom-cms', 'furniture-guy-social-media'],
    reviews: ['Neil Talboys'],
  },
  {
    slug: 'aaa-dme',
    name: 'AAA DME INC',
    logo: '/images/clients/aaa-dme.png',
    industry: 'Medical Equipment',
    summary: 'Brand identity plus a full web and e-commerce build for a medical equipment provider, including an insurance-verification flow.',
    services: ['brand-development', 'website-design'],
    projects: ['aaa-dme-web-ecommerce', 'aaa-dme-brand-identity'],
    reviews: [],
  },
  { slug: 'atlantic-medical-supply', name: 'Atlantic Medical Supply', logo: '/images/clients/atlantic-medical.png', industry: 'Medical Supply', pending: true, services: [], projects: [], reviews: [] },
  { slug: 'b8-equipment', name: 'B8 Equipment', logo: '/images/clients/b8-equipment.png', industry: 'Medical Equipment', pending: true, services: [], projects: [], reviews: [] },
  { slug: 'baybridge-health-care', name: 'Baybridge Health Care', logo: '/images/clients/baybridge.png', industry: 'Healthcare', pending: true, services: [], projects: [], reviews: [] },
  {
    slug: 'dexsora',
    name: 'Dexsora',
    logo: '/images/clients/dexsora.png',
    industry: 'DME CRM Software',
    summary: 'A specialised DME CRM we engineered and deployed in the US, plus the brand identity, digital presence and print marketing around it.',
    services: ['software-development', 'brand-development', 'marketing'],
    projects: ['dexsora-brand-identity', 'dexsora-digital-presence'],
    reviews: ['Dexsora'],
  },
  { slug: 'gw', name: 'GW', logo: '/images/clients/Gw.png', pending: true, services: [], projects: [], reviews: [] },
  { slug: 'mm', name: 'MM', logo: '/images/clients/MM.png', pending: true, services: [], projects: [], reviews: [] },
  { slug: 'nexcare', name: 'Nexcare', logo: '/images/clients/Nexcare.png', industry: 'Healthcare', pending: true, services: [], projects: [], reviews: [] },
  { slug: 'premiere', name: 'Premiere', logo: '/images/clients/Premiere.png', pending: true, services: [], projects: [], reviews: [] },
  {
    slug: 'reshape-equipment',
    name: 'Reshape Equipment',
    logo: '/images/clients/Reshape.png',
    large: true,
    industry: 'Medical Manufacturing',
    summary: 'A corporate identity and digital footprint built from the ground up for a medical manufacturer.',
    services: ['brand-development', 'website-design'],
    projects: [],
    reviews: ['Reshape Equipment'],
  },
  {
    slug: 's8-medical-equipment',
    name: 'S8 Medical Equipment',
    logo: '/images/clients/S8.png',
    industry: 'Medical Equipment',
    summary: 'A dedicated remote team supporting daily operations, alongside a refreshed brand setup.',
    services: ['dedicated-team', 'brand-development'],
    projects: ['dedicated-remote-staff'],
    reviews: ['S8 Medical Equipment'],
  },
  {
    slug: 'shinkyowa',
    name: 'Shinkyowa International',
    logo: '/images/clients/Shinkyowa.png',
    industry: 'Automotive Export',
    summary: 'Web development, a digital-first brand sprint and a custom CRM and sales dashboard for a Japanese used-car exporter.',
    services: ['website-design', 'software-development', 'brand-development'],
    projects: ['shinkyowa-admin-panel', 'shinkyowa-brand-design'],
    reviews: ['Shinkyowa International'],
  },
  {
    slug: 'smart-billing',
    name: 'Smart Billing',
    logo: '/images/clients/Smartbilling.png',
    industry: 'Medical Billing',
    summary: 'Design and development work for a medical billing company.',
    services: ['website-design', 'software-development'],
    projects: [],
    reviews: ['Smart Billing'],
  },
  {
    slug: 'squad-international',
    name: 'Squad International',
    logo: '/images/clients/Squad International.png',
    industry: 'Corporate Services',
    summary: 'Brand identity and stationery, web, animation, LinkedIn growth for its founder, and dedicated remote staff for daily operations.',
    services: ['brand-development', 'website-design', 'marketing', 'dedicated-team'],
    projects: ['squad-international-brand-identity', 'haider-ali-founder-rebranding', 'haider-ali-linkedin-growth'],
    reviews: ['Squad International', 'Haider Ali'],
  },
  {
    slug: 'squad-medical-supplies',
    name: 'Squad Medical Supplies',
    logo: '/images/clients/Squad Medical.png',
    industry: 'Medical Supply',
    summary: 'Corporate branding and stationery, search engine marketing, and a dedicated support team managing operations.',
    services: ['brand-development', 'marketing', 'dedicated-team'],
    projects: ['squad-medical-branding'],
    reviews: ['Squad Medical Supplies'],
  },
  {
    slug: 'jj-autosales',
    name: 'JJ AutoSales',
    logo: '/Reviews/' + encodeURIComponent('JJ Auto Sales.jpg'),
    inStrip: false,
    industry: 'Automotive',
    summary: 'Website, corporate branding and digital presence.',
    services: ['website-design', 'brand-development'],
    projects: [],
    reviews: ['JJ AutoSales'],
  },
  {
    slug: 'wok-master',
    name: 'WOK Master',
    logo: '/Reviews/' + encodeURIComponent('WOK MASTER.jpg'),
    inStrip: false,
    industry: 'Restaurant',
    summary: 'Digital marketing for a restaurant brand.',
    services: ['marketing'],
    projects: [],
    reviews: ['WOK Master'],
  },
]

export const getClient = (slug) => clients.find((c) => c.slug === slug)

export const stripClients = clients.filter((c) => c.inStrip !== false)

// Testimonial name -> client (used to link review cards to client pages)
export const clientForReview = (reviewName) => clients.find((c) => c.reviews.includes(reviewName))
