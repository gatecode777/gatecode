'use client';

import { useMemo, useState, type CSSProperties } from 'react';
import './Data.css';

type Slide = { _id?: string; desktopImage?: string; altText?: string; title?: string };
type Category = { _id: string; name: string; slug?: string };
type Button = { label?: string; url?: string; openInNewTab?: boolean; isActive?: boolean };
type Project = {
  _id: string;
  title: string;
  description?: string;
  thumbnail?: string;
  technologies?: string[];
  buttons?: Button[];
  categoryId?: { _id?: string; name?: string } | string | null;
};

const pad = (n: number) => String(n).padStart(2, '0');
const catId = (p: Project) => String(typeof p.categoryId === 'object' && p.categoryId ? p.categoryId._id : p.categoryId ?? '');
const catName = (p: Project) => (typeof p.categoryId === 'object' && p.categoryId ? p.categoryId.name : '') || '';

/**
 * Portfolio body: a slow film-strip reel of recent launches (pausable, WCAG 2.2.2),
 * category filters, and an editorial grid. Every project is in the HTML on first
 * load ("All" is the default), so search engines see the full list.
 */
export default function WorkIndex({ slides, categories, projects }: { slides: Slide[]; categories: Category[]; projects: Project[] }) {
  const [active, setActive] = useState('all');
  const [paused, setPaused] = useState(false);

  const counts = useMemo(() => {
    const m = new Map<string, number>();
    projects.forEach((p) => m.set(catId(p), (m.get(catId(p)) || 0) + 1));
    return m;
  }, [projects]);
  const cats = categories.filter((c) => counts.get(String(c._id)));
  const shown = active === 'all' ? projects : projects.filter((p) => catId(p) === active);
  const reel = slides.filter((s) => s.desktopImage);

  return (
    <div className="wk">
      {reel.length > 0 && (
        <div className="wk-reel" data-paused={paused ? 'true' : 'false'}>
          <div className="wk-reel__track">
            {[...reel, ...reel].map((s, i) => (
              <figure className="wk-reel__item" key={i} aria-hidden={i >= reel.length ? true : undefined}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={s.desktopImage}
                  alt={i < reel.length ? s.altText || s.title || 'Website built by Gatecode Technologies' : ''}
                  loading={i < 3 ? 'eager' : 'lazy'}
                  decoding="async"
                  width={640}
                  height={400}
                />
              </figure>
            ))}
          </div>
          <button type="button" className="wk-reel__toggle" onClick={() => setPaused((p) => !p)} aria-pressed={paused}>
            <span aria-hidden="true">{paused ? '▶' : '❚❚'}</span>
            {paused ? 'Play reel' : 'Pause reel'}
          </button>
        </div>
      )}

      <div className="wk-filter" role="group" aria-label="Filter projects by type">
        <button type="button" aria-pressed={active === 'all'} onClick={() => setActive('all')}>
          All work<sup>{projects.length}</sup>
        </button>
        {cats.map((c) => (
          <button type="button" key={c._id} aria-pressed={active === String(c._id)} onClick={() => setActive(String(c._id))}>
            {c.name}
            <sup>{counts.get(String(c._id))}</sup>
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <p className="wk-empty">New projects are being added here. Ask us for recent work in your industry.</p>
      ) : (
        <ul className="wk-grid" key={active}>
          {shown.map((p, i) => {
            const links = (p.buttons || []).filter((b) => b.url && b.isActive !== false);
            const live = links[0];
            const media = (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.thumbnail || '/images/portfolio-1.webp'}
                  alt={`${p.title}: ${catName(p) || 'project'} by Gatecode Technologies`}
                  loading={i < 4 ? 'eager' : 'lazy'}
                  decoding="async"
                  width={800}
                  height={560}
                />
              </>
            );
            return (
              <li className="wk-card" key={p._id} style={{ '--i': Math.min(i, 8) } as CSSProperties}>
                {live ? (
                  <a
                    className="wk-card__media"
                    href={live.url}
                    target={live.openInNewTab ? '_blank' : undefined}
                    rel={live.openInNewTab ? 'noopener noreferrer' : undefined}
                    data-cursor="Visit"
                    tabIndex={-1}
                    aria-hidden="true"
                  >
                    {media}
                  </a>
                ) : (
                  <div className="wk-card__media">{media}</div>
                )}
                <div className="wk-card__body">
                  <p className="wk-card__meta">
                    <span>{pad(i + 1)}</span>
                    {catName(p) && <span>{catName(p)}</span>}
                  </p>
                  <h3 className="wk-card__title">{p.title}</h3>
                  {p.description && <p className="wk-card__text">{p.description}</p>}
                  {p.technologies && p.technologies.length > 0 && (
                    <ul className="wk-card__tags" aria-label="Built with">
                      {p.technologies.slice(0, 5).map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  )}
                  {links.length > 0 && (
                    <div className="wk-card__links">
                      {links.map((b, k) => (
                        <a
                          key={k}
                          className="wk-link"
                          href={b.url}
                          target={b.openInNewTab ? '_blank' : undefined}
                          rel={b.openInNewTab ? 'noopener noreferrer' : undefined}
                        >
                          {b.label || 'View project'}
                          <span aria-hidden="true">↗</span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
