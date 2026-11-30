import { redirect } from 'next/navigation'
import { services } from '../../../../src/data/services'
import ServiceDetail from '../../../../src/pages/ServiceDetail'
import ServiceCategoryPage from '../../../../src/pages/ServiceCategoryPage'
import { serviceMenu, getCategory } from '../../../../src/data/serviceMenu'

const SITE_URL = 'https://squadtechsol.com'

export function generateStaticParams() {
  return [...serviceMenu.map((c) => ({ slug: c.slug })), ...services.map((s) => ({ slug: s.slug }))]
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const category = getCategory(slug)
  if (category) {
    return {
      title: `${category.title} Services`,
      description: category.description,
      alternates: { canonical: `/services/${slug}` },
      openGraph: {
        type: 'website',
        title: `${category.title} Services | Squad Tech Solution`,
        description: category.description,
        url: `${SITE_URL}/services/${slug}`,
      },
    }
  }
  const service = services.find((s) => s.slug === slug)
  if (!service) return {}
  return {
    title: service.title,
    description: service.description,
    alternates: { canonical: `/services/${slug}` },
    openGraph: {
      type: 'website',
      title: `${service.title} | Squad Tech Solution`,
      description: service.description,
      url: `${SITE_URL}/services/${slug}`,
    },
  }
}

function CategoryRoute({ category }) {
  const url = `${SITE_URL}/services/${category.slug}`
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: category.title,
    description: category.intro,
    serviceType: category.title,
    url,
    provider: { '@id': `${SITE_URL}/#organization` },
    areaServed: [
      { '@type': 'Country', name: 'United States' },
      { '@type': 'Country', name: 'United Kingdom' },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${category.title} services`,
      itemListElement: category.items.map((item) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: item.label, description: item.desc, url: `${url}#${item.id}` },
      })),
    },
  }
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services` },
      { '@type': 'ListItem', position: 3, name: category.title, item: url },
    ],
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <ServiceCategoryPage slug={category.slug} />
    </>
  )
}

export default async function Page({ params }) {
  const { slug } = await params
  const category = getCategory(slug)
  if (category) return <CategoryRoute category={category} />
  const service = services.find((s) => s.slug === slug)
  if (!service) redirect('/services')

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.longDesc || service.description,
    serviceType: service.title,
    url: `${SITE_URL}/services/${slug}`,
    provider: { '@id': `${SITE_URL}/#organization` },
    areaServed: [
      { '@type': 'Country', name: 'United States' },
      { '@type': 'Country', name: 'United Kingdom' },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${service.title} deliverables`,
      itemListElement: (service.features || []).map((feature) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: feature },
      })),
    },
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services` },
      { '@type': 'ListItem', position: 3, name: service.title, item: `${SITE_URL}/services/${slug}` },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ServiceDetail />
    </>
  )
}
