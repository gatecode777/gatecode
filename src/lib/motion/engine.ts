/**
 * Gatecode motion engine — zero dependencies.
 *
 * One requestAnimationFrame loop that only runs while something is moving:
 *  1. Smooth wheel scrolling (mouse / trackpad only — touch stays native).
 *  2. Scroll "scenes": elements with [data-scene] receive a `--p` (0..1)
 *     custom property describing their scroll progress. All visual work is
 *     then done in CSS with transform / opacity, so the GPU only composites.
 *  3. Frame subscribers (progress bar, nav hide, etc).
 *
 * Layout reads are cached (measured on resize / content changes), so a frame
 * reads exactly one value (window.scrollY) and writes only values that changed.
 */

export type SceneMode = 'pin' | 'view' | 'center' | 'enter';

export interface Scene {
  el: HTMLElement;
  mode: SceneMode;
  top: number;
  height: number;
  start: number;
  end: number;
  p: number;
  steps: number;
  step: number;
  hx: { track: HTMLElement; dist: number } | null;
  onUpdate?: (p: number, y: number, scene: Scene) => void;
  onMeasure?: (scene: Scene) => void;
  fromDom: boolean;
}

export interface SceneOptions {
  mode?: SceneMode;
  steps?: number;
  onUpdate?: (p: number, y: number, scene: Scene) => void;
  onMeasure?: (scene: Scene) => void;
}

type FrameListener = (y: number, velocity: number) => void;

const LINE_HEIGHT = 100 / 6;
/** Exponential smoothing rate (per second). ~0.12 lerp at 60fps. */
const LERP_RATE = 7.6;

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

function canScrollNatively(start: EventTarget | null, deltaY: number): boolean {
  let el = start as HTMLElement | null;
  while (el && el !== document.body && el !== document.documentElement) {
    if (el.nodeType === 1) {
      if (el.hasAttribute('data-lenis-prevent') || el.hasAttribute('data-native-scroll')) return true;
      if (el.scrollHeight > el.clientHeight + 1) {
        const oy = getComputedStyle(el).overflowY;
        if (oy === 'auto' || oy === 'scroll' || oy === 'overlay') {
          if (deltaY < 0 && el.scrollTop > 0) return true;
          if (deltaY > 0 && el.scrollTop + el.clientHeight < el.scrollHeight - 1) return true;
        }
      }
    }
    el = el.parentElement;
  }
  return false;
}

class MotionEngine {
  y = 0;
  vh = 0;
  vw = 0;
  /** Cached max scroll (document height - viewport). */
  max = 0;
  smoothEnabled = false;
  reduced = false;

  private target = 0;
  private animY = 0;
  private animating = false;
  private lastSetY = -1;
  private raf = 0;
  private lastT = 0;
  private scenes: Scene[] = [];
  private listeners = new Set<FrameListener>();
  private started = false;
  private resizeTimer: ReturnType<typeof setTimeout> | null = null;
  private ro: ResizeObserver | null = null;
  private lastDocH = 0;
  private coarse = false;
  private stopped = false;

  start() {
    if (this.started || typeof window === 'undefined') return;
    this.started = true;

    const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mqFine = window.matchMedia('(hover: hover) and (pointer: fine)');
    this.reduced = mqReduce.matches;
    this.coarse = !mqFine.matches;
    this.smoothEnabled = !this.reduced && !this.coarse;
    mqReduce.addEventListener?.('change', (e) => {
      this.reduced = e.matches;
      this.smoothEnabled = !this.reduced && !this.coarse;
      this.measure();
    });

    this.vw = window.innerWidth;
    this.vh = window.innerHeight;
    this.y = this.target = this.animY = window.scrollY;

    window.addEventListener('wheel', this.onWheel, { passive: false });
    window.addEventListener('scroll', this.onScroll, { passive: true });
    window.addEventListener('resize', this.onResize, { passive: true });
    window.addEventListener('load', this.refresh);
    document.fonts?.ready.then(this.refresh).catch(() => {});

    if ('ResizeObserver' in window) {
      this.ro = new ResizeObserver(() => {
        const h = document.documentElement.scrollHeight;
        if (Math.abs(h - this.lastDocH) > 1) {
          this.lastDocH = h;
          this.max = Math.max(0, h - window.innerHeight);
          this.scheduleMeasure(60);
        }
      });
      this.ro.observe(document.body);
    }

    this.measure();
    this.request();
  }

