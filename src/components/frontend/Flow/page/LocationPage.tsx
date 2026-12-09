import FlowContact from '../FlowContact';
import { CITIES, type CityDoc } from '@/content/locations';
import { Faq, FlowChrome, Intro, Lines, Offer, PageHero, Related, Steps, Why, pad, type Tone } from './kit';
import { JsonLd, abs, breadcrumbLd, serviceLd } from './seo';

const IND = ['grid', 'sticky', 'rows', 'grid', 'sticky'] as const;
const STEPS = ['timeline', 'rail', 'cards', 'timeline', 'rail'] as const;

/** One city page under /locations. Layout varies per city. */
export default function LocationPage({ city }: { city: CityDoc }) {
  const i = Math.max(0, CITIES.findIndex((c) => c.slug === city.slug));
  const path = `/locations/${city.slug}`;
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Locations', href: '/locations' },
    { name: city.name, href: path },
  ];
  let k = 0;
  const next = (): { index: string; tone: Tone } => {
    const n = k++;
    return { index: pad(n + 1), tone: n % 2 ? 'ink' : 'paper' };
  };
  // Named clients (only added with their permission) go at the end of the overview.
  const clients = city.clients ?? [];
  const introParas = clients.length
    ? [
        ...city.intro.paras,
        `Businesses we work with in ${city.name} include ${
          clients.length > 1 ? `${clients.slice(0, -1).join(', ')} and ${clients[clients.length - 1]}` : clients[0]
        }.`,
      ]
    : city.intro.paras;
  const others = CITIES.filter((c) => c.slug !== city.slug).map((c) => ({ label: c.name, href: `/locations/${c.slug}` }));

  const servicesLd = serviceLd({
    name: `Software, web and app development in ${city.name}`,
    description: city.meta.description,
    path,
    serviceType: 'Software Development',
    areas: [city.name],
  });

  return (
    <div className="flow flow--page" data-tone="ink">
      <JsonLd data={breadcrumbLd(crumbs)} />
      <JsonLd data={servicesLd} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: city.meta.title,
          url: abs(path),
          about: { '@id': abs('/#organization') },
          spatialCoverage: { '@type': 'City', name: city.name, containedInPlace: { '@type': 'State', name: city.region.split(' · ')[0] } },
        }}
      />
      <FlowChrome />

      <PageHero
        variant={i % 2 ? 'center' : 'plate'}
        shape={city.shape}
        crumbs={crumbs}
        eyebrow={city.hero.eyebrow}
        title={city.hero.title}
        lead={city.hero.lead}
        plateLabel={`${city.name} · ${city.region}`}
        primary={{ label: city.isHq ? 'Visit or call us' : `Book a call`, href: '#contact' }}
        secondary={{ label: 'What we build', href: '#services' }}
        included={
          i % 2
            ? undefined
            : { title: `In ${city.name}`, items: city.services.items.map((s) => ({ label: s.title, href: '#services' })) }
        }
      />

      <Intro variant="statement" id="overview" {...next()} chapter={city.name} eyebrow={`${city.name} · overview`} title={city.intro.title} paras={introParas} />

      <Lines
        id="services"
        {...next()}
        chapter="Services"
        eyebrow={`Services in ${city.name}`}
        title={city.services.title}
        sub={city.services.sub}
        rows={city.services.items.map((s) => ({ title: s.title, desc: s.desc, points: s.points, href: s.href }))}
      />

      <Offer
        variant={IND[i % IND.length]}
        id="industries"
        {...next()}
        chapter="Industries"
        eyebrow="Industries"
        title={city.industries.title}
        sub={city.industries.sub}
        items={city.industries.items}
        shape={city.shape}
      />

      <Why
        variant={i % 2 ? 'check' : 'statements'}
        id="meet"
        {...next()}
        chapter={city.isHq ? 'Visit us' : 'Meet us'}
        eyebrow={city.isHq ? 'Visit us' : `Meeting in ${city.name}`}
        title={city.meet.title}
        paras={city.meet.paras}
        listTitle={city.meet.listTitle}
        list={city.meet.list}
      />

      <Steps variant={STEPS[i % STEPS.length]} id="process" {...next()} chapter="Process" eyebrow="Process" title={city.steps.title} steps={city.steps.items} />

      <Faq id="faq" {...next()} chapter="FAQ" eyebrow="Questions, answered" title={`${city.name} questions`} items={city.faqs} />

      <Related
        id="related"
        {...next()}
        chapter="Keep exploring"
        eyebrow="Keep exploring"
        title="Services and other cities"
        links={[
          { label: 'Software development', href: '/services/software-development', note: 'Custom software, CRM & ERP' },
          { label: 'Web development', href: '/services/web-development', note: 'Websites and web apps' },
          { label: 'Mobile app development', href: '/services/mobile-app-development', note: 'Android and iOS' },
          { label: 'All locations', href: '/locations', note: 'Where we work' },
        ]}
        places={others}
      />

      <FlowContact index={pad(k + 1)} title={`Let's talk about your ${city.name} project.`} />
    </div>
  );
}
