import type { Metadata } from 'next';
import FlowContact from '@/components/frontend/Flow/FlowContact';
import { Directory, Faq, FlowChrome, Intro, PageHero, Related, Why } from '@/components/frontend/Flow/page/kit';
import { JsonLd, abs, breadcrumbLd } from '@/components/frontend/Flow/page/seo';
import { getServiceFaqs } from '@/components/frontend/FAQSection/serviceFaqs';
import { CATEGORIES } from '@/content/serviceCategories';
import { CITY_LINKS } from '@/content/places';

const title = 'Our Services | Software, Design, Marketing & BPO | Gatecode';
const description =
  'Explore Gatecode Technologies services: web, software and mobile app development, UI/UX and graphic design, digital marketing, accounting, BPO and data management in Jaipur, India.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/services' },
  openGraph: {
    title,
    description,
    url: 'https://www.gatecode.in/services',
    siteName: 'Gatecode Technologies',
    locale: 'en_US',
    type: 'website',
    images: [{ url: '/images/og-default.webp', width: 1200, height: 630, alt: 'Gatecode Technologies' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/images/og-default.webp'] },
};

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/services' },
];

// Technology lines first: that is what most clients come for.
const groups = CATEGORIES.map((c) => ({
  title: c.title,
  href: `/services/${c.slug}`,
  desc: c.description,
  links: c.subs.map((s) => ({ label: s.label, href: `/services/${c.slug}/${s.slug}` })),
}));

const collectionLd = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Services | Gatecode Technologies',
  url: abs('/services'),
  publisher: { '@id': abs('/#organization') },
  mainEntity: {
    '@type': 'ItemList',
    itemListElement: CATEGORIES.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.title,
      url: abs(`/services/${c.slug}`),
    })),
  },
};

export default function ServicesPage() {
  return (
    <div className="flow flow--page" data-tone="ink">
      <JsonLd data={breadcrumbLd(crumbs)} />
      <JsonLd data={collectionLd} />
      <FlowChrome />

      <PageHero
        variant="center"
        shape="layers"
        crumbs={crumbs}
        eyebrow={`Services · ${CATEGORIES.length} lines, one team`}
        title="Our services"
        lead="Gatecode Technologies is a Jaipur-based team covering software and web development, design, digital marketing, accounting, BPO and data management. Choose a service below, or talk to us about combining a few."
        primary={{ label: 'Get free consultation', href: '/contact' }}
        secondary={{ label: 'See case studies', href: '/case-study' }}
        included={{ title: 'Service lines', items: groups.map((g) => ({ label: g.title, href: g.href })) }}
      />

      <Directory
        id="what-we-do"
        index="01"
        tone="paper"
        chapter="What we do"
        eyebrow="What we do"
        title="Every service, in one place"
        sub="Technology first: [software](/services/software-development), [web](/services/web-development) and [mobile app development](/services/mobile-app-development) sit at the centre of what we do, with design, marketing and operations teams built around them."
        groups={groups}
      />

      <Intro
        variant="statement"
        id="one-partner"
        index="02"
        tone="ink"
        chapter="One partner"
        eyebrow="Why one partner"
        title="Technology and operations, under one roof."
        paras={[
          'Many clients combine services — a new website with SEO and social media design, or custom software with ongoing support. Combining them keeps your brand, data and timelines consistent across projects, and gives you one team to call.',
        ]}
      />

      <Why
        variant="check"
        id="how-we-work"
        index="03"
        tone="paper"
        chapter="How we work"
        eyebrow="How we work"
        title="Scaled to your budget and stage."
        paras={[
          'We work with startups, small and mid-sized businesses and larger companies. After a free consultation we share a transparent quote — fixed-price for projects, or monthly for ongoing services such as marketing, accounting and support.',
          'Our team works from Jaipur and serves clients across India, with video calls any day and in-person meetings when a project needs them.',
        ]}
        listTitle="What every engagement includes"
        list={[
          'A free consultation and a clear written proposal',
          'Fixed scope, timeline and quote before work starts',
          'One point of contact and regular progress updates',
          'NDA on request',
          'Ongoing support after delivery',
        ]}
      />

      <Faq id="faq" index="04" tone="ink" chapter="FAQ" eyebrow="Questions, answered" title="About our services" items={getServiceFaqs('services')} />

      <Related
        id="related"
        index="05"
        tone="paper"
        chapter="Keep exploring"
        eyebrow="Keep exploring"
        title="See the work behind the services"
        links={[
          { label: 'Case studies', href: '/case-study', note: 'Projects we have delivered' },
          { label: 'Portfolio', href: '/portfolio', note: 'Websites, apps and designs' },
          { label: 'Engagement process', href: '/engagement-process', note: 'How a project runs' },
          { label: 'About Gatecode', href: '/about', note: 'Who we are' },
        ]}
        places={CITY_LINKS}
      />

      <FlowContact index="06" title="Not sure which service fits?" />
    </div>
  );
}