  /* ---------------- public API ---------------- */

  subscribe(fn: FrameListener) {
    this.listeners.add(fn);
    return () => {
      this.listeners.delete(fn);
    };
  }

  addScene(el: HTMLElement, opts: SceneOptions = {}, fromDom = false): () => void {
    const existing = this.scenes.find((s) => s.el === el);
    if (existing) {
      if (opts.onUpdate) existing.onUpdate = opts.onUpdate;
      if (opts.onMeasure) existing.onMeasure = opts.onMeasure;
      return () => this.removeScene(el);
    }
    const hxTrack = el.hasAttribute('data-hx') ? (el.querySelector('[data-hx-track]') as HTMLElement | null) : null;
    const scene: Scene = {
      el,
      mode: opts.mode || ((el.dataset.scene as SceneMode) || 'view'),
      top: 0,
      height: 0,
      start: 0,
      end: 1,
      p: -1,
      steps: opts.steps || Number(el.dataset.steps || 0),
      step: -1,
      hx: hxTrack ? { track: hxTrack, dist: 0 } : null,
      onUpdate: opts.onUpdate,
      onMeasure: opts.onMeasure,
      fromDom,
    };
    this.scenes.push(scene);
    this.measureScene(scene);
    this.updateScene(scene, this.y);
    return () => this.removeScene(el);
  }

  removeScene(el: HTMLElement) {
    this.scenes = this.scenes.filter((s) => s.el !== el);
  }

  /** Register every [data-scene] in the document and drop detached ones. */
  scan(root: ParentNode = document) {
    this.scenes = this.scenes.filter((s) => s.el.isConnected);
    root.querySelectorAll<HTMLElement>('[data-scene]').forEach((el) => {
      if (!this.scenes.some((s) => s.el === el)) this.addScene(el, {}, true);
    });
    this.measure();
  }

  scrollTo(y: number, immediate = false) {
    const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const to = Math.max(0, Math.min(max, y));
    if (immediate || !this.smoothEnabled) {
      this.animating = false;
      window.scrollTo({ top: to, behavior: 'instant' as ScrollBehavior });
      this.y = this.target = this.animY = window.scrollY;
      this.request();
      return;
    }
    if (!this.animating) this.animY = window.scrollY;
    this.target = to;
    this.animating = true;
    this.request();
  }

  /** Stop smoothing (e.g. while a modal is open). */
  stop() {
    this.stopped = true;
    this.animating = false;
  }

  resume() {
    this.stopped = false;
    this.sync();
  }

  /** Re-sync with the real scroll position (route changes, programmatic jumps). */
  sync() {
    this.animating = false;
    this.y = this.target = this.animY = window.scrollY;
    this.request();
  }

  refresh = () => {
    this.measure();
    this.request();
  };

  /* ---------------- input ---------------- */

  private onWheel = (e: WheelEvent) => {
    if (!this.smoothEnabled || this.stopped || e.defaultPrevented || e.ctrlKey) return;
    const html = document.documentElement;
    const body = document.body;
    if (body.style.overflow === 'hidden' || html.style.overflow === 'hidden' || html.hasAttribute('data-scroll-lock')) return;

    let dy = e.deltaY;
    const dx = e.deltaX;
    if (Math.abs(dx) > Math.abs(dy)) return; // horizontal gesture: leave native
    if (e.deltaMode === 1) dy *= LINE_HEIGHT;
    else if (e.deltaMode === 2) dy *= this.vh;
    if (dy === 0) return;

    if (canScrollNatively(e.target, dy)) return;

    e.preventDefault();
    if (!this.animating) {
      this.animY = window.scrollY;
      this.target = this.animY;
    }
    const max = Math.max(0, html.scrollHeight - window.innerHeight);
    this.target = Math.max(0, Math.min(max, this.target + dy));
    this.animating = true;
    this.request();
  };

  private onScroll = () => {
    if (this.animating && Math.abs(window.scrollY - this.lastSetY) > 2) {
      // Someone else scrolled (scrollbar drag, keyboard, router, find-in-page)
      this.animating = false;
    }
    if (!this.animating) {
      this.target = this.animY = window.scrollY;
    }
    this.request();
  };

