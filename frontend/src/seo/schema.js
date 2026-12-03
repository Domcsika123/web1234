import { SITE_URL, absoluteUrl } from './Seo';

const ORG_ID = `${SITE_URL}/#organization`;

export const organizationSchema = ({ description, services }) => ({
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': ORG_ID,
  name: 'AuraCode',
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/brand/icon-512.png`,
  image: `${SITE_URL}/images/og/auracode.jpg`,
  description,
  email: 'info@auracode.hu',
  telephone: '+36306489678',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Budapest',
    addressCountry: 'HU',
  },
  areaServed: { '@type': 'Country', name: 'Magyarország' },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Szolgáltatások',
    itemListElement: services.map(({ slug, name }) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name, url: absoluteUrl(`/${slug}`) },
    })),
  },
});

export const serviceSchema = ({ slug, name, description, lowPrice }) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name,
  serviceType: name,
  description,
  url: absoluteUrl(`/${slug}`),
  provider: { '@id': ORG_ID, '@type': 'ProfessionalService', name: 'AuraCode' },
  areaServed: { '@type': 'Country', name: 'Magyarország' },
  ...(lowPrice
    ? {
        offers: {
          '@type': 'AggregateOffer',
          priceCurrency: 'HUF',
          lowPrice,
          url: absoluteUrl(`/${slug}`),
        },
      }
    : {}),
});

export const faqSchema = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
});

// crumbs: [{ name, path }], last one is the current page
export const breadcrumbSchema = (crumbs) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map(({ name, path }, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: absoluteUrl(path),
  })),
});
