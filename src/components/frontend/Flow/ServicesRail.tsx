'use client';

import { getMotion } from '@/lib/motion/engine';
import type { CSSVars } from './parts';

/**
 * Progress rail under the services scene. Each segment fills from `--p` in CSS
 * (step 0 is the heading, so segment i covers step i + 1). Clicking a name
 * scrolls to the middle of that service's stretch of the pinned section.
 */
export default function ServicesRail({ names }: { names: string[] }) {
  const go = (i: number, e: React.MouseEvent<HTMLButtonElement>) => {
    const section = e.currentTarget.closest<HTMLElement>('.fl-sx');
    if (!section) return;
    const steps = names.length + 1;
    const top = section.getBoundingClientRect().top + window.scrollY;
    const range = section.offsetHeight - window.innerHeight;
    getMotion().scrollTo(top + range * ((i + 1.5) / steps));
  };

  return (
    <nav className="fl-sx__rail" aria-label="Services">
      {names.map((name, i) => (
        <button key={name} type="button" className="fl-sx__seg" style={{ '--i': i + 1 } as CSSVars} onClick={(e) => go(i, e)}>
          <span className="fl-sx__bar" aria-hidden="true">
            <span />
          </span>
          <span className="fl-sx__label">
            <span className="fl-sx__idx">{String(i + 1).padStart(2, '0')}</span> {name}
          </span>
        </button>
      ))}
    </nav>
  );
}
