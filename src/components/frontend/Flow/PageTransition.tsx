'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';

/**
 * Page change: a teal "paint" sheet and a dark torn-paper sheet sweep up over the page,
 * the new page loads underneath, then both tear away upwards to reveal it.
 * Internal links only; new tabs, downloads, same-page anchors and reduced motion are left alone.
 */

const COVER_MS = 650;
const REVEAL_MS = 900;

// Torn edge, drawn once. Sheet is 100 wide x 140 tall: ragged top 0–12, ragged bottom 128–140.
function torn(seed: number) {
  let s = seed;
  const rnd = () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
  const top: string[] = [];
  const bottom: string[] = [];
  for (let x = 0; x <= 100; x += 1.6 + rnd() * 2.4) {
    top.push(`${x.toFixed(1)},${(2 + rnd() * 9).toFixed(1)}`);
  }
  for (let x = 100; x >= 0; x -= 1.6 + rnd() * 2.4) {
    bottom.push(`${x.toFixed(1)},${(129 + rnd() * 9).toFixed(1)}`);
  }
  return `M0,12 L${top.join(' L')} L100,12 L100,128 L${bottom.join(' L')} L0,128 Z`;
}

const PAINT = torn(7);
const PAPER = torn(19);

export default function PageTransition() {
  const router = useRouter();
  const path = usePathname();
  const ref = useRef<HTMLDivElement>(null);
  const pending = useRef(false);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const clear = () => {
      timers.current.forEach((t) => window.clearTimeout(t));
      timers.current = [];
    };
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a');
      if (!a || !a.href || a.hasAttribute('download')) return;
      // menu toggles (they open a dropdown instead of navigating) and opt-outs
      if (a.hasAttribute('aria-expanded') || a.closest('[data-no-transition]')) return;
      if (a.target && a.target !== '_self') return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return; // same page / anchors
      if (/^\/(admin|api)(\/|$)/.test(url.pathname)) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const el = ref.current;
      if (!el) return;
      e.preventDefault();
      if (pending.current) return;
      pending.current = true;
      clear();
      el.dataset.state = 'cover';
      timers.current.push(
        window.setTimeout(() => router.push(url.pathname + url.search + url.hash), COVER_MS),
        // never leave the page covered if navigation stalls
        window.setTimeout(() => {
          if (pending.current) {
            pending.current = false;
            el.dataset.state = 'reveal';
            timers.current.push(window.setTimeout(() => (el.dataset.state = 'idle'), REVEAL_MS));
          }
        }, 8000)
      );
    };
    document.addEventListener('click', onClick, true);
    return () => {
      document.removeEventListener('click', onClick, true);
      clear();
    };
  }, [router]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !pending.current) return;
    pending.current = false;
    // let the new page paint under the cover, then tear it away
    const raf = requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        el.dataset.state = 'reveal';
        timers.current.push(window.setTimeout(() => (el.dataset.state = 'idle'), REVEAL_MS));
      })
    );
    return () => cancelAnimationFrame(raf);
  }, [path]);

  return (
    <div ref={ref} className="pt" data-state="idle" aria-hidden="true">
      <svg className="pt__sheet pt__sheet--paint" viewBox="0 0 100 140" preserveAspectRatio="none">
        <path d={PAINT} />
      </svg>
      <svg className="pt__sheet pt__sheet--paper" viewBox="0 0 100 140" preserveAspectRatio="none">
        <path d={PAPER} />
      </svg>
      <span className="pt__mark">GATECODE</span>
    </div>
  );
}
