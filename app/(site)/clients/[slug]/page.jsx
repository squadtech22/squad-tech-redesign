import { notFound } from 'next/navigation'
import { clients, getClient } from '../../../../src/data/clients'
import ClientPage from '../../../../src/pages/ClientPage'

export const dynamicParams = false

export function generateStaticParams() {
  return clients.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const client = getClient(slug)
  if (!client) return {}
  const description = client.summary || `${client.name}: a Squad Tech Solution client.`
  return {
    title: `${client.name}: Reviews, Results & Work`,
    description,
    alternates: { canonical: `/clients/${slug}` },
    // Pages without a published case study yet stay out of search
    robots: client.pending ? { index: false, follow: true } : undefined,
  }
}

export default async function Page({ params }) {
  const { slug } = await params
  if (!getClient(slug)) notFound()
  return <ClientPage slug={slug} />
}
