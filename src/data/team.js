// Team members shown on /about (components/TeamSection.jsx).
//
// To add a photo: put a square portrait (1080×1080, like the others) in public/Teams/
// and set `photo: '/Teams/<File%20Name>.png'`. Without a photo the card shows initials.
// `trait` is the big orange word on the card; `specialty` the small caps line.

// `slug` is the profile URL: /team/<slug>
export const team = [
  {
    slug: 'alex-hales',
    name: 'Alex Hales',
    role: 'Brand Manager',
    trait: 'Creative',
    specialty: 'Brand Strategist',
    bio: 'Alex shapes how our clients look, sound and stand out. From brand strategy to full visual identities, he makes sure every touchpoint tells one clear, memorable story.',
    skills: ['Brand Strategy', 'Visual Identity', 'Rebranding'],
    initials: 'AH',
    photo: '/Teams/Alex%20Hales.png',
    socials: [
      { network: 'instagram', url: 'https://www.instagram.com/alexsquadhales/' },
      { network: 'behance', url: 'https://www.behance.net/alexsquadhales' },
      { network: 'x', url: 'https://x.com/alexsquadhales' },
      { network: 'threads', url: 'https://www.threads.com/@alexsquadhales' },
      { network: 'pinterest', url: 'https://www.pinterest.com/alexsquadhales/' },
    ],
  },
  {
    slug: 'jessica-jones',
    name: 'Jessica Jones',
    role: 'Social Media Manager',
    trait: 'Engaging',
    specialty: 'Growth Marketer',
    bio: 'Jessica runs social growth for our clients: planning content, managing communities and turning followers into real customers across every major platform.',
    skills: ['Social Strategy', 'Content Planning', 'Community Growth'],
    initials: 'JJ',
    photo: '/Teams/Jessica%20Jones.png',
    socials: [
      { network: 'facebook', url: 'https://www.facebook.com/jessrunsgrowth/' },
      { network: 'instagram', url: 'https://www.instagram.com/jessrunsgrowth' },
      { network: 'linkedin', url: 'https://linkedin.com/showcase/jessrunsgrowth/' },
      { network: 'behance', url: 'https://www.behance.net/jessrunsgrowth' },
      { network: 'pinterest', url: 'https://www.pinterest.com/jessrunsgrowth/' },
      { network: 'x', url: 'https://x.com/jessrunsgrowth' },
      { network: 'threads', url: 'https://www.threads.com/@jessrunsgrowth' },
      { network: 'linktree', url: 'https://linktr.ee/jessrunsgrowth' },
    ],
  },
  {
    slug: 'keith-grant',
    name: 'Keith Grant',
    role: 'UI/UX Designer - Web & Product Designer',
    trait: 'Visionary',
    specialty: 'Web & Product Design',
    bio: 'Keith designs websites and digital products that are simple to use and built to convert, taking every idea from first wireframe to polished interface.',
    skills: ['UI/UX Design', 'Web Design', 'Product Design'],
    initials: 'KG',
    photo: '/Teams/Keith%20Grant.png',
    socials: [
      { network: 'instagram', url: 'https://www.instagram.com/keithsquadgrant/' },
      { network: 'behance', url: 'https://www.behance.net/keithsquadgrant' },
      { network: 'pinterest', url: 'https://www.pinterest.com/keithsquadgrant/' },
    ],
  },
  {
    slug: 'jaspher-james',
    name: 'Jaspher James',
    role: 'Graphic Designer',
    trait: 'Bold',
    specialty: 'Visual Storyteller',
    bio: 'Jaspher brings brands to life with bold, scroll-stopping graphics, from social posts and ad creatives to print, packaging and pitch decks.',
    skills: ['Graphic Design', 'Social Creatives', 'Print & Packaging'],
    initials: 'JJ',
    photo: '/Teams/Jaspher%20James.png',
    socials: [
      { network: 'instagram', url: 'https://www.instagram.com/jaspherjames' },
      { network: 'behance', url: 'https://www.behance.net/jaspherjames' },
      { network: 'pinterest', url: 'https://www.pinterest.com/jasphersquadjames/' },
    ],
  },
]

export const getTeamMember = (slug) => team.find((m) => m.slug === slug)
