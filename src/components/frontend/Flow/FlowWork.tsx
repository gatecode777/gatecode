'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getMotion } from '@/lib/motion/engine';
import { Arrow, ArrowUpRight, Eyebrow, Words, type CSSVars } from './parts';

/* Real Gatecode client work (same projects as the /case-study pages). */
const studies = [
  {
    slug: 'damru-by-namo',
    title: 'Damru By Namo',
    sector: 'Restaurant & hospitality',
    scope: 'Website · Online ordering',
    lead: 'Transforming a restaurant business with a smooth online ordering platform.',
    body: 'Damru By Namo is a modern restaurant aiming to build a strong digital presence and provide customers with a smooth online food ordering experience.',
    url: 'https://damrurestro.com/',
    domain: 'damrurestro.com',
    shot: '/images/work/damru-site.png',
    logo: '/images/client-logo-6.webp',
    tint: '#e0701f',
  },
  {
    slug: 'eco-bin',
    title: 'Eco-Bin',
    sector: 'Environmental services · Dubai',
    scope: 'Corporate website · Lead generation',
    lead: 'Environmental & cleaning services website.',
    body: 'Developed a professional and responsive corporate website for ECOBIN, focused on improving online presence, service visibility, and lead generation.',
    url: 'https://ecobinuae.com/',
    domain: 'ecobinuae.com',
    shot: '/images/work/ecobin-site.png',
    logo: '/images/client-logo-4.webp',
    tint: '#5aa83c',
  },
  {
    slug: 'cocofina-sugar',
    title: 'Cocofina Sugar',
    sector: 'Food & consumer brand',
    scope: 'E-commerce · Brand experience',
    lead: 'Coconut sugar e-commerce website.',
    body: 'Created an e-commerce experience that presents Cocofina Sugar products clearly and helps customers browse and purchase with confidence.',
    url: 'https://cocofinasugar.com/',
    domain: 'cocofinasugar.com',
    shot: '/images/work/cocofina-site.png',
    logo: '/images/client-logo-7.webp',
    tint: '#8a5233',
  },
];

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

/**
 * Stacking case-study deck. Each card pins; the one underneath eases back
 * (`--q`) while the live site inside the browser frame scrolls (`--s`).
 */
export default function FlowWork() {
  const deckRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const deck = deckRef.current;
    if (!deck) return;
    const cards = Array.from(deck.querySelectorAll<HTMLElement>('.fl-case'));
    const natural: number[] = [];
    const stickTop: number[] = [];
    const spacing: number[] = [];
    const lastQ = cards.map(() => -1);
    const lastS = cards.map(() => -1);
    let sticky = true;
    const motion = getMotion();

    const remove = motion.addScene(deck, {
      mode: 'view',
      onMeasure: (scene) => {
        let acc = scene.top + (parseFloat(getComputedStyle(deck).paddingTop) || 0);
        cards.forEach((c, i) => {
          const cs = getComputedStyle(c);
          if (i === 0) sticky = cs.position === 'sticky';
          natural[i] = acc;
          stickTop[i] = parseFloat(cs.top) || 0;
          acc += c.offsetHeight + (parseFloat(cs.marginBottom) || 0);
        });
        cards.forEach((c, i) => {
          spacing[i] = i < cards.length - 1 ? natural[i + 1] - natural[i] : c.offsetHeight;
          lastQ[i] = -1;
          lastS[i] = -1;
        });
      },
      onUpdate: (_p, y) => {
        const vh = motion.vh || window.innerHeight;
        for (let i = 0; i < cards.length; i++) {
          const q = sticky && i < cards.length - 1 ? clamp01((y - (natural[i] - stickTop[i])) / spacing[i]) : 0;
          const s = clamp01((y - (natural[i] - vh * 0.85)) / (vh * 0.85 + spacing[i] * 0.9));
          if (Math.abs(q - lastQ[i]) > 0.0008 || (q !== lastQ[i] && (q === 0 || q === 1))) {
            lastQ[i] = q;
            cards[i].style.setProperty('--q', q.toFixed(4));
          }
          if (Math.abs(s - lastS[i]) > 0.0008 || (s !== lastS[i] && (s === 0 || s === 1))) {
            lastS[i] = s;
            cards[i].style.setProperty('--s', s.toFixed(4));
          }
        }
      },
    });
    return remove;
  }, []);

  return (
    <section className="fl-work" id="work" data-zone="paper" data-chapter="Case studies" aria-labelledby="fl-work-title">
      <div className="fl-wrap fl-work__head">
        <div>
          <Eyebrow index="06">Case studies</Eyebrow>
          <h2 id="fl-work-title" className="fl-h2" data-reveal="words">
            <Words text="Real projects for real businesses." accent={[3, 4]} />
          </h2>
        </div>
        <div className="fl-work__aside" data-reveal style={{ '--d': 120 } as CSSVars}>
          <p>Websites, ordering and e-commerce we designed and built, live today, serving real customers.</p>
          <Link href="/case-study" className="fl-link" data-magnetic="0.18">
            <span>All case studies</span>
            <Arrow />
          </Link>
        </div>
      </div>

      <div className="fl-deck fl-wrap" ref={deckRef}>
        {studies.map((s, i) => (
          <article key={s.slug} className="fl-case" style={{ '--i': i, '--tint': s.tint } as CSSVars}>
            <div className="fl-case__inner">
              <div className="fl-case__info">
                <div className="fl-case__meta">
                  <span className="fl-case__idx">0{i + 1}</span>
                  <span>{s.sector}</span>
                </div>
                <div className="fl-case__brand">
                  <span className="fl-case__logo">
                    <Image src={s.logo} alt={`${s.title} logo`} title={`${s.title} logo`} width={56} height={56} sizes="56px" />
                  </span>
                  <h3 className="fl-case__title">{s.title}</h3>
                </div>
                <p className="fl-case__lead">{s.lead}</p>
                <p className="fl-case__body">{s.body}</p>
                <p className="fl-case__scope">{s.scope}</p>
                <div className="fl-case__links">
                  <Link href={`/case-study/${s.slug}`} className="fl-btn fl-btn--dark" data-magnetic="0.2">
                    <span>Read case study</span>
                    <Arrow />
                  </Link>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="fl-case__visit">
                    {s.domain}
                    <ArrowUpRight />
                  </a>
                </div>
              </div>

              <Link href={`/case-study/${s.slug}`} className="fl-case__device" data-cursor="View" aria-label={`${s.title} case study`}>
                <span className="fl-browser">
                  <span className="fl-browser__bar" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <span className="fl-browser__url">{s.domain}</span>
                  </span>
                  <span className="fl-browser__screen">
                    <Image
                      src={s.shot}
                      alt={`${s.title} website designed and developed by Gatecode Technologies`} title={`${s.title} website designed and developed by Gatecode Technologies`}
                      width={400}
                      height={680}
                      sizes="(max-width: 900px) 86vw, 420px"
                      className="fl-browser__shot"
                    />
                  </span>
                </span>
              </Link>
            </div>
            <span className="fl-case__shade" aria-hidden="true" />
          </article>
        ))}
      </div>
    </section>
  );
}
