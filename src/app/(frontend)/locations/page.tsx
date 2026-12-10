import type { Metadata } from 'next';
import FlowContact from '@/components/frontend/Flow/FlowContact';
import { Directory, Faq, FlowChrome, Intro, PageHero, Related, Steps, Why } from '@/components/frontend/Flow/page/kit';
import { JsonLd, abs, breadcrumbLd } from '@/components/frontend/Flow/page/seo';
import { CITIES } from '@/content/locations';

const title = 'Locations | Software & IT Services Across India | Gatecode';
const description =
  'Gatecode Technologies builds software, websites and apps for businesses across India from its office in Jaipur — with in-person meetings in Delhi, Gurugram, Mumbai, Pune and across Rajasthan.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: '/locations' },
  openGraph: {
    title,
    description,
    url: 'https://www.gatecode.in/locations',
    siteName: 'Gatecode Technologies',
    locale: 'en_IN',
    type: 'website',
    images: [{ url: '/images/og-default.webp', width: 1200, height: 630, alt: 'Gatecode Technologies' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/images/og-default.webp'] },
};

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Locations', href: '/locations' },
];

const faqs = [
  {
    question: 'Where is Gatecode Technologies based?',
    answer: 'Our office and team are in Mansarovar, Jaipur, Rajasthan. We work with clients across India from there.',
  },
  {
    question: 'Do you have offices in other cities?',
    answer:
      'No — one office, in Jaipur. For clients in other cities we work over video calls and a shared project board, travel for workshops, reviews and launches, and can station team members on-site for longer engagements.',
  },
  {
    question: 'Can you meet us in person if we are not in Jaipur?',
    answer:
      'Yes. We regularly travel for kick-off workshops and key reviews. Delhi and Gurugram are a short trip by road or air; Mumbai and Pune are under two hours by direct flight.',
  },
  {
    question: 'Do you work with businesses in cities not listed here?',
    answer:
      'Yes. We work with clients all over India — including Nagpur, Ahmedabad, Bengaluru, Hyderabad and Chandigarh — and across Rajasthan, in Jodhpur, Udaipur, Kota and Ajmer. [Contact us](/contact) to discuss your project.',
  },
];

const placesLd = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Gatecode Technologies locations',
  url: abs('/locations'),
  about: { '@id': abs('/#organization') },
  mainEntity: {
    '@type': 'ItemList',
    itemListElement: CITIES.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, url: abs(`/locations/${c.slug}`) })),
  },
};

export default function Locations() {
  return (
    <div className="flow flow--page" data-tone="ink">
      <JsonLd data={breadcrumbLd(crumbs)} />
      <JsonLd data={placesLd} />
      <FlowChrome />

      <PageHero
        variant="center"
        shape="pin"
        crumbs={crumbs}
        eyebrow="Locations · Jaipur to all of India"
        title="One team in Jaipur, working across India"
        lead="We build software, websites and apps for businesses all over India from our office in Jaipur — and we are a call away for meetings, workshops and on-site work in your city."
        primary={{ label: 'Talk to us', href: '#contact' }}
        secondary={{ label: 'See cities', href: '#cities' }}
        included={{ title: 'Cities', items: CITIES.map((c) => ({ label: c.name, href: `/locations/${c.slug}` })) }}
      />

      <Directory
        id="cities"
        index="01"
        tone="paper"
        chapter="Cities"
        eyebrow="Where we work"
        title="Cities we serve"
        sub="Each city page covers the industries we build for there and how we work with local teams."
        groups={CITIES.map((c) => ({
          title: c.name,
          href: `/locations/${c.slug}`,
          desc: c.hero.lead,
          links: c.services.items.map((s) => ({ label: s.title, href: s.href })),
        }))}
      />

      <Intro
        variant="statement"
        id="model"
        index="02"
        tone="ink"
        chapter="How it works"
        eyebrow="How it works"
        title="Remote by default. In person when it matters."
        paras={[
          'Most of our projects run the same way wherever the client is: a fixed scope, a shared project board, a demo every two weeks and one person who answers your calls. That is what makes a Jaipur team work for a business in Mumbai or Gurugram.',
          'What changes is how often we are in the room. We travel for discovery workshops, important reviews and launches, and for longer engagements we can station team members in your city. Our engineering stays in Jaipur, which keeps costs sensible.',
        ]}
      />

      <Why
        variant="check"
        id="everywhere"
        index="03"
        tone="paper"
        chapter="Across India"
        eyebrow="Across India"
        title="Not on the list? We still work with you."
        paras={[
          'The city pages above are where we work most often. We also work with businesses across Rajasthan — Jodhpur, Udaipur, Kota, Ajmer and Bikaner — and in cities such as Nagpur, Ahmedabad, Bengaluru, Hyderabad and Chandigarh.',
        ]}
        listTitle="Wherever you are, you get"
        list={[
          'A free first consultation by phone or video',
          'A written scope and fixed quote',
          'Sprint demos and a shared project board',
          'In-person meetings for key milestones',
          'Support after launch',
        ]}
      />

      <Steps
        variant="cards"
        id="process"
        index="04"
        tone="ink"
        chapter="Process"
        eyebrow="Process"
        title="Starting a project from another city"
        steps={[
          { title: 'Call or message', desc: 'Phone, WhatsApp or the form below. We reply within one business day.' },
          { title: 'Discovery', desc: 'A video call — or a visit for larger projects — to understand the work.' },
          { title: 'Proposal', desc: 'Scope, timeline and a fixed quote in writing.' },
          { title: 'Build', desc: 'Two-week sprints with a demo at the end of each.' },
          { title: 'Launch', desc: 'Go-live, training and ongoing support.' },
        ]}
      />

      <Faq id="faq" index="05" tone="paper" chapter="FAQ" eyebrow="Questions, answered" title="Working with us from your city" items={faqs} />

      <Related
        id="related"
        index="06"
        tone="ink"
        chapter="Keep exploring"
        eyebrow="Keep exploring"
        title="What we do"
        links={[
          { label: 'All services', href: '/services', note: 'Every service line' },
          { label: 'Software development', href: '/services/software-development', note: 'Custom software, CRM & ERP' },
          { label: 'Engagement process', href: '/engagement-process', note: 'How projects run' },
          { label: 'Contact', href: '/contact', note: 'Phone, email and address' },
        ]}
      />

      <FlowContact index="07" title="Wherever you are, let's talk." />
    </div>
  );
}
