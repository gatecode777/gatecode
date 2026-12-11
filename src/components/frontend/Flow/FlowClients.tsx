import Image from 'next/image';
import { Eyebrow, Words, type CSSVars } from './parts';

const logos = [
  { src: '/images/client-logo-1.webp', w: 1254, h: 1254, alt: 'Gatexpay Client Logo - Gatecode Technologies', href: 'https://gatexpay.in/' },
  { src: '/images/Cars24 new logo.svg', w: 175, h: 36, alt: 'CARS24 Partnership Logo - Gatecode Technologies', href: null, svg: true },
  { src: '/images/client-logo-7.webp', w: 260, h: 260, alt: 'Cocofina Sugar Brand Client Logo - Gatecode Technologies', href: 'https://cocofinasugar.com/' },
  { src: '/images/client-logo-4.webp', w: 1289, h: 949, alt: 'Ecobin UAE Client Logo - Gatecode Technologies', href: 'https://ecobinuae.com/' },
  { src: '/images/rmax.webp', w: 135, h: 61, alt: 'Rmax Solutions Partnership Logo - Gatecode Technologies', href: null },
  { src: '/images/client-logo-5.webp', w: 1563, h: 1563, alt: 'Destoura Client Logo - Gatecode Technologies', href: 'https://destoura.com/' },
  { src: '/images/client-logo-6.webp', w: 290, h: 290, alt: 'The Damru Dynamo Pratapnagar Client Logo - Gatecode Technologies', href: 'https://damrurestro.com/' },
  { src: '/images/client-logo-2.webp', w: 1320, h: 731, alt: 'Valued Enterprise Client Logo - Gatecode Technologies', href: null },
  { src: '/images/client-logo-3.webp', w: 588, h: 177, alt: 'Partner Business Client Logo - Gatecode Technologies', href: null },
  { src: '/images/clients/valnqix.webp', w: 640, h: 487, alt: 'Valnqix logo', href: 'https://www.valnqix.com/', compact: true },
  { src: '/images/clients/finoxis.webp', w: 640, h: 155, alt: 'Finoxis logo', href: 'https://www.finoxis.org/' },
  { src: '/images/clients/kortyapay.webp', w: 640, h: 190, alt: 'Kortya Pay logo', href: 'https://kortyapay.com/' },
  { src: '/images/clients/yubitpay.svg', w: 100, h: 47, alt: 'Yubit Pay logo', href: 'https://www.yubitpay.com/', svg: true },
  { src: '/images/clients/vedvet.webp', w: 640, h: 238, alt: 'Vedvet logo', href: 'https://www.vedvet.com/' },
  { src: '/images/clients/vipul-stone-suppliers.webp', w: 640, h: 555, alt: 'Vipul Stone Suppliers logo', href: null },
];

const ticker = ['IT Services', 'BPO Services', 'Data Management', 'Business Solutions', 'Accounting', 'Digital Marketing'];

function LogoRow({ copy }: { copy: number }) {
  const hidden = copy > 0;
  return (
    <ul className="fl-marquee__list" aria-hidden={hidden || undefined}>
      {logos.map((l) => {
        const img = (
          <Image
            src={l.src}
            alt={hidden ? '' : l.alt}
            width={l.w}
            height={l.h}
            sizes="240px"
            unoptimized={l.svg}
            className={
              l.compact
                ? 'fl-logo__img fl-logo__img--compact'
                : l.w / l.h < 1.6
                  ? 'fl-logo__img fl-logo__img--square'
                  : 'fl-logo__img'
            }
          />
        );
        return (
          <li key={l.src} className="fl-logo">
            {l.href ? (
              <a href={l.href} target="_blank" rel="noopener noreferrer" tabIndex={hidden ? -1 : undefined} data-cursor="Visit">
                {img}
              </a>
            ) : (
              img
            )}
          </li>
        );
      })}
    </ul>
  );
}

function TickerRow({ copy }: { copy: number }) {
  return (
    <ul className="fl-marquee__list" aria-hidden={copy > 0 || undefined}>
      {ticker.map((t) => (
        <li key={t} className="fl-ticker__item">
          <span>{t}</span>
          <i aria-hidden="true">/</i>
        </li>
      ))}
    </ul>
  );
}

export default function FlowClients() {
  return (
    <section className="fl-clients" data-zone="paper" data-chapter="Clients" aria-labelledby="fl-clients-title">
      <div className="fl-wrap fl-clients__head">
        <Eyebrow index="02">Trusted by</Eyebrow>
        <h2 id="fl-clients-title" className="fl-h2" data-reveal="words">
          <Words text="Businesses that run on Gatecode." accent={[4]} />
        </h2>
        <p className="fl-clients__lead" data-reveal style={{ '--d': 120 } as CSSVars}>
          From restaurants and consumer brands to B2B marketplaces, payments companies, a natural stone supplier
          and environmental services in Dubai, plus enterprise partners like CARS24. Teams trust us with the work
          that keeps them moving.
        </p>
      </div>

      <div className="fl-marquee fl-marquee--logos" data-inview>
        <div className="fl-marquee__track">
          <LogoRow copy={0} />
          <LogoRow copy={1} />
        </div>
      </div>

      <div className="fl-marquee fl-marquee--ticker fl-marquee--rev" data-inview aria-label="Service lines">
        <div className="fl-marquee__track">
          <TickerRow copy={0} />
          <TickerRow copy={1} />
        </div>
      </div>
    </section>
  );
}
