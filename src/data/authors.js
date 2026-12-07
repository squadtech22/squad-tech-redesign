// Author registry for the blog.
//
// Team members (data/team.js) are authors too: their profile, with all their
// articles, is the team page at /team/:slug. Other contributors (e.g. guest
// writers from /write-for-us) get a portfolio page at /writers/:slug.
//
// `template` picks a writer-page layout ('spotlight' | 'editorial').
import { teamWithPages } from './team'

const teamAuthors = Object.fromEntries(
  teamWithPages.map((m) => [
    m.slug,
    {
      slug: m.slug,
      name: m.name,
      role: m.role,
      initials: m.initials,
      photo: m.photo,
      gradient: 'linear-gradient(135deg, #e73103, #f58e1e)',
      bio: m.bio,
      expertise: m.skills || [],
      isTeam: true,
      template: 'spotlight',
      profileUrl: `/team/${m.slug}`,
      links: {},
    },
  ]),
)

export const authors = {
  'squadtech-editorial': {
    slug: 'squadtech-editorial',
    name: 'Squadtech Editorial',
    role: 'In-House Team',
    initials: 'S',
    gradient: 'linear-gradient(135deg, #e73103, #f58e1e)',
    bio: 'Insights from the team at Squad Tech Solution — 30+ specialists across growth, engineering, design & media.',
    expertise: ['Growth Strategy', 'Media Production', 'Agency Operations'],
    location: 'New York, US',
    joined: 'February 2025',
    isTeam: true,
    template: 'spotlight',
    profileUrl: '/writers/squadtech-editorial',
    links: {
      linkedin: 'https://www.linkedin.com/company/squadtechsolution',
    },
  },
  ...teamAuthors,
}

export const defaultAuthor = authors['squadtech-editorial']

// Blog category → the team member whose role covers it. A post can override
// this with its own `authorSlug` field.
export const categoryAuthors = {
  'Social Media': 'jessica-jones',
  'SEO & PPC': 'jessica-jones',
  'Branding': 'alex-hales',
  'Strategy': 'alex-hales',
  'Web Development': 'keith-grant',
  'Web Design': 'keith-grant',
  'Media Production': 'jaspher-james',
}

export function resolveAuthor(post) {
  if (post.authorSlug && authors[post.authorSlug]) return authors[post.authorSlug]
  const byCategory = categoryAuthors[post.category]
  return (byCategory && authors[byCategory]) || defaultAuthor
}

export const authorUrl = (author) => author?.profileUrl || `/writers/${author?.slug}`

export const writersList = Object.values(authors)
