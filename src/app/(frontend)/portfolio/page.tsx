import type { Metadata } from 'next';
import WorkGrid from '@/components/frontend/Flow/work/WorkGrid';
import FlowContact from '@/components/frontend/Flow/FlowContact';
import { Faq, PageHero } from '@/components/frontend/Flow/page/kit';
import { JsonLd, breadcrumbLd } from '@/components/frontend/Flow/page/seo';
import Shell from '@/components/frontend/Flow/page/Shell';
import { SERVICES, WORK } from '@/content/work';

export const metadata: Metadata = {
  title: 'Web & Software Development Portfolio | Gatecode Tech',
  description: 'Explore the Gatecode Technologies portfolio showcasing custom web development, mobile app engineering, UI/UX design, and digital marketing success stories.',
  keywords: [
    'web development portfolio',
    'software development portfolio',
    'it project portfolio',
    'ui ux design portfolio',
    'mobile app development portfolio',
    'Web and Mobile App Development Portfolio',
    'Custom Software Projects Showcase',
    'Graphic Design and Branding Portfolio',
    'Digital Marketing Case Studies and Work',
    'Gatecode Technologies Project Portfolio',
    'best web design portfolio in india',
    'custom software engineering showcase',
    'e commerce website portfolio',
    'Figma UI UX design portfolio',
    'full stack development project showcase'
  ],
  alternates: {
    canonical: 'https://www.gatecode.in/portfolio',
  },
  openGraph: {
    images: [{ url: '/images/og-default.webp', width: 1200, height: 630, alt: 'Gatecode Technologies' }],
    title: 'Web & Software Development Portfolio | Gatecode Tech',
    description: 'Explore the Gatecode Technologies portfolio showcasing custom web development, mobile app engineering, UI/UX design, and digital marketing success stories.',
    url: 'https://www.gatecode.in/portfolio',
    siteName: 'Gatecode Technologies',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    images: ['/images/og-default.webp'],
    card: 'summary_large_image',
    title: 'Web & Software Development Portfolio | Gatecode Tech',
    description: 'Explore the Gatecode Technologies portfolio showcasing custom web development, mobile app engineering, and UI/UX design.',
  },
};

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Portfolio', href: '/portfolio' },
];

const faqs = [
  {
    question: 'What types of projects are included in the Gatecode Technologies portfolio?',
    answer:
      'Our portfolio features custom software development, Next.js web applications, mobile apps (iOS & Android), e-commerce stores, UI/UX design systems, and digital marketing projects.',
  },
  {
    question: 'Can Gatecode Technologies build custom web or mobile applications similar to portfolio projects?',
    answer:
      'Yes! We customize solutions based on your business requirements, offering full-stack development, UI/UX prototyping, and ongoing maintenance.',
  },
];

export default function Portfolio() {
  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Gatecode Technologies Web & Software Development Portfolio',
    description: 'Showcase of web development, mobile apps, software engineering, and UI/UX design projects by Gatecode Technologies.',
    itemListElement: WORK.map((work, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: work.name,
      url: work.story ? `https://www.gatecode.in/case-study/${work.slug}` : 'https://www.gatecode.in/portfolio',
    })),
  };


  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <JsonLd data={breadcrumbLd(crumbs)} />
      <Shell
        chapter="Portfolio"
        hero={
          <PageHero
            variant="center"
            shape="grid"
            crumbs={crumbs}
            eyebrow="Portfolio · selected work"
            title="Our portfolio"
            lead="Websites, apps, software and design work we have delivered for businesses in India and abroad."
            primary={{ label: 'Start a project', href: '/get-started' }}
            secondary={{ label: 'Read case studies', href: '/case-study' }}
          />
        }
        after={
          <>
            <Faq id="faq" index="02" tone="ink" chapter="FAQ" eyebrow="Questions, answered" title="About our portfolio" items={faqs} />
            <FlowContact index="03" title="Like what you see?" />
          </>
        }
      >
        <WorkGrid work={WORK} services={SERVICES} />
      </Shell>
    </>
  );
}

