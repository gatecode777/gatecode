'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';

/**
 * Page change: the page burns away from the point you clicked — a ragged, flickering
 * ember edge spreads out until the screen is dark — the new page loads underneath, then
 * burns back in from the same point. Drawn on one canvas (cheap: a few filled paths a frame).
 * Internal links only; new tabs, downloads, menu toggles, same-page anchors and
 * reduced-motion users are left alone.
 */

const COVER_MS = 620;
const REVEAL_MS = 820;
const INK = '#071120';

type Phase = 'idle' | 'cover' | 'hold' | 'reveal';

const easeIn = (t: number) => t * t * (3 - 2 * t) * t; // slow start, fast finish
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

/** Ragged circle: radius wobbles with angle and time, like a burning edge. */
function burnPath(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, time: number, seed: number) {
  const steps = 96;
  const amp = 10 + r * 0.06;
  ctx.beginPath();
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    const n =
      Math.sin(a * 5 + seed + time * 2.1) * 0.5 +
      Math.sin(a * 11 - seed * 1.7 + time * 3.3) * 0.3 +
      Math.sin(a * 23 + seed * 0.6 - time * 5.2) * 0.2;
    const rr = Math.max(0, r + n * amp);
    const px = x + Math.cos(a) * rr;
    const py = y + Math.sin(a) * rr;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
}

export default function PageTransition() {
  const router = useRouter();
  const path = usePathname();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const state = useRef({ phase: 'idle' as Phase, x: 0, y: 0, start: 0, max: 0, raf: 0, seed: 0 });
  const timers = useRef<number[]>([]);
  const runRef = useRef<((phase: Phase) => void) | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const s = state.current;

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const frame = (now: number) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const time = now / 1000;
      ctx.clearRect(0, 0, w, h);

      if (s.phase === 'cover') {
        const t = Math.min(1, (now - s.start) / COVER_MS);
        const r = easeIn(t) * s.max;
        // ember glow leading the char line, then the dark that follows it
        const glow = ctx.createRadialGradient(s.x, s.y, Math.max(0, r - 40), s.x, s.y, r + 46);
        glow.addColorStop(0, 'rgba(255, 196, 92, 0.95)');
        glow.addColorStop(0.45, 'rgba(255, 110, 30, 0.85)');
        glow.addColorStop(1, 'rgba(255, 60, 0, 0)');
        ctx.fillStyle = glow;
        burnPath(ctx, s.x, s.y, r + 34, time, s.seed + 2);
        ctx.fill();
        ctx.fillStyle = '#1b0e06';
        burnPath(ctx, s.x, s.y, r + 12, time, s.seed + 1);
        ctx.fill();
        ctx.fillStyle = INK;
        burnPath(ctx, s.x, s.y, r, time, s.seed);
        ctx.fill();
        if (t >= 1) s.phase = 'hold';
      } else if (s.phase === 'hold') {
        ctx.fillStyle = INK;
        ctx.fillRect(0, 0, w, h);
      } else if (s.phase === 'reveal') {
        const t = Math.min(1, (now - s.start) / REVEAL_MS);
        const r = easeOut(t) * s.max;
        ctx.fillStyle = INK;
        ctx.fillRect(0, 0, w, h);
        // embers around the hole, then cut the hole through to the new page
        const glow = ctx.createRadialGradient(s.x, s.y, r, s.x, s.y, r + 60);
        glow.addColorStop(0, 'rgba(255, 190, 90, 0.95)');
        glow.addColorStop(0.35, 'rgba(255, 100, 25, 0.7)');
        glow.addColorStop(1, 'rgba(255, 60, 0, 0)');
        ctx.fillStyle = glow;
        burnPath(ctx, s.x, s.y, r + 30, time, s.seed + 2);
        ctx.fill();
        ctx.fillStyle = '#1b0e06';
        burnPath(ctx, s.x, s.y, r + 10, time, s.seed + 1);
        ctx.fill();
        ctx.globalCompositeOperation = 'destination-out';
        burnPath(ctx, s.x, s.y, r, time, s.seed);
        ctx.fill();
        ctx.globalCompositeOperation = 'source-over';
        if (t >= 1) {
          s.phase = 'idle';
          ctx.clearRect(0, 0, w, h);
          canvas.dataset.on = 'false';
          return;
        }
      } else {
        return;
      }
      s.raf = requestAnimationFrame(frame);
    };

    const run = (phase: Phase) => {
      cancelAnimationFrame(s.raf);
      s.phase = phase;
      s.start = performance.now();
      canvas.dataset.on = 'true';
      s.raf = requestAnimationFrame(frame);
    };

    runRef.current = run;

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
      e.preventDefault();
      if (s.phase !== 'idle') return;

      // start where the pointer is; keyboard activation starts from the link itself
      let x = e.clientX;
      let y = e.clientY;
      if (e.detail === 0 || (x === 0 && y === 0)) {
        const box = a.getBoundingClientRect();
        x = box.left + box.width / 2;
        y = box.top + box.height / 2;
      }
      const w = window.innerWidth;
      const h = window.innerHeight;
      s.x = x;
      s.y = y;
      s.max = Math.hypot(Math.max(x, w - x), Math.max(y, h - y)) + 80;
      s.seed = Math.random() * 10;
      size();
      clear();
      run('cover');
      timers.current.push(
        window.setTimeout(() => router.push(url.pathname + url.search + url.hash), COVER_MS),
        // never leave the page covered if navigation stalls
        window.setTimeout(() => {
          if (s.phase === 'hold' || s.phase === 'cover') run('reveal');
        }, 8000)
      );
    };

    window.addEventListener('resize', size);
    document.addEventListener('click', onClick, true);
    return () => {
      window.removeEventListener('resize', size);
      document.removeEventListener('click', onClick, true);
      cancelAnimationFrame(s.raf);
      runRef.current = null;
      clear();
    };
  }, [router]);

  useEffect(() => {
    const s = state.current;
    if (s.phase !== 'hold' && s.phase !== 'cover') return;
    // let the new page paint under the cover, then burn through to it
    const id = window.setTimeout(() => runRef.current?.('reveal'), 60);
    return () => window.clearTimeout(id);
  }, [path]);

  return <canvas ref={canvasRef} className="pt-burn" data-on="false" aria-hidden="true" />;
}
