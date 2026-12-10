// @ts-nocheck
import type { Metadata } from 'next';
import CaseStudyComponent from '@/components/frontend/CaseStudy/CaseStudy';
import FlowContact from '@/components/frontend/Flow/FlowContact';
import { Faq, PageHero } from '@/components/frontend/Flow/page/kit';
import { JsonLd, breadcrumbLd } from '@/components/frontend/Flow/page/seo';
import Shell from '@/components/frontend/Flow/page/Shell';
import connectDB from '@/lib/db';
import CaseStudyModel from '@/models/CaseStudy';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'IT Case Studies & Client Success Stories | Gatecode Technologies',
  description: 'Explore software development case studies, IT success stories, and custom web & mobile app engineering solutions delivered by Gatecode Technologies.',
  keywords: [
    'DAMRU BY NAMO',
    'ECO-BIN',
    'COCOFINA SUGAR',
    'online ordering platform',
    'E-Commerce Website',
    'environmental cleaning services',
    'it case studies',
    'software development case studies',
    'web development success stories',
    'client success stories',
    'case study portfolio',
    'Software Engineering Case Studies & Success Stories',
    'Custom Web and Mobile App Case Studies',
    'Digital Transformation Client Success Stories',
    'Enterprise IT Solutions Case Studies',
    'Gatecode Technologies Case Studies',
    'e commerce website development case study',
    'custom software development case studies',
    'SaaS product development case study',
    'BPO & process automation case study',
    'mobile app UI UX design case study'
  ],
  alternates: {
    canonical: 'https://www.gatecode.in/case-study',
  },
  openGraph: {
    images: [{ url: '/images/og-default.webp', width: 1200, height: 630, alt: 'Gatecode Technologies' }],
    title: 'IT Case Studies & Client Success Stories | Gatecode Technologies',
    description: 'Explore software development case studies, IT success stories, and custom web & mobile app engineering solutions delivered by Gatecode Technologies.',
    url: 'https://www.gatecode.in/case-study',
    siteName: 'Gatecode Technologies',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    images: ['/images/og-default.webp'],
    card: 'summary_large_image',
    title: 'IT Case Studies & Client Success Stories | Gatecode Technologies',
    description: 'Explore software development case studies, IT success stories, and custom web & mobile app engineering solutions.',
  },
};


function plain(data: any) {
  return JSON.parse(JSON.stringify(data));
}

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Case Studies', href: '/case-study' },
];

const faqs = [
  {
    question: 'What industries do Gatecode Technologies case studies cover?',
    answer:
      'Our case studies cover custom software engineering, e-commerce web development, mobile apps, SaaS platforms, healthcare, fintech, environmental services, and BPO process automation.',
  },
  {
    question: 'How does Gatecode Technologies deliver measurable results in case studies?',
    answer:
      'We apply agile sprint engineering, Core Web Vitals optimization, cloud microservices, and user-centric UI/UX design to deliver verified traffic growth and operational savings.',
  },
];

export default async function CaseStudyPage() {
  // If the database is unreachable, still render the page (with no studies) instead of an error.
  let studies = [];
  try {
    await connectDB();
    studies = await CaseStudyModel.find({ isActive: true }).sort({ order: 1 }).lean();
  } catch (error) {
    console.error('case studies: database unavailable', error);
  }

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Gatecode Technologies Software Engineering Case Studies',
    description: 'Collection of IT case studies, web development success stories, and custom software engineering projects by Gatecode Technologies.',
    itemListElement: (studies || []).map((study: any, index: number) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: study.title || `Case Study ${index + 1}`,
      url: `https://www.gatecode.in/case-study/${study.slug || ''}`,
    })),
  };


  return (
    <>
      <JsonLd data={breadcrumbLd(crumbs)} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <Shell
        chapter="Case studies"
        hero={
          <PageHero
            variant="center"
            shape="chart"
            crumbs={crumbs}
            eyebrow="Case studies · real projects"
            title="Case studies"
            lead="Explore how Gatecode Technologies Pvt. Ltd. helps businesses overcome challenges and achieve measurable results through innovative solutions."
            primary={{ label: 'Start a project', href: '/get-started' }}
            secondary={{ label: 'Visit our portfolio', href: '/portfolio' }}
          />
        }
        after={
          <>
            <Faq id="faq" index="02" tone="ink" chapter="FAQ" eyebrow="Questions, answered" title="About our case studies" items={faqs} />
            <FlowContact index="03" title="Want results like these?" />
          </>
        }
      >
        <CaseStudyComponent studies={plain(studies)} hideHero />
      </Shell>
    </>
  );
}

