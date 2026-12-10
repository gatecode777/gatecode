'use client';

import { useEffect, useRef } from 'react';

/**
 * Cursor follower + magnetic buttons. Fine pointers only; the native cursor
 * stays visible. The loop runs only while the ring is still catching up.
 */
export default function Cursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const root = rootRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!fine || reduced || !root || !ring || !label) return;
    if (document.documentElement.classList.contains('gc-lite')) return;

    document.documentElement.classList.add('gc-cursor-on');

    let mx = -100;
    let my = -100;
    let rx = -100;
    let ry = -100;
    let raf = 0;
    let last = 0;
    let visible = false;
    let hoverEl: Element | null = null;

    let mag: HTMLElement | null = null;
    let magRect: DOMRect | null = null;

    // soft spotlight that follows the pointer across cards and images (see Motion.css)
    const SPOT =
      '.pg-card, .pg-why__card, .pg-track__card, .pg-pair__card, .pg-mcards__item, .pg-ind__tile, .wk-card__media, .bl-tile__media, .sl-media';
    let spot: HTMLElement | null = null;

    const loop = (t: number) => {
      raf = 0;
      const dt = last ? Math.min(0.05, (t - last) / 1000) : 1 / 60;
      last = t;
      const k = 1 - Math.exp(-dt * 16);
      rx += (mx - rx) * k;
      ry += (my - ry) * k;
      ring.style.transform = `translate3d(${rx.toFixed(2)}px, ${ry.toFixed(2)}px, 0)`;
      if (Math.abs(mx - rx) > 0.15 || Math.abs(my - ry) > 0.15) raf = requestAnimationFrame(loop);
      else last = 0;
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };

    const setHover = (target: Element | null) => {
      const el = target?.closest?.('[data-cursor], a, button, [role="button"], input[type="submit"], label') || null;
      if (el === hoverEl) return;
      hoverEl = el;
      const text = el?.getAttribute?.('data-cursor') || '';
      root.classList.toggle('is-hover', !!el && !text);
      root.classList.toggle('is-label', !!text);
      label.textContent = text;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      mx = e.clientX;
      my = e.clientY;
      if (!visible) {
        visible = true;
        rx = mx;
        ry = my;
        root.classList.add('is-visible');
      }
      kick();

      if (spot) {
        const r = spot.getBoundingClientRect();
        spot.style.setProperty('--mx', `${(mx - r.left).toFixed(0)}px`);
        spot.style.setProperty('--my', `${(my - r.top).toFixed(0)}px`);
      }

      if (mag && !magRect) magRect = mag.getBoundingClientRect();
      if (mag && magRect) {
        const cx = magRect.left + magRect.width / 2;
        const cy = magRect.top + magRect.height / 2;
        const strength = Number(mag.dataset.magnetic) || 0.28;
        mag.style.translate = `${((mx - cx) * strength).toFixed(1)}px ${((my - cy) * strength).toFixed(1)}px`;
      }
    };

    const onOver = (e: PointerEvent) => {
      const t = e.target as Element | null;
      setHover(t);
      spot = (t?.closest?.(SPOT) as HTMLElement | null) || null;
      const m = (t?.closest?.('[data-magnetic]') as HTMLElement | null) || null;
      if (m !== mag) {
        if (mag) mag.style.translate = '';
        mag = m;
        magRect = m ? m.getBoundingClientRect() : null;
      }
    };

    const onLeaveWindow = (e: MouseEvent) => {
      if (!e.relatedTarget) {
        visible = false;
        root.classList.remove('is-visible');
        if (mag) mag.style.translate = '';
        mag = null;
      }
    };
    const onScroll = () => {
      if (mag && magRect) {
        mag.style.translate = '';
        magRect = null;
      }
    };
    const onDown = () => root.classList.add('is-down');
    const onUp = () => root.classList.remove('is-down');

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver, { passive: true });
    document.addEventListener('mouseout', onLeaveWindow);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove('gc-cursor-on');
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      document.removeEventListener('mouseout', onLeaveWindow);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
    };
  }, []);

  return (
    <div ref={rootRef} className="gc-cursor" aria-hidden="true">
      <div ref={ringRef} className="gc-cursor__pos">
        <div className="gc-cursor__ring">
          <span ref={labelRef} className="gc-cursor__label" />
        </div>
      </div>
    </div>
  );
}
