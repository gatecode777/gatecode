/**
 * Structured data (JSON-LD) helpers shared by every page. The site-wide
 * organisation lives in the frontend layout under `ORG_ID`; pages point at it
 * instead of repeating it, so search engines see one business.
 */
import { CONTACT, FACTS, ORG_ID, SITE } from '@/components/frontend/SoftwareDevelopment/content';

export { SITE, ORG_ID };

export type Crumb = { name: string; href: string };

export const abs = (path: string) => `${SITE}${path === '/' ? '' : path}`;

export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}

export function breadcrumbLd(trail: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: abs(c.href),
    })),
  };
}

export function faqLd(items: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') },
    })),
  };
}

/** Cities and regions named in `areaServed` on service data. */
export const AREAS = ['Jaipur', 'Delhi', 'Gurugram', 'Mumbai', 'Pune', 'Nagpur'];

export function serviceLd({
  name,
  description,
  path,
  serviceType,
  areas = AREAS,
}: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
  areas?: string[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    serviceType,
    description,
    url: abs(path),
    provider: { '@id': ORG_ID },
    areaServed: [
      ...areas.map((name) => ({ '@type': 'City', name })),
      { '@type': 'State', name: 'Rajasthan' },
      { '@type': 'Country', name: 'India' },
    ],
  };
}

export function webPageLd({
  type = 'WebPage',
  name,
  description,
  path,
}: {
  type?: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage';
  name: string;
  description: string;
  path: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': type,
    name,
    description,
    url: abs(path),
    isPartOf: { '@id': `${SITE}/#website` },
    about: { '@id': ORG_ID },
  };
}

/** The site-wide organisation (rendered once, in the frontend layout). */
export function organizationLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['LocalBusiness', 'ProfessionalService'],
        '@id': ORG_ID,
        name: 'Gatecode Technologies Pvt. Ltd.',
        alternateName: 'Gatecode Technologies',
        url: SITE,
        logo: CONTACT.logo,
        image: `${SITE}/images/og-default.webp`,
        description:
          'Gatecode Technologies is a software development, IT, BPO, data management, accounting and digital marketing company based in Jaipur, serving businesses across India.',
        telephone: CONTACT.phone,
        email: CONTACT.email,
        address: {
          '@type': 'PostalAddress',
          streetAddress: FACTS.ADDRESS.replace(/, Jaipur.*$/, ''),
          addressLocality: 'Jaipur',
          addressRegion: 'Rajasthan',
          postalCode: '302020',
          addressCountry: 'IN',
        },
        areaServed: [
          ...AREAS.map((name) => ({ '@type': 'City', name })),
          { '@type': 'State', name: 'Rajasthan' },
          { '@type': 'Country', name: 'India' },
        ],
        priceRange: '₹₹',
        sameAs: CONTACT.sameAs,
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE}/#website`,
        url: SITE,
        name: 'Gatecode Technologies',
        publisher: { '@id': ORG_ID },
        inLanguage: 'en-IN',
      },
    ],
  };
}
