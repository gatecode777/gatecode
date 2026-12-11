'use client';

import { useEffect, useRef } from 'react';

/**
 * Keeps the single fixed canvas in the right tone (ink / paper) as zones cross
 * the middle of the screen.
 */
export default function FlowChrome() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const flow = rootRef.current?.closest('.flow') as HTMLElement | null;
    if (!flow || !('IntersectionObserver' in window)) return;
    const html = document.documentElement;

    const zones = Array.from(flow.querySelectorAll<HTMLElement>('[data-zone]'));
    const zoneOrder = new Map(zones.map((z, i) => [z, i]));
    const liveZones = new Set<HTMLElement>();

    const latest = <T extends HTMLElement>(set: Set<T>, order: Map<T, number>): T | null => {
      let best: T | null = null;
      let bestIdx = -1;
      for (const el of set) {
        const i = order.get(el) ?? -1;
        if (i > bestIdx) {
          best = el;
          bestIdx = i;
        }
      }
      return best;
    };

    const apply = () => {
      const zone = latest(liveZones, zoneOrder);
      if (zone) {
        const tone = zone.dataset.zone || 'ink';
        if (flow.dataset.tone !== tone) flow.dataset.tone = tone;
        // the header reads this; set it even when the page starts in its first tone
        if (html.dataset.flowTone !== tone) html.dataset.flowTone = tone;
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const el = e.target as HTMLElement;
          if (e.isIntersecting) liveZones.add(el);
          else liveZones.delete(el);
        }
        apply();
      },
      { rootMargin: '-50% 0px -50% 0px', threshold: 0 }
    );
    zones.forEach((el) => io.observe(el));

    // Mark zones near the screen: only those animate the tone fade. Zones far
    // away switch colour instantly (nobody can see them), which keeps a fade
    // from restyling hundreds of off-screen elements on every frame.
    const nearIo = new IntersectionObserver(
      (entries) => {
        for (const e of entries) (e.target as HTMLElement).toggleAttribute('data-near', e.isIntersecting);
      },
      { rootMargin: '40% 0px 40% 0px', threshold: 0 }
    );
    zones.forEach((z) => nearIo.observe(z));

    return () => {
      io.disconnect();
      nearIo.disconnect();
      delete html.dataset.flowTone;
    };
  }, []);

  return (
    <div ref={rootRef} className="fl-chrome" aria-hidden="true">
      <div className="fl-backdrop" />
      <div className="fl-rails">
        <span />
        <span />
      </div>
    </div>
  );
}
