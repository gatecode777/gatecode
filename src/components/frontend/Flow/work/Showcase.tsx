'use client';

import { useState } from 'react';
import type { Work } from '@/content/work';
import { Browser, Phone, Pic } from './Frames';

/**
 * Case-study showcase: real screenshots of the client's site (scrollable), and,
 * where the client's site allows framing, its live site in a window. The live
 * site only loads when the visitor asks for it.
 */
export default function Showcase({ work }: { work: Work }) {
  const { shots } = work;
  const canLive = !!(work.url && work.embeddable);
  const [view, setView] = useState<'shots' | 'live'>('shots');
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');
  const desktop = shots.full || shots.desktop;
  const mobile = shots.mobileFull || shots.mobile;

  return (
    <section className="wx-show" aria-label={`${work.name}: screenshots and live site`}>
      <div className="wx-show__bar">
        {canLive ? (
          <div className="wx-tabs" role="tablist" aria-label="How to view the site">
            <button type="button" role="tab" aria-selected={view === 'shots'} aria-controls="wx-show-panel" onClick={() => setView('shots')}>
              Screenshots
            </button>
            <button type="button" role="tab" aria-selected={view === 'live'} aria-controls="wx-show-panel" onClick={() => setView('live')}>
              <span className="wx-live-dot" aria-hidden="true" />
              Live site
            </button>
          </div>
        ) : (
          <p className="wx-show__hint">{shots.gallery ? 'Selected work' : 'Screenshots of the live site. Scroll inside each window.'}</p>
        )}
        {view === 'live' ? (
          <div className="wx-tabs wx-tabs--small" role="group" aria-label="Preview size">
            <button type="button" aria-pressed={device === 'desktop'} onClick={() => setDevice('desktop')}>
              Desktop
            </button>
            <button type="button" aria-pressed={device === 'mobile'} onClick={() => setDevice('mobile')}>
              Mobile
            </button>
          </div>
        ) : null}
        {work.url ? (
          <a className="wx-out" href={work.url} target="_blank" rel="noopener noreferrer">
            Open {work.urlLabel || 'site'}
            <span aria-hidden="true"> ↗</span>
          </a>
        ) : null}
      </div>

      <div id="wx-show-panel" role={canLive ? 'tabpanel' : undefined} className="wx-show__panel">
        {view === 'live' && canLive ? (
          <div className={`wx-live wx-live--${device}`}>
            <div className="wx-browser wx-browser--live">
              <div className="wx-browser__bar" aria-hidden="true">
                <i />
                <i />
                <i />
                <span>{work.urlLabel}</span>
              </div>
              <iframe
                src={work.url}
                title={`${work.name} live website`}
                loading="lazy"
                referrerPolicy="no-referrer"
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              />
            </div>
            <p className="wx-live__note">
              This is the client&apos;s live website, loaded from {work.urlLabel}. If it does not load here,{' '}
              <a href={work.url} target="_blank" rel="noopener noreferrer">
                open it in a new tab
              </a>
              .
            </p>
          </div>
        ) : shots.gallery ? (
          <ul className="wx-gallery">
            {shots.gallery.map((g, i) => (
              <li key={g.src}>
                <Pic shot={g} alt={`${work.name}, example ${i + 1}`} widths={[640, 1200]} sizes="(max-width: 900px) 92vw, 44vw" eager={i === 0} />
              </li>
            ))}
          </ul>
        ) : (
          <div className={`wx-stage${mobile ? '' : ' wx-stage--solo'}`}>
            <Browser shot={desktop} label={work.urlLabel} alt={`${work.name} website, desktop`} mode={shots.full ? 'scroll' : 'still'} eager sizes="(max-width: 900px) 92vw, 70vw" />
            {mobile ? <Phone shot={mobile} alt={`${work.name} website, mobile`} mode={shots.mobileFull ? 'scroll' : 'still'} sizes="300px" /> : null}
          </div>
        )}
      </div>
    </section>
  );
}
