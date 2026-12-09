import type { ReactNode } from 'react';
import { getServiceFaqs } from '@/components/frontend/FAQSection/serviceFaqs';
import { SERVICE_DOCS, type ServiceDoc } from '@/content/services';
import { CITY_LINKS } from '@/content/places';
import FlowContact from '../FlowContact';
import { Faq, FlowChrome, Industries, Intro, Offer, PageHero, Related, Steps, Why, pad, type LinkItem, type Tone } from './kit';
import { JsonLd, breadcrumbLd, serviceLd } from './seo';

const HERO = ['plate', 'center', 'frame'] as const;
const INTRO = ['statement', 'split'] as const;
const OFFER = ['grid', 'rows', 'sticky', 'track'] as const;
const WHY = ['check', 'statements'] as const;
const STEPS = ['rail', 'timeline', 'cards'] as const;
const IND = ['mosaic', 'marquee'] as const;

const lineDoc = (line: string) => SERVICE_DOCS.find((d) => d.slug === line)!;
const href = (d: ServiceDoc) => `/services/${d.slug}`;

/** Related pages: parent, siblings, then neighbouring service lines. */
function relatedFor(doc: ServiceDoc): LinkItem[] {
  const isLine = doc.slug === doc.line;
  const out: LinkItem[] = [];
  const add = (d: ServiceDoc, note: string) => {
    if (d.slug !== doc.slug && !out.some((o) => o.href === href(d))) out.push({ label: d.name, href: href(d), note });
  };
  if (!isLine) add(lineDoc(doc.line), 'Overview of the service line');
  SERVICE_DOCS.filter((d) => d.line === doc.line && d.slug !== d.line).forEach((d) => add(d, lineDoc(doc.line).name));
  const lines = SERVICE_DOCS.filter((d) => d.slug === d.line);
  const at = lines.findIndex((l) => l.line === doc.line);
  for (let k = 1; out.length < 8 && k < lines.length; k++) add(lines[(at + k) % lines.length], 'Related service line');
  return out.slice(0, isLine ? 8 : 4);
}

/**
 * One service page. The copy comes from `content/services.ts`; the layout of
 * every block is chosen per page, so neighbouring pages never look the same.
 */
export default function ServicePage({
  doc,
  faqs,
  extra,
}: {
  doc: ServiceDoc;
  /** Replaces the shared FAQ list (used by pages with their own FAQ data). */
  faqs?: { question: string; answer: string }[];
  /** Extra blocks placed after the process; each gets its own tone and number. */
  extra?: ((p: { tone: Tone; index: string }) => ReactNode)[];
}) {
  const i = SERVICE_DOCS.indexOf(doc);
  const isLine = doc.slug === doc.line;
  const line = lineDoc(doc.line);
  const path = href(doc);

  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    ...(isLine ? [] : [{ name: line.name, href: href(line) }]),
    { name: doc.name, href: path },
  ];

  const v = {
    hero: HERO[i % 3],
    intro: INTRO[(i >> 1) % 2],
    offer: OFFER[(i * 3 + 1) % 4],
    why: WHY[(i >> 2) % 2],
    steps: STEPS[(i + 2) % 3],
    ind: IND[(i >> 1) % 2],
    whyFirst: i % 4 !== 3,
  };
  const altTones = i % 2 === 1;
  const tone = (k: number): Tone => (altTones ? (k % 2 ? 'paper' : 'ink') : k % 2 ? 'ink' : 'paper');
  const idx = (k: number) => pad(k + 1);

  const faqList = faqs ?? (doc.faq ? getServiceFaqs(doc.faq) : []);

  const blocks: ((k: number) => ReactNode)[] = [
    (k) => (
      <Intro
        key="intro"
        id="overview"
        index={idx(k)}
        tone={tone(k)}
        chapter="Overview"
        eyebrow="Overview"
        title={`About our ${doc.phrase} services`}
        variant={v.intro}
        paras={doc.about}
        image={{ src: doc.hero.image, alt: `${doc.name} services at Gatecode Technologies` }}
      />
    ),
    (k) => (
      <Offer
        key="offer"
        id="offer"
        index={idx(k)}
        tone={tone(k)}
        chapter="What we offer"
        eyebrow="What we offer"
        title={doc.offer.title}
        sub={doc.offer.sub}
        note={doc.offer.note}
        items={doc.offer.items}
        variant={v.offer}
        shape={line.shape === doc.shape ? 'core' : line.shape}
      />
    ),
  ];
  const why = (k: number) => (
    <Why
      key="why"
      id="why-us"
      index={idx(k)}
      tone={tone(k)}
      chapter="Why Gatecode"
      eyebrow="Why Gatecode"
      title={doc.why.title}
      paras={doc.why.paras}
      listTitle={doc.why.listTitle}
      list={doc.why.list}
      image={doc.why.image}
      variant={v.why}
    />
  );
  const steps = (k: number) => (
    <Steps
      key="process"
      id="process"
      index={idx(k)}
      tone={tone(k)}
      chapter="Process"
      eyebrow="How we work"
      title={doc.process.title}
      sub={doc.process.sub}
      steps={doc.process.steps}
      variant={v.steps}
    />
  );
  if (v.whyFirst) blocks.push(why, steps);
  else blocks.push(steps, why);
  extra?.forEach((render) => blocks.push((k) => render({ tone: tone(k), index: idx(k) })));
  blocks.push((k) => (
    <Industries
      key="industries"
      id="industries"
      index={idx(k)}
      tone={tone(k)}
      chapter="Industries"
      eyebrow="Industries"
      title={doc.industries.title}
      items={doc.industries.items}
      images={doc.industries.images}
      variant={v.ind}
    />
  ));
  if (faqList.length)
    blocks.push((k) => (
      <Faq key="faq" id="faq" index={idx(k)} tone={tone(k)} chapter="FAQ" eyebrow="Questions, answered" title={`${doc.name} FAQs`} items={faqList} />
    ));
  blocks.push((k) => (
    <Related
      key="related"
      id="related"
      index={idx(k)}
      tone={tone(k)}
      chapter="Keep exploring"
      eyebrow="Keep exploring"
      title={isLine ? `Everything in ${doc.name.toLowerCase().startsWith('bpo') ? 'BPO' : doc.phrase}` : 'Related services'}
      links={relatedFor(doc)}
      places={CITY_LINKS}
    />
  ));

  const rendered = blocks.map((b, k) => b(k));
  const k = blocks.length;

  return (
    <div className="flow flow--page" data-tone="ink">
      <JsonLd data={breadcrumbLd(crumbs)} />
      <JsonLd data={serviceLd({ name: doc.hero.title, description: doc.hero.lead, path, serviceType: doc.name })} />
      <FlowChrome />
      <PageHero
        variant={v.hero}
        crumbs={crumbs}
        eyebrow={isLine ? 'Jaipur · serving businesses across India' : `${line.name} · Jaipur & across India`}
        title={doc.hero.title}
        lead={doc.hero.lead}
        shape={doc.shape}
        image={{ src: doc.hero.image, alt: `${doc.name} services by Gatecode Technologies` }}
        plateLabel={doc.name}
        included={{
          title: "What's included",
          items: doc.offer.items.map((it) => ({ label: it.title, href: '#offer' })),
        }}
        primary={{ label: 'Get free consultation', href: '/contact' }}
        secondary={{ label: 'See our work', href: '/case-study' }}
      />
      {rendered}
      <FlowContact index={pad(k + 1)} eyebrow="Start a project" title={`Let's talk about your ${doc.phrase} needs.`} />
    </div>
  );
}
