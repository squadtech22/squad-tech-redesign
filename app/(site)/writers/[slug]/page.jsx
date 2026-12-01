import { redirect } from 'next/navigation'
import { authors } from '../../../../src/data/authors'
import WriterPage from '../../../../src/pages/WriterPage'

export function generateStaticParams() {
  // Team members are served from /team/:slug, so only pre-build other writers
  return Object.values(authors)
    .filter((a) => !a.profileUrl?.startsWith('/team/'))
    .map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const author = authors[slug]
  if (!author) return {}
  return {
    title: `${author.name} — ${author.role}`,
    description: author.bio,
    alternates: { canonical: `/writers/${slug}` },
  }
}

export default async function Page({ params }) {
  const { slug } = await params
  if (!authors[slug]) redirect('/writers')
  // Team members' profile lives on their team page
  if (authors[slug].profileUrl?.startsWith('/team/')) redirect(authors[slug].profileUrl)
  return <WriterPage />
}
