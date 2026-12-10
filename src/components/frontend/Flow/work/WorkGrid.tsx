'use client';

import Link from 'next/link';
import { useMemo, useState, type CSSProperties } from 'react';
import type { Service, Work } from '@/content/work';
import { Browser, Phone, Pic } from './Frames';
import './Work.css';

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * Portfolio: one card per client, every service we did for them on the card.
 * All cards are in the HTML on first load ("All" is the default), so search
 * engines see the full list. Filters only hide cards.
 */
export default function WorkGrid({ work, services }: { work: Work[]; services: Service[] }) {
  const [active, setActive] = useState<Service | 'all'>('all');
  const counts = useMemo(() => {
    const m = new Map<Service, number>();
    work.forEach((x) => x.services.forEach((s) => m.set(s, (m.get(s) || 0) + 1)));
    return m;
  }, [work]);
  const shown = active === 'all' ? work : work.filter((x) => x.services.includes(active));

  return (
    <div className="wx">
      <div className="wx-filter" role="group" aria-label="Filter work by service">
        <button type="button" aria-pressed={active === 'all'} onClick={() => setActive('all')}>
          All clients<sup>{work.length}</sup>
        </button>
        {services
          .filter((s) => counts.get(s))
          .map((s) => (
            <button type="button" key={s} aria-pressed={active === s} onClick={() => setActive(s)}>
              {s}
              <sup>{counts.get(s)}</sup>
            </button>
          ))}
      </div>

      <ul className="wx-grid" key={active}>
        {shown.map((x, i) => (
          <Card key={x.slug} work={x} i={i} />
        ))}
      </ul>
    </div>
  );
}

function Card({ work: x, i }: { work: Work; i: number }) {
  const story = x.story ? `/case-study/${x.slug}` : null;
  const { shots } = x;
  const eager = i < 2;
  return (
    <li className="wx-card" style={{ '--i': Math.min(i, 8) } as CSSProperties}>
      <div className={`wx-card__media${shots.mobile ? ' wx-card__media--duo' : ''}`}>
        {shots.gallery ? (
          <div className="wx-card__tiles">
            {shots.gallery.slice(0, 2).map((g, k) => (
              <Pic key={g.src} shot={g} alt={`${x.name}, example ${k + 1}`} widths={[480, 800]} sizes="(max-width: 900px) 46vw, 23vw" eager={eager} />
            ))}
          </div>
        ) : (
          <Browser shot={shots.full || shots.desktop} label={x.urlLabel} alt={`${x.name} website`} mode={shots.full ? 'hover' : 'still'} eager={eager} />
        )}
        {shots.mobile ? <Phone shot={shots.mobileFull || shots.mobile} alt={`${x.name} on mobile`} mode={shots.mobileFull ? 'hover' : 'still'} sizes="140px" /> : null}
      </div>

      <div className="wx-card__body">
        <p className="wx-card__meta">
          <span>{pad(i + 1)}</span>
          <span>{x.sector}</span>
          {x.location ? <span>{x.location}</span> : null}
        </p>
        <h3 className="wx-card__title">{story ? <Link href={story}>{x.name}</Link> : x.name}</h3>
        <p className="wx-card__text">{x.tagline}</p>
        <ul className="wx-chips" aria-label="Services">
          {x.services.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        {x.note ? <p className="wx-card__note">{x.note}</p> : null}
        <div className="wx-card__links">
          {story ? (
            <Link className="wx-link wx-link--solid" href={story}>
              Read case study<span className="sr-only">: {x.name}</span>
              <span aria-hidden="true"> →</span>
            </Link>
          ) : null}
          {x.url ? (
            <a className="wx-link" href={x.url} target="_blank" rel="noopener noreferrer">
              Visit {x.urlLabel}
              <span aria-hidden="true"> ↗</span>
            </a>
          ) : null}
        </div>
      </div>
    </li>
  );
}
