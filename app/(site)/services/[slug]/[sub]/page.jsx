import { redirect } from 'next/navigation'
import { getCategory } from '../../../../../src/data/serviceMenu'
import { subServices, getSubService } from '../../../../../src/data/subServices'
import SubServicePage from '../../../../../src/pages/SubServicePage'

const SITE_URL = 'https://squadtechsol.com'

export const dynamicParams = false

export function generateStaticParams() {
  return Object.keys(subServices).map((key) => {
    const [slug, sub] = key.split('/')
    return { slug, sub }
  })
}

function lookup(slug, sub) {
  const category = getCategory(slug)
  const item = category?.items.find((i) => i.id === sub)
  const detail = getSubService(slug, sub)
  return category && item && detail ? { category, item, detail } : null
}

export async function generateMetadata({ params }) {
  const { slug, sub } = await params
  const found = lookup(slug, sub)
  if (!found) return {}
  const { item } = found
  const name = /services$/i.test(item.label) ? item.label : `${item.label} Services`
  return {
    title: name,
    description: item.desc,
    alternates: { canonical: `/services/${slug}/${sub}` },
    openGraph: {
      type: 'website',
      title: `${name} | Squad Tech Solution`,
      description: item.desc,
      url: `${SITE_URL}/services/${slug}/${sub}`,
    },
  }
}

export default async function Page({ params }) {
  const { slug, sub } = await params
  const found = lookup(slug, sub)
  if (!found) redirect(`/services/${slug}`)
  const { category, item, detail } = found
  const url = `${SITE_URL}/services/${slug}/${sub}`

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: item.label,
      description: detail.intro,
      serviceType: item.label,
      url,
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: [
        { '@type': 'Country', name: 'United States' },
        { '@type': 'Country', name: 'United Kingdom' },
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: `${item.label} solutions`,
        itemListElement: detail.offerings.map((o) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: o.title, description: o.desc },
        })),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: detail.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services` },
        { '@type': 'ListItem', position: 3, name: category.title, item: `${SITE_URL}/services/${slug}` },
        { '@type': 'ListItem', position: 4, name: item.label, item: url },
      ],
    },
  ]

  return (
    <>
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <SubServicePage categorySlug={slug} id={sub} />
    </>
  )
}
