import Image from 'next/image';
import Link from 'next/link';
import { Arrow, Eyebrow, Words, type CSSVars } from './parts';
import SmokeField from './SmokeField';

const services = [
  {
    title: 'Web Development',
    link: '/services/web-development',
    image: '/images/pexels-mizunokozuki-12899156.webp',
    alt: 'Professional website development services and coding',
    desc: 'Custom software, cloud infrastructure, web & app development tailored to your business.',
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

/**
 * Pinned service index: the list on the left, a cross-fading image plate on
 * the right. The engine sets `--step` (0–4); CSS does the cross-fade.
 */
export default function FlowServices() {
  return (
    <section
      className="fl-services"
      id="services"
      data-zone="paper"
      data-chapter="Services"
      data-scene="pin"
      data-steps={services.length}
      aria-labelledby="fl-services-title"
    >
      <div className="fl-services__stage fl-wrap">
        <header className="fl-services__head">
          <Eyebrow index="03">Our services</Eyebrow>
          <h2 id="fl-services-title" className="fl-h2" data-reveal="words">
            <Words text="Five service lines, one trusted partner." accent={[0, 1, 2]} />
          </h2>
          <p className="fl-services__sub" data-reveal style={{ '--d': 120 } as CSSVars}>
            Choose what you need — or let us run it all.
          </p>
        </header>

        <div className="fl-services__body">
          <ol className="fl-services__list">
            {services.map((s, i) => (
              <li key={s.title} className="fl-svc" style={{ '--i': i } as CSSVars}>
                <Link href={s.link} className="fl-svc__link" data-cursor="Explore">
                  <span className="fl-svc__num">0{i + 1}</span>
                  <span className="fl-svc__title">{s.title}</span>
                  <Arrow className="fl-svc__arrow" />
                </Link>
                <div className="fl-svc__mobile-media">
                  <Image src={s.image} alt={s.alt} fill sizes="(max-width: 900px) 92vw, 1px" className="fl-cover" />
                </div>
                <p className="fl-svc__mobile-desc">{s.desc}</p>
              </li>
            ))}
          </ol>

          <div className="fl-services__plate" aria-hidden="true">
            <div className="fl-services__counter">
              <span className="fl-odometer">
                <span className="fl-odometer__track">
                  {services.map((_, i) => (
                    <span key={i}>0{i + 1}</span>
                  ))}
                </span>
              </span>
              <span>/ 0{services.length}</span>
            </div>
            <div className="fl-services__frame fl-smoke">
              {/* shown only if WebGL is unavailable */}
              {services.map((s, i) => (
                <div key={s.title} className="fl-services__img" style={{ '--i': i } as CSSVars}>
                  <Image src={s.image} alt="" fill sizes="(max-width: 900px) 1px, 46vw" className="fl-cover" />
                </div>
              ))}
              <SmokeField
                shapes={['browser', 'hub', 'chart', 'data', 'growth']}
                count={70000}
                className="fl-smoke__canvas"
              />
              <span className="fl-smoke__corner fl-smoke__corner--tl" />
              <span className="fl-smoke__corner fl-smoke__corner--tr" />
              <span className="fl-smoke__corner fl-smoke__corner--br" />
              <div className="fl-smoke__label">
                <span className="fl-smoke__dot" />
                <span className="fl-smoke__count">
                  <span className="fl-odometer">
                    <span className="fl-odometer__track">
                      {services.map((_, i) => (
                        <span key={i}>0{i + 1}</span>
                      ))}
                    </span>
                  </span>
                  &nbsp;/ 0{services.length}
                </span>
                <span className="fl-smoke__names">
                  {services.map((s, i) => (
                    <span key={s.title} style={{ '--i': i } as CSSVars}>
                      {s.title}
                    </span>
                  ))}
                </span>
              </div>
            </div>
            <div className="fl-services__captions">
              {services.map((s, i) => (
                <div key={s.title} className="fl-services__caption" style={{ '--i': i } as CSSVars}>
                  <p>{s.desc}</p>
                  <ul>
                    {s.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
