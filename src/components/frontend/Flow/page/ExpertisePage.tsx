import type { ReactNode } from 'react';
import FlowContact from '../FlowContact';
import { CITY_LINKS } from '@/content/places';
import { EXPERTISE, type ExpertiseDoc } from '@/content/expertise';
import { Faq, FlowChrome, Intro, MediaCards, Offer, PageHero, Related, Stack, VideoSteps, pad, type Tone } from './kit';
import { JsonLd, abs, breadcrumbLd, serviceLd } from './seo';

const OFFER = ['grid', 'rows', 'sticky', 'track', 'rows', 'grid', 'sticky'] as const;

/** One /expertise/* ("hire …") page. Layout varies by page so no two look alike. */
export default function ExpertisePage({ doc }: { doc: ExpertiseDoc }) {
  const i = Math.max(0, EXPERTISE.findIndex((d) => d.slug === doc.slug));
  const path = `/expertise/${doc.slug}`;
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: doc.name, href: path },
  ];
  const tones: Tone[] = ['paper', 'ink'];
  let k = 0;
  const next = () => {
    const n = k++;
    return { index: pad(n + 1), tone: tones[n % 2] };
  };

  const blocks: ReactNode[] = [];
  const intro = next();
  blocks.push(
    <Intro
      key="intro"
      variant="statement"
      id="overview"
      {...intro}
      chapter="Overview"
      eyebrow={`Hire ${doc.name.toLowerCase()}`}
      title="What our team does for you"
      paras={[doc.intro]}
    />,
  );
  const offer = next();
  blocks.push(
    <Offer
      key="offer"
      variant={OFFER[i % OFFER.length]}
      id="offer"
      {...offer}
      chapter="What we offer"
      eyebrow="What we offer"
      title={`${doc.offer.length} ways we can help`}
      items={doc.offer}
      shape={doc.shape}
    />,
  );
  const why = next();
  blocks.push(
    <MediaCards
      key="why"
      id="why"
      {...why}
      chapter="Why choose us"
      eyebrow="Why choose us"
      title="Why teams hire from Gatecode"
      sub={doc.why.sub}
      items={doc.why.items.map((w) => ({ title: w.title, image: { src: w.image, alt: `${w.title} - Gatecode Technologies` } }))}
    />,
  );
  const processBlock = (t: { index: string; tone: Tone }) => (
    <VideoSteps
      key="process"
      id="process"
      {...t}
      chapter="Process"
      eyebrow="Our process"
      title="Six stages, start to finish"
      sub={doc.process.ld.description.replace(/^Watch our /, 'Our ').replace(/ at Gatecode Technologies\.?$/, '.')}
      steps={doc.process.steps}
      video={doc.process.video}
      poster={doc.process.poster}
    />
  );
  const stackBlock = (t: { index: string; tone: Tone }) => (
    <Stack
      key="stack"
      id="tools"
      {...t}
      chapter="Tools"
      eyebrow="Technologies we use"
      title="The tools behind the work"
      groups={doc.tech}
    />
  );
  // alternate the order of process and tools between pages
  for (const make of i % 2 ? [stackBlock, processBlock] : [processBlock, stackBlock]) blocks.push(make(next()));

  const faq = next();
  blocks.push(
    <Faq key="faq" id="faq" {...faq} chapter="FAQ" eyebrow="Questions, answered" title={`Hiring ${doc.name.toLowerCase()}`} items={doc.faqs} />,
  );
  const others = EXPERTISE.filter((d) => d.slug !== doc.slug)
    .slice(0, 6)
    .map((d) => ({ label: `Hire ${d.name.toLowerCase()}`, href: `/expertise/${d.slug}` }));
  const rel = next();
  blocks.push(
    <Related
      key="related"
      id="related"
      {...rel}
      chapter="Keep exploring"
      eyebrow="Keep exploring"
      title="Related services and teams"
      links={[...doc.related, { label: 'Case studies', href: '/case-study', note: 'Work we have delivered' }, ...others.slice(0, 3)]}
      places={CITY_LINKS}
    />,
  );

  return (
    <div className="flow flow--page" data-tone="ink">
      <JsonLd data={breadcrumbLd(crumbs)} />
      <JsonLd
        data={serviceLd({
          name: doc.service.name,
          description: doc.service.description,
          path,
          serviceType: doc.service.type,
        })}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'VideoObject',
          ...doc.process.ld,
          embedUrl: abs(path),
        }}
      />
      <FlowChrome />

      <PageHero
        variant={i % 2 ? 'center' : 'plate'}
        shape={doc.shape}
        crumbs={crumbs}
        eyebrow={`Hire ${doc.name.toLowerCase()} · India`}
        title={doc.hero.title}
        lead={doc.hero.lead}
        plateLabel={doc.name}
        primary={{ label: 'Get free consultation', href: '/contact' }}
        secondary={{ label: 'What we offer', href: '#offer' }}
        included={i % 2 ? undefined : { title: 'What we offer', items: doc.offer.slice(0, 6).map((o) => ({ label: o.title, href: '#offer' })) }}
      />

      {blocks}

      <FlowContact index={pad(k + 1)} title={`Ready to hire ${doc.name.toLowerCase()}?`} />
    </div>
  );
}
