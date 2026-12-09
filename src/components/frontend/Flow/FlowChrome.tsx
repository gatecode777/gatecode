'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Keeps the single fixed canvas in the right tone (ink / paper) as zones cross
 * the middle of the screen, and shows the current chapter in the corner.
 */
export default function FlowChrome() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [chapter, setChapter] = useState<{ idx: number; name: string } | null>(null);

  useEffect(() => {
    const flow = rootRef.current?.closest('.flow') as HTMLElement | null;
    if (!flow || !('IntersectionObserver' in window)) return;
    const html = document.documentElement;

    const zones = Array.from(flow.querySelectorAll<HTMLElement>('[data-zone]'));
    const chapters = Array.from(flow.querySelectorAll<HTMLElement>('[data-chapter]'));
    const zoneOrder = new Map(zones.map((z, i) => [z, i]));
    const chapterOrder = new Map(chapters.map((c, i) => [c, i]));
    const liveZones = new Set<HTMLElement>();
    const liveChapters = new Set<HTMLElement>();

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
      const ch = latest(liveChapters, chapterOrder);
      if (ch) {
        const name = ch.dataset.chapter || '';
        const idx = zones.indexOf(ch.closest('[data-zone]') as HTMLElement);
        setChapter((prev) => (prev && prev.name === name ? prev : { idx: Math.max(0, idx), name }));
      } else {
        setChapter(null);
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const el = e.target as HTMLElement;
          if (el.hasAttribute('data-zone')) {
            if (e.isIntersecting) liveZones.add(el);
            else liveZones.delete(el);
          }
          if (el.hasAttribute('data-chapter')) {
            if (e.isIntersecting) liveChapters.add(el);
            else liveChapters.delete(el);
          }
        }
        apply();
      },
      { rootMargin: '-50% 0px -50% 0px', threshold: 0 }
    );
    new Set([...zones, ...chapters]).forEach((el) => io.observe(el));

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
      <div className={`fl-chapter${chapter && chapter.idx > 0 ? ' is-on' : ''}`}>
        <span className="fl-chapter__idx">{String(chapter?.idx ?? 0).padStart(2, '0')}</span>
        <span className="fl-chapter__rule" />
        <span key={chapter?.name} className="fl-chapter__name">
          {chapter?.name ?? ''}
        </span>
      </div>
    </div>
  );
}
