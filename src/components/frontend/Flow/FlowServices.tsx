import Image from 'next/image';
import Link from 'next/link';
import { Arrow, Eyebrow, Words, type CSSVars } from './parts';
import SmokeField from './SmokeField';
import ServicesRail from './ServicesRail';
import './Services.css';

const services = [
  {
    title: 'Web Development',
    link: '/services/web-development',
    image: '/images/pexels-mizunokozuki-12899156.webp',
    alt: 'Professional website development services and coding',
    desc: 'Custom software, cloud infrastructure, web & app development built around your business.',
    tags: ['Websites', 'Web apps', 'Cloud'],
  },
  {
    title: 'BPO Services',
    link: '/services/bpo-services',
    image: '/images/pexels-yankrukov-8867427.webp',
    alt: 'Professional BPO and customer support services',
    desc: 'Customer support, back-office and call center operations that scale with you.',
    tags: ['Customer support', 'Back office', 'Call center'],
  },
  {
    title: 'Accounting',
    link: '/services/accounting',
    image: '/images/pexels-leeloothefirst-7247404.webp',
    alt: 'Business accounting and financial management services',
    desc: 'Bookkeeping, payroll and financial reporting handled by certified professionals.',
    tags: ['Bookkeeping', 'Payroll', 'Reporting'],
  },
  {
    title: 'Data Management',
    link: '/services/data-management',
    image: '/images/Data management.webp',
    alt: 'Professional data management and business analytics services',
    desc: 'Accurate, secure and high-volume data processing with rapid turnaround.',
    tags: ['Data entry', 'Processing', 'Analysis'],
  },
  {
    title: 'Digital Marketing',
    link: '/services/digital-marketing',
    image: '/images/Digital marketing .webp',
    alt: 'Digital marketing services for business growth',
    desc: 'SEO, social media, paid ads and content strategies that drive measurable growth.',
    tags: ['SEO', 'Social media', 'Paid ads'],
  },
];

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * Services: a full-screen dark scene, pinned while you scroll.
 * Step 0 is the heading; steps 1–5 are one service each. The engine sets
 * `--p` (0–1) and `--step`/`data-step`; the particles morph per step and
 * CSS rolls the service text in and out. Below 900px (and without JS) it
 * becomes a plain stacked list.
 */
export default function FlowServices() {
  const steps = services.length + 1;
  return (
    <section
      className="fl-sx"
      id="services"
      data-zone="ink"
      data-chapter="Services"
      data-scene="pin"
      data-steps={steps}
      aria-labelledby="fl-sx-title"
      style={{ '--n': services.length, '--steps': steps } as CSSVars}
    >
      <div className="fl-sx__stage">
        <div className="fl-sx__field" aria-hidden="true">
          <SmokeField
            shapes={['core', 'browser', 'hub', 'chart', 'data', 'growth']}
            count={80000}
            className="fl-sx__canvas"
          />
        </div>

        <div className="fl-sx__inner fl-wrap">
          <header className="fl-sx__head">
            <Eyebrow index="03">Our services</Eyebrow>
            <h2 id="fl-sx-title" className="fl-sx__title" data-reveal="words">
              <Words text="Nine service lines, one trusted partner." accent={[0, 1, 2]} />
            </h2>
            <p className="fl-sx__sub">
              Scroll through the five clients ask for most, or{' '}
              <Link href="/services" className="fl-sx__all">
                see all nine
              </Link>
              .
            </p>
          </header>

          <ol className="fl-sx__list">
            {services.map((s, i) => (
              <li key={s.title} className="fl-sx__item" style={{ '--i': i + 1 } as CSSVars}>
                <div className="fl-sx__num" aria-hidden="true">
                  {pad(i + 1)}
                </div>
                <h3 className="fl-sx__name">
                  <span className="fl-sx__mask">
                    <span>{s.title}</span>
                  </span>
                </h3>
                <div className="fl-sx__media">
                  <Image src={s.image} alt={s.alt} title={s.alt} fill sizes="(max-width: 900px) 92vw, 1px" className="fl-cover" />
                </div>
                <p className="fl-sx__desc">{s.desc}</p>
                <ul className="fl-sx__tags">
                  {s.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <Link href={s.link} className="fl-sx__cta" data-cursor="Explore">
                  Explore {s.title}
                  <Arrow className="fl-sx__arrow" />
                </Link>
              </li>
            ))}
          </ol>

          <ServicesRail names={services.map((s) => s.title)} />
        </div>
      </div>
    </section>
  );
}
