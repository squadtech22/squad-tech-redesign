// SAMPLE DATA ONLY — fictional inquiries used to preview the lead management UI
// at /admin/leads. Replace with real submissions once the backend is wired up.

export const LEAD_STATUSES = [
  { id: 'new', label: 'New', color: '#60a5fa' },
  { id: 'contacted', label: 'Contacted', color: '#f58e1e' },
  { id: 'qualified', label: 'Qualified', color: '#a78bfa' },
  { id: 'proposal', label: 'Proposal Sent', color: '#facc15' },
  { id: 'won', label: 'Won', color: '#4ade80' },
  { id: 'lost', label: 'Lost', color: '#9ca3af' },
]

// Mirrors the forms that exist on the site today.
export const LEAD_SOURCES = [
  'Contact Form',
  'Start a Project',
  'Strategy Call',
  'Paid Resource',
  'Free Resource',
  'WhatsApp',
]

export const LEAD_SERVICES = [
  'Software Development',
  'Marketing',
  'Website Design',
  'AI Optimization',
  'Brand Development',
  'Dedicated Teams',
  'Resources',
]

export const BUDGETS = ['Under $1k', '$1k – $5k', '$5k – $15k', '$15k – $50k', '$50k+']

export const TEAM = ['Unassigned', 'Alex', 'Sara', 'Omar', 'Hina']

export const sampleLeads = [
  {
    id: 'L-1042', name: 'Jordan Blake', company: 'Northline Fitness', email: 'jordan@example.com', phone: '+1 555 0142',
    service: 'Website Design', source: 'Start a Project', budget: '$5k – $15k', status: 'new', owner: 'Unassigned',
    date: '2026-12-08T09:24:00', country: 'United States',
    message: 'We run 4 gyms and our site is slow and outdated. Looking for a full redesign with class booking and a members area.',
  },
  {
    id: 'L-1041', name: 'Priya Raman', company: 'Leaf & Ledger', email: 'priya@example.com', phone: '+44 20 5550 0199',
    service: 'Resources', source: 'Paid Resource', budget: 'Under $1k', status: 'new', owner: 'Unassigned',
    date: '2026-12-08T08:02:00', country: 'United Kingdom',
    message: 'Hi, I\'d like to buy the "90-Day Marketing Plan Template" (PDF Template, $5). Please send me the payment details.',
  },
  {
    id: 'L-1040', name: 'Marcus Feld', company: 'Feld Logistics GmbH', email: 'marcus@example.com', phone: '+49 30 5550 1234',
    service: 'Software Development', source: 'Contact Form', budget: '$50k+', status: 'qualified', owner: 'Omar',
    date: '2026-12-07T16:45:00', country: 'Germany',
    message: 'We need a custom fleet tracking dashboard integrated with our existing ERP. Timeline is Q1 next year.',
  },
  {
    id: 'L-1039', name: 'Ava Thompson', company: 'Glow Theory Skincare', email: 'ava@example.com', phone: '+1 555 0177',
    service: 'Marketing', source: 'Strategy Call', budget: '$5k – $15k', status: 'proposal', owner: 'Sara',
    date: '2026-12-07T11:10:00', country: 'United States',
    message: 'Booked a call to discuss paid social and influencer campaigns for our new product launch in February.',
  },
  {
    id: 'L-1038', name: 'Daniel Okafor', company: 'Okafor Legal', email: 'daniel@example.com', phone: '+1 555 0110',
    service: 'Marketing', source: 'Contact Form', budget: '$1k – $5k', status: 'contacted', owner: 'Sara',
    date: '2026-12-06T14:30:00', country: 'United States',
    message: 'Interested in local SEO for our law firm. We want to rank in the map pack for three nearby cities.',
  },
  {
    id: 'L-1037', name: 'Sofia Marin', company: 'Casa Marin Interiors', email: 'sofia@example.com', phone: '+1 555 0163',
    service: 'Brand Development', source: 'WhatsApp', budget: '$1k – $5k', status: 'won', owner: 'Alex',
    date: '2026-12-05T10:05:00', country: 'United States',
    message: 'Rebrand for our interior design studio — new logo, colour palette and brand guidelines.',
  },
  {
    id: 'L-1036', name: 'Ethan Clarke', company: 'Clarke Dental Group', email: 'ethan@example.com', phone: '+44 161 555 0108',
    service: 'AI Optimization', source: 'Start a Project', budget: '$5k – $15k', status: 'qualified', owner: 'Omar',
    date: '2026-12-04T15:20:00', country: 'United Kingdom',
    message: 'Want an AI chatbot on our site to handle appointment questions and reduce front-desk calls.',
  },
  {
    id: 'L-1035', name: 'Lena Fischer', company: 'Fischer Bakery', email: 'lena@example.com', phone: '+49 89 5550 4411',
    service: 'Resources', source: 'Free Resource', budget: 'Under $1k', status: 'contacted', owner: 'Hina',
    date: '2026-12-04T09:40:00', country: 'Germany',
    message: 'Downloaded the Local SEO Domination Guide.',
  },
  {
    id: 'L-1034', name: 'Ryan Patel', company: 'StackForge', email: 'ryan@example.com', phone: '+1 555 0125',
    service: 'Dedicated Teams', source: 'Contact Form', budget: '$15k – $50k', status: 'proposal', owner: 'Omar',
    date: '2026-12-03T13:15:00', country: 'United States',
    message: 'Looking to hire two senior React developers on a dedicated basis for 6 months.',
  },
  {
    id: 'L-1033', name: 'Chloe Martin', company: 'Martin & Co Realty', email: 'chloe@example.com', phone: '+1 555 0181',
    service: 'Website Design', source: 'Strategy Call', budget: '$1k – $5k', status: 'lost', owner: 'Alex',
    date: '2026-12-02T17:50:00', country: 'United States',
    message: 'Needed a property listings website. Went with a cheaper template option.',
  },
  {
    id: 'L-1032', name: 'Hamza Ali', company: 'Ali Textiles', email: 'hamza@example.com', phone: '+1 555 0136',
    service: 'Marketing', source: 'WhatsApp', budget: '$1k – $5k', status: 'won', owner: 'Hina',
    date: '2026-12-01T12:00:00', country: 'United States',
    message: 'Monthly social media management for Instagram and TikTok.',
  },
  {
    id: 'L-1031', name: 'Grace Lee', company: 'Bloom Florals', email: 'grace@example.com', phone: '+1 555 0158',
    service: 'Website Design', source: 'Contact Form', budget: '$1k – $5k', status: 'new', owner: 'Unassigned',
    date: '2026-11-30T19:25:00', country: 'United States',
    message: 'Need a Shopify store for same-day flower delivery with a delivery-zone checker.',
  },
]
