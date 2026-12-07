import { redirect } from 'next/navigation'
import { teamWithPages, getTeamMember } from '../../../../src/data/team'
import TeamMemberPage from '../../../../src/pages/TeamMemberPage'

const SITE_URL = 'https://squadtechsol.com'

export const dynamicParams = false

export function generateStaticParams() {
  return teamWithPages.map((m) => ({ slug: m.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const m = getTeamMember(slug)
  if (!m) return {}
  return {
    title: `${m.name} — ${m.role}`,
    description: m.bio,
    alternates: { canonical: `/team/${slug}` },
    openGraph: { type: 'profile', title: `${m.name} | Squad Tech Solution`, description: m.bio, url: `${SITE_URL}/team/${slug}`, images: m.photo ? [m.photo] : undefined },
  }
}

export default async function Page({ params }) {
  const { slug } = await params
  const m = getTeamMember(slug)
  if (!m) redirect('/about')

  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: m.name,
    jobTitle: m.role,
    description: m.bio,
    image: m.photo ? `${SITE_URL}${m.photo}` : undefined,
    url: `${SITE_URL}/team/${slug}`,
    worksFor: { '@id': `${SITE_URL}/#organization` },
    sameAs: (m.socials || []).map((s) => s.url),
    knowsAbout: m.skills,
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
      <TeamMemberPage slug={slug} />
    </>
  )
}
