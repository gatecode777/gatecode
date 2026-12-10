'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { getMotion } from '@/lib/motion/engine';
import Cursor from './Cursor';

declare global {
  interface Window {
    __gcMotion?: boolean;
  }
}

/**
 * Site-wide motion layer for the public website:
 * smooth wheel scrolling, scroll scenes, reveal-on-view, nav hide on scroll,
 * reading progress, in-page anchor smoothing and the cursor follower.
 */
/**
 * Decode-style reveal for a short mono label: random glyphs settle left to right.
 * The real text is never touched (screen readers and search engines always read it);
 * it is only made transparent while an aria-hidden copy on top does the scrambling.
 */
function scramble(el: HTMLElement) {
  const node = Array.from(el.childNodes)
    .reverse()
    .find((n) => n.nodeType === Node.TEXT_NODE && (n.textContent || '').trim()) as Text | undefined;
  if (!node || el.dataset.scrambled === '1') return;
  el.dataset.scrambled = '1';
  const final = node.textContent || '';
  const range = document.createRange();
  range.selectNodeContents(node);
  const text = range.getBoundingClientRect();
  const box = el.getBoundingClientRect();
  if (!text.width) return;

  const cs = getComputedStyle(el);
  const fake = document.createElement('span');
  fake.setAttribute('aria-hidden', 'true');
  fake.className = 'gc-scr';
  fake.style.left = `${text.left - box.left}px`;
  fake.style.top = `${text.top - box.top}px`;
  fake.style.width = `${box.right - text.left + 2}px`;
  fake.style.color = cs.color;
  const wasStatic = cs.position === 'static';
  if (wasStatic) el.style.position = 'relative';
  el.appendChild(fake);
  el.classList.add('gc-scr-on');

  const glyphs = '<>/[]{}=+*#%0123456789ABCDEFXZ';
  const start = performance.now();
  const dur = 900;
  const step = (now: number) => {
    const t = Math.min(1, (now - start) / dur);
    const settled = Math.floor(t * t * final.length);
    let out = '';
    for (let i = 0; i < final.length; i++) {
      const c = final[i];
      out += i < settled || c === ' ' || c === '·' ? c : glyphs[(Math.random() * glyphs.length) | 0];
    }
    fake.textContent = out;
    if (t < 1) return void requestAnimationFrame(step);
    fake.remove();
    el.classList.remove('gc-scr-on');
    if (wasStatic) el.style.position = '';
  };
  requestAnimationFrame(step);
}

export default function MotionRoot() {
  const pathname = usePathname();
  const barRef = useRef<HTMLDivElement>(null);
  const revealIO = useRef<IntersectionObserver | null>(null);
  const viewIO = useRef<IntersectionObserver | null>(null);

  /* Engine boot (once) */
  useEffect(() => {
    const motion = getMotion();
    motion.start();
    window.__gcMotion = true;
    const html = document.documentElement;
    html.classList.add('gc-ready');

    // Device tier: keep the expensive extras off on weak hardware.
    const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
    const lite =
      (nav.deviceMemory !== undefined && nav.deviceMemory <= 2) ||
      (nav.hardwareConcurrency !== undefined && nav.hardwareConcurrency <= 2) ||
      nav.connection?.saveData === true;
    if (lite) html.classList.add('gc-lite');

    if ('IntersectionObserver' in window) {
      revealIO.current = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              e.target.classList.add('is-in');
              revealIO.current?.unobserve(e.target);
            }
          }
        },
        { rootMargin: '0px 0px -9% 0px', threshold: 0 }
      );
      viewIO.current = new IntersectionObserver(
        (entries) => {
          for (const e of entries) e.target.classList.toggle('in-view', e.isIntersecting);
        },
        { rootMargin: '10% 0px 10% 0px', threshold: 0 }
      );
    }

    // Reading progress + hide the header while reading down, show it when going up.
    let navHidden = false;
    let acc = 0;
    let lastScale = -1;
    const unsub = motion.subscribe((y, vel) => {
      const max = motion.max || 1;
      const s = Math.min(1, Math.max(0, y / max));
      if (barRef.current && Math.abs(s - lastScale) > 0.0005) {
        lastScale = s;
        barRef.current.style.transform = `scaleX(${s.toFixed(4)})`;
      }
      if (document.body.style.overflow === 'hidden') return;
      acc = Math.sign(vel) === Math.sign(acc) ? acc + vel : vel;
      if (y < 160) {
        if (navHidden) {
          navHidden = false;
          html.classList.remove('gc-nav-hidden');
        }
      } else if (acc > 24 && !navHidden) {
        navHidden = true;
        html.classList.add('gc-nav-hidden');
      } else if (acc < -24 && navHidden) {
        navHidden = false;
        html.classList.remove('gc-nav-hidden');
      }
    });

    // Smooth same-page anchor jumps (#services etc).
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement | null)?.closest?.('a[href*="#"]') as HTMLAnchorElement | null;
      if (!a || a.target === '_blank') return;
      const url = new URL(a.href, location.href);
      if (url.pathname !== location.pathname || url.origin !== location.origin || !url.hash) return;
      const id = decodeURIComponent(url.hash.slice(1));
      const el = id ? document.getElementById(id) : null;
      if (!el) return;
      e.preventDefault();
      const offset = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
      motion.scrollTo(el.getBoundingClientRect().top + window.scrollY - offset);
      history.replaceState(history.state, '', url.hash);
    };
    document.addEventListener('click', onClick);

    return () => {
      unsub();
      document.removeEventListener('click', onClick);
      revealIO.current?.disconnect();
      viewIO.current?.disconnect();
    };
  }, []);

  /* Per-route: register scenes and reveal targets */
  useEffect(() => {
    const motion = getMotion();
    motion.sync();
    document.documentElement.classList.remove('gc-nav-hidden');

    const isHome = pathname === '/';
    const main = document.getElementById('main-content');

    const prepare = () => {
      // Gentle automatic reveal for sections of the other pages (below the fold only).
      if (!isHome && main) {
        const vh = window.innerHeight;
        main.querySelectorAll<HTMLElement>('section').forEach((sec) => {
          if (sec.hasAttribute('data-reveal') || sec.hasAttribute('data-no-reveal')) return;
          if (sec.parentElement?.closest('[data-reveal]')) return;
          // Flow pages choreograph their own reveals.
          if (sec.closest('.flow')) return;
          if (sec.getBoundingClientRect().top < vh * 0.92) return;
          sec.setAttribute('data-reveal', 'auto');
        });
      }

      const io = revealIO.current;
      document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-in)').forEach((el) => {
        if (io) io.observe(el);
        else el.classList.add('is-in');
      });
      const vio = viewIO.current;
      document.querySelectorAll<HTMLElement>('[data-inview]').forEach((el) => {
        if (vio) vio.observe(el);
        else el.classList.add('in-view');
      });
      motion.scan();
    };

    const raf = requestAnimationFrame(prepare);
    const late = setTimeout(prepare, 600);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scrambleTimer = reduced ? 0 : window.setTimeout(() => document.querySelectorAll<HTMLElement>('.pg-hero__eyebrow').forEach(scramble), 260);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(late);
      clearTimeout(scrambleTimer);
    };
  }, [pathname]);

  return (
    <>
      <div className="gc-progress" aria-hidden="true">
        <div ref={barRef} className="gc-progress__bar" />
      </div>
      <Cursor />
    </>
  );
}