  private onResize = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    // Ignore mobile URL-bar show/hide (height-only changes on touch devices)
    if (this.coarse && w === this.vw && Math.abs(h - this.vh) < 160) return;
    this.scheduleMeasure(120);
  };

  private scheduleMeasure(delay: number) {
    if (this.resizeTimer) clearTimeout(this.resizeTimer);
    this.resizeTimer = setTimeout(() => {
      this.resizeTimer = null;
      this.measure();
      this.request();
    }, delay);
  }

  /* ---------------- measurement ---------------- */

  private measure() {
    if (typeof window === 'undefined') return;
    this.vw = window.innerWidth;
    this.vh = window.innerHeight;
    this.scenes = this.scenes.filter((s) => s.el.isConnected);
    // Horizontal tracks change their own wrapper height, so size them first.
    for (const s of this.scenes) if (s.hx) this.measureHx(s);
    const sy = window.scrollY;
    for (const s of this.scenes) this.measureScene(s, sy);
    this.lastDocH = document.documentElement.scrollHeight;
    this.max = Math.max(0, this.lastDocH - this.vh);
    for (const s of this.scenes) {
      s.p = -1;
      s.step = -1;
      this.updateScene(s, window.scrollY);
    }
  }

  private measureHx(s: Scene) {
    const hx = s.hx!;
    if (this.reduced) {
      s.el.style.removeProperty('height');
      s.el.style.setProperty('--hx', '0px');
      hx.dist = 0;
      return;
    }
    const stage = hx.track.parentElement as HTMLElement;
    const dist = Math.max(0, hx.track.scrollWidth - stage.clientWidth);
    hx.dist = dist;
    s.el.style.setProperty('--hx', `${dist}px`);
    s.el.style.height = `${Math.round(dist + this.vh)}px`;
  }

  private measureScene(s: Scene, sy = window.scrollY) {
    const r = s.el.getBoundingClientRect();
    s.top = r.top + sy;
    s.height = s.el.offsetHeight || r.height;
    const vh = this.vh || window.innerHeight;
    switch (s.mode) {
      case 'pin':
        s.start = s.top;
        s.end = s.top + s.height - vh;
        break;
      case 'center':
        s.start = s.top - vh * 0.5;
        s.end = s.top + s.height - vh * 0.5;
        break;
      case 'enter':
        s.start = s.top - vh;
        s.end = s.top - vh * 0.15;
        break;
      default:
        s.start = s.top - vh;
        s.end = s.top + s.height;
    }
    if (s.end - s.start < 1) s.end = s.start + 1;
    s.onMeasure?.(s);
  }

  /* ---------------- frame ---------------- */

  private request() {
    if (!this.raf && typeof window !== 'undefined') this.raf = requestAnimationFrame(this.tick);
  }

  private tick = (t: number) => {
    this.raf = 0;
    const dt = this.lastT ? Math.min(0.05, (t - this.lastT) / 1000) : 1 / 60;
    this.lastT = t;

    if (this.animating) {
      const k = 1 - Math.exp(-dt * LERP_RATE);
      this.animY += (this.target - this.animY) * k;
      if (Math.abs(this.target - this.animY) < 0.4) {
        this.animY = this.target;
        this.animating = false;
      }
      window.scrollTo({ top: this.animY, behavior: 'instant' as ScrollBehavior });
      this.lastSetY = window.scrollY;
    }

    const y = window.scrollY;
    const vel = y - this.y;
    this.y = y;

    for (let i = 0; i < this.scenes.length; i++) this.updateScene(this.scenes[i], y);
    this.listeners.forEach((fn) => fn(y, vel));

    if (this.animating) this.request();
    else this.lastT = 0;
  };

  private updateScene(s: Scene, y: number) {
    const p = clamp01((y - s.start) / (s.end - s.start));
    if (Math.abs(p - s.p) > 0.0002 || (p !== s.p && (p === 0 || p === 1))) {
      s.p = p;
      s.el.style.setProperty('--p', p.toFixed(4));
      if (s.steps > 0) {
        const step = Math.min(s.steps - 1, Math.floor(p * s.steps));
        if (step !== s.step) {
          s.step = step;
          s.el.style.setProperty('--step', String(step));
          s.el.setAttribute('data-step', String(step));
        }
      }
      s.onUpdate?.(p, y, s);
    }
  }
}

let engine: MotionEngine | null = null;

export function getMotion(): MotionEngine {
  if (!engine) engine = new MotionEngine();
  return engine;
}

export type { MotionEngine };
