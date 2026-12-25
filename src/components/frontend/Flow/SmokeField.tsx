'use client';

import { useEffect, useRef } from 'react';
import type { ShapeName } from './smokeShapes';

// Shared Web Worker + main-thread caches so point clouds and random attributes
// are built off the main thread once per (shape, count) without blocking TBT.
let worker: Worker | null = null;
let workerFailed = false;
let nextReqId = 1;
const pending = new Map<number, { resolve: (d: Float32Array) => void; reject: (e: unknown) => void }>();
const shapeCache = new Map<string, Promise<Float32Array>>();
const rndCache = new Map<number, Promise<Float32Array>>();

function buildRndSync(n: number) {
  const rnd = new Float32Array(n * 4);
  let seed = 12345;
  for (let i = 0; i < rnd.length; i++) {
    seed = (seed * 16807) % 2147483647;
    rnd[i] = seed / 2147483647;
  }
  return rnd;
}

function getWorker(): Worker | null {
  if (workerFailed || typeof Worker === 'undefined') return null;
  if (worker) return worker;
  try {
    worker = new Worker(new URL('./smokeWorker.ts', import.meta.url));
    worker.onmessage = (e: MessageEvent<{ id: number; data: Float32Array }>) => {
      const p = pending.get(e.data.id);
      if (p) {
        pending.delete(e.data.id);
        p.resolve(e.data.data);
      }
    };
    worker.onerror = (err) => {
      workerFailed = true;
      worker?.terminate();
      worker = null;
      pending.forEach((p) => p.reject(err));
      pending.clear();
    };
    return worker;
  } catch {
    workerFailed = true;
    return null;
  }
}

function loadShape(name: ShapeName, n: number): Promise<Float32Array> {
  const key = `${name}:${n}`;
  let p = shapeCache.get(key);
  if (p) return p;
  const w = getWorker();
  if (w) {
    const id = nextReqId++;
    p = new Promise<Float32Array>((resolve, reject) => {
      pending.set(id, { resolve, reject });
      w.postMessage({ id, kind: 'shape', name, n });
    }).catch(async () => (await import('./smokeShapes')).buildShape(name, n));
  } else {
    p = import('./smokeShapes').then((m) => m.buildShape(name, n));
  }
  shapeCache.set(key, p);
  return p;
}

function loadRnd(n: number): Promise<Float32Array> {
  let p = rndCache.get(n);
  if (p) return p;
  const w = getWorker();
  if (w) {
    const id = nextReqId++;
    p = new Promise<Float32Array>((resolve, reject) => {
      pending.set(id, { resolve, reject });
      w.postMessage({ id, kind: 'rnd', n });
    }).catch(() => buildRndSync(n));
  } else {
    p = Promise.resolve(buildRndSync(n));
  }
  rndCache.set(n, p);
  return p;
}

type Props = {
  /** Shapes to morph between. With more than one, the active index follows `data-step`
   *  on the closest `[data-steps]` ancestor (set by the scroll engine), or `auto` cycling. */
  shapes: ShapeName[];
  /** Particle count on capable hardware (scaled down on small / weak devices). */
  count?: number;
  /** Cycle shapes every N ms instead of following the scroll step. */
  auto?: number;
  className?: string;
  /** Base particle color (linear 0–1 rgb). */
  color?: [number, number, number];
  /** Camera tilt in radians (more negative looks further down onto the shape). */
  pitch?: number;
  /** Continuous spin around the vertical axis, radians per second. */
  spin?: number;
  /** Amplitude of the rolling wave applied to the cloud (for terrain shapes). */
  wave?: number;
  /** Point size multiplier. */
  size?: number;
};

const VERT = `
attribute vec3 aFrom;
attribute vec3 aTo;
attribute vec4 aRand;
uniform float uMix;
uniform float uTime;
uniform float uAspect;
uniform float uPx;
uniform float uHover;
uniform float uFit;
uniform vec2 uMouse;
uniform vec2 uVel;
uniform vec2 uRot;
uniform float uWave;
varying float vAlpha;
varying float vHot;

mat3 rotY(float a){ float c=cos(a), s=sin(a); return mat3(c,0.,-s, 0.,1.,0., s,0.,c); }
mat3 rotX(float a){ float c=cos(a), s=sin(a); return mat3(1.,0.,0., 0.,c,s, 0.,-s,c); }

void main(){
  // staggered morph: every particle leaves at its own moment
  float t = clamp(uMix * 1.6 - aRand.w * 0.6, 0.0, 1.0);
  t = t * t * (3.0 - 2.0 * t);
  vec3 p = mix(aFrom, aTo, t);

  // dissolve into smoke mid-flight, reform at the end
  float scatter = sin(t * 3.14159);
  p += (aRand.xyz - 0.5) * scatter * 1.1;

  // curling drift — keeps the cloud alive even when still
  float ph = aRand.w * 6.2831;
  float amp = 0.022 + scatter * 0.06 + aRand.x * 0.018;
  p += vec3(
    sin(uTime * 0.42 + p.y * 2.3 + ph),
    cos(uTime * 0.35 + p.x * 1.9 + ph * 1.3),
    sin(uTime * 0.29 + p.z * 2.1 + ph * 0.7)
  ) * amp;
  // rolling terrain
  p.y += uWave * (sin(p.x * 1.6 + uTime * 0.7) * 0.6 + cos(p.z * 2.2 - uTime * 0.5) * 0.4 + sin((p.x + p.z) * 3.1 + uTime * 1.1) * 0.18);

  p = rotX(uRot.x) * rotY(uRot.y) * p;
  p *= uFit;

  float depth = p.z + 3.4;
  vec2 ndc = p.xy * (2.6 / depth);
  ndc.x /= uAspect;

  // cursor: push particles aside and swirl them like a hand through smoke
  vec2 d = ndc - uMouse;
  d.x *= uAspect;
  float r2 = dot(d, d);
  float f = exp(-r2 * 14.0) * uHover;
  vec2 dir = d / (sqrt(r2) + 1e-4);
  vec2 push = dir * f * (0.1 + aRand.z * 0.12) + vec2(-dir.y, dir.x) * f * 0.07 + uVel * f * 1.4;
  push.x /= uAspect;
  ndc += push;

  gl_Position = vec4(ndc, 0.0, 1.0);
  gl_PointSize = uPx * (0.65 + aRand.w * 0.9) * (3.4 / depth);
  vAlpha = (0.32 + aRand.y * 0.55) * smoothstep(5.2, 2.2, depth);
  vHot = f;
}
`;

const FRAG = `
precision mediump float;
uniform vec3 uColor;
uniform float uFade;
varying float vAlpha;
varying float vHot;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float d = dot(c, c);
  if (d > 0.25) discard;
  float a = smoothstep(0.25, 0.02, d) * vAlpha * uFade;
  vec3 col = mix(uColor, vec3(0.37, 0.89, 0.85), clamp(vHot * 1.4, 0.0, 1.0));
  gl_FragColor = vec4(col * a, a);
}
`;

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    if (!gl.isContextLost()) console.warn('[SmokeField]', gl.getShaderInfoLog(s));
    return null;
  }
  return s;
}

type StartOptions = Required<Pick<Props, 'count' | 'color' | 'pitch' | 'spin' | 'wave' | 'size'>> & {
  list: ShapeName[];
  auto?: number;
};

/** Run `fn` when the main thread is idle (falls back to a short timeout on Safari). */
function whenIdle(fn: () => void) {
  const w = window as Window & {
    requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
    cancelIdleCallback?: (id: number) => void;
  };
  if (w.requestIdleCallback && w.cancelIdleCallback) {
    const id = w.requestIdleCallback(fn, { timeout: 2000 });
    return () => w.cancelIdleCallback!(id);
  }
  const id = window.setTimeout(fn, 50);
  return () => window.clearTimeout(id);
}

// Fields that have not started yet are warmed up one by one once the page has
// settled, in idle time: neither the first load nor a scroll pays for building
// clouds, compiling shaders and the GPU's first draw. A fast scroller still
// gets a field on demand when it comes near.
const warmQueue: (() => void)[] = [];
let warmTimer = 0;
function queueWarm(fn: () => void) {
  warmQueue.push(fn);
  if (warmTimer) return;
  warmTimer = window.setTimeout(() => {
    const next = () => {
      const run = warmQueue.shift();
      if (!run) {
        warmTimer = 0;
        return;
      }
      run();
      whenIdle(next);
    };
    whenIdle(next);
  }, 6000);
}
function unqueueWarm(fn: () => void) {
  const i = warmQueue.indexOf(fn);
  if (i >= 0) warmQueue.splice(i, 1);
}

// Draw at most ~60 times a second: on 120 Hz screens every other frame is skipped,
// which halves the GPU work without any visible difference for slow-moving smoke.
const MIN_FRAME_MS = 10.5;

/** Creates the WebGL program, buffers and loops for one canvas. Returns a disposer. */
function startField(canvas: HTMLCanvasElement, o: StartOptions): (() => void) | undefined {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: true, premultipliedAlpha: true, powerPreference: 'low-power' });
  if (!gl) {
    canvas.dataset.fallback = 'true';
    return;
  }

  const html = document.documentElement;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const small = window.innerWidth < 900;
  const lite = html.classList.contains('gc-lite');
  const n = Math.floor(o.count * (lite ? 0.35 : small ? 0.5 : 1));
  const list = o.list;

  // step from the scroll engine decides which cloud is needed first
  const host = canvas.closest<HTMLElement>('[data-steps]');
  const follow = !!host && list.length > 1 && !o.auto;
  const first = follow ? Number(host!.dataset.step || 0) % list.length : 0;

  // Only the first cloud and rnd buffer are built now (in a shared Web Worker
  // so the main thread stays unblocked); the rest follow in idle slots.
  let disposed = false;
  const clouds: (Float32Array | undefined)[] = list.map(() => undefined);
  let cleanupInner: (() => void) | undefined;

  const init = async () => {
    const [firstCloud, rnd] = await Promise.all([loadShape(list[first], n), loadRnd(n)]);
    if (disposed) return;
    clouds[first] = firstCloud;

    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs || disposed) return;
    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const bufs: WebGLBuffer[] = [];
    const mkBuf = (data: Float32Array, name: string, size: number, usage: number) => {
      const buf = gl.createBuffer()!;
      bufs.push(buf);
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, data, usage);
      const loc = gl.getAttribLocation(prog, name);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
      return buf;
    };
    const fromBuf = mkBuf(clouds[first]!, 'aFrom', 3, gl.DYNAMIC_DRAW);
    const toBuf = mkBuf(clouds[first]!, 'aTo', 3, gl.DYNAMIC_DRAW);
    mkBuf(rnd, 'aRand', 4, gl.STATIC_DRAW);

    const U = (name: string) => gl.getUniformLocation(prog, name);
    const u = {
      mix: U('uMix'),
      time: U('uTime'),
      aspect: U('uAspect'),
      px: U('uPx'),
      hover: U('uHover'),
      fit: U('uFit'),
      mouse: U('uMouse'),
      vel: U('uVel'),
      rot: U('uRot'),
      color: U('uColor'),
      fade: U('uFade'),
      wave: U('uWave'),
    };
    gl.uniform3f(u.color, o.color[0], o.color[1], o.color[2]);
    gl.uniform1f(u.wave, o.wave);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.disable(gl.DEPTH_TEST);

    // ---- state ----
    let current = first; // shape currently being morphed towards
    let fromData = clouds[first]!;
    let scratch: Float32Array | null = null;
    let mixV = 1;
    let fade = 0;
    const mouse = { x: 0, y: 0, tx: 0, ty: 0, vx: 0, vy: 0, hover: 0, thover: 0 };
    let dpr = 1;
    let aspect = 1;
    let visible = false;
    let raf = 0;
    const t0 = performance.now();
    let last = t0;

    const resize = () => {
      // 1.5x is plenty for soft points and saves ~45% of the pixels on 2x/3x screens
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const cw = Math.max(1, Math.round(w * dpr));
      const ch = Math.max(1, Math.round(h * dpr));
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw;
        canvas.height = ch;
      }
      aspect = w / Math.max(1, h);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(u.aspect, aspect);
      // keep the shape inside narrow (portrait) frames
      gl.uniform1f(u.fit, Math.min(1, aspect * 0.95));
      gl.uniform1f(u.px, 1.25 * o.size * dpr);
    };

    let wanted = current; // latest requested shape; a slower, older request is dropped
    const goTo = async (idx: number) => {
      idx = ((idx % list.length) + list.length) % list.length;
      wanted = idx;
      if (idx === current) return;
      const target = (clouds[idx] ??= await loadShape(list[idx], n));
      if (disposed || gl.isContextLost() || idx !== wanted || idx === current) return;
      // start the new morph from wherever the particles roughly are now
      let start = clouds[current]!;
      if (mixV < 1) {
        const e = mixV * mixV * (3 - 2 * mixV);
        const to = clouds[current]!;
        scratch ??= new Float32Array(n * 3);
        for (let i = 0; i < scratch.length; i++) scratch[i] = fromData[i] + (to[i] - fromData[i]) * e;
        start = scratch.slice();
      }
      fromData = start;
      gl.bindBuffer(gl.ARRAY_BUFFER, fromBuf);
      gl.bufferData(gl.ARRAY_BUFFER, start, gl.DYNAMIC_DRAW);
      gl.bindBuffer(gl.ARRAY_BUFFER, toBuf);
      gl.bufferData(gl.ARRAY_BUFFER, target, gl.DYNAMIC_DRAW);
      current = idx;
      mixV = 0;
      kick();
    };

    const frame = (now: number) => {
      raf = 0;
      if (disposed || gl.isContextLost()) return;
      if (now - last < MIN_FRAME_MS && fade > 0) {
        if (visible && !reduce) raf = requestAnimationFrame(frame);
        return;
      }
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const time = reduce ? 0 : (now - t0) / 1000;

      mixV = Math.min(1, mixV + dt / (reduce ? 0.01 : 1.9));
      fade = Math.min(1, fade + dt / 1.2);

      const k = 1 - Math.pow(0.0015, dt);
      const px = mouse.x;
      const py = mouse.y;
      mouse.x += (mouse.tx - mouse.x) * k;
      mouse.y += (mouse.ty - mouse.y) * k;
      mouse.vx += (mouse.x - px - mouse.vx) * 0.2;
      mouse.vy += (mouse.y - py - mouse.vy) * 0.2;
      mouse.hover += (mouse.thover - mouse.hover) * (1 - Math.pow(0.02, dt));

      const yaw = -0.38 + (reduce ? 0 : o.spin ? time * o.spin : Math.sin(time * 0.16) * 0.32) + mouse.x * 0.3 * mouse.hover;
      const tilt = o.pitch + (reduce ? 0 : Math.sin(time * 0.11) * 0.08) + mouse.y * 0.15 * mouse.hover;

      gl.uniform1f(u.mix, mixV);
      gl.uniform1f(u.time, time);
      gl.uniform1f(u.hover, reduce ? 0 : mouse.hover);
      gl.uniform2f(u.mouse, mouse.x, mouse.y);
      gl.uniform2f(u.vel, mouse.vx, mouse.vy);
      gl.uniform2f(u.rot, tilt, yaw);
      gl.uniform1f(u.fade, fade);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.POINTS, 0, n);

      if (visible && !reduce) raf = requestAnimationFrame(frame);
    };
    const kick = () => {
      if (!raf) {
        if (!visible || reduce) last = performance.now() - 1000 / 60;
        raf = requestAnimationFrame(frame);
      }
    };

    // ---- inputs ----
    const onMove = (e: PointerEvent) => {
      if (!visible) return; // off-screen fields ignore the pointer entirely
      const rect = canvas.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      mouse.tx = x;
      mouse.ty = y;
      mouse.thover = Math.abs(x) < 1.15 && Math.abs(y) < 1.15 ? 1 : 0;
      if (reduce) kick();
    };
    const onLeave = () => {
      mouse.thover = 0;
      mouse.tx *= 0.3;
      mouse.ty *= 0.3;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);

    // step from the scroll engine
    let mo: MutationObserver | null = null;
    if (follow) {
      mo = new MutationObserver(() => {
        void goTo(Number(host!.dataset.step || 0));
      });
      mo.observe(host!, { attributes: true, attributeFilter: ['data-step'] });
      // the step may have changed while the first cloud was loading
      void goTo(Number(host!.dataset.step || 0));
    }
    let timer: ReturnType<typeof setInterval> | undefined;
    if (o.auto && list.length > 1) timer = setInterval(() => visible && void goTo(current + 1), o.auto);

    // build the remaining clouds in the background (off main thread via worker)
    let cancelIdle: (() => void) | null = null;
    const buildNext = () => {
      cancelIdle = null;
      const i = clouds.findIndex((c) => !c);
      if (i < 0 || disposed) return;
      void loadShape(list[i], n).then((data) => {
        if (disposed) return;
        clouds[i] = data;
        cancelIdle = whenIdle(buildNext);
      });
    };
    if (list.length > 1) cancelIdle = whenIdle(buildNext);

    // only animate while on screen
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (visible) kick();
      },
      { rootMargin: '80px' }
    );
    io.observe(canvas);
    const ro = new ResizeObserver(() => {
      resize();
      kick();
    });
    ro.observe(canvas);
    resize();
    kick();

    cleanupInner = () => {
      cancelAnimationFrame(raf);
      cancelIdle?.();
      if (timer) clearInterval(timer);
      mo?.disconnect();
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      // free GPU memory but keep the context: a remount (React dev / HMR) reuses this canvas
      bufs.forEach((b) => gl.deleteBuffer(b));
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  };

  void init();

  return () => {
    disposed = true;
    cleanupInner?.();
  };
}

export default function SmokeField({ shapes, count = 60000, auto, className, color = [0.86, 0.95, 0.9], pitch = -0.42, spin = 0, wave = 0, size = 1 }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shapesKey = shapes.join(',');
  const colorKey = color.join(',');

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const opts: StartOptions = {
      list: shapesKey.split(',') as ShapeName[],
      count,
      auto,
      color: colorKey.split(',').map(Number) as [number, number, number],
      pitch,
      spin,
      wave,
      size,
    };
    let dispose: (() => void) | undefined;
    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      unqueueWarm(warm);
      near.disconnect();
      dispose = startField(canvas, opts);
    };
    const warm = () => {
      // skip fields that are not rendered at all (e.g. the services plate on phones)
      if (canvas.offsetParent !== null || canvas.getClientRects().length) start();
    };

    // Nothing is built until the field is about one screen away, so the page
    // opens with only the hero's cloud instead of all of them at once.
    const near = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        near.disconnect();
        start();
      },
      { rootMargin: '100% 0px 100% 0px' }
    );
    near.observe(canvas);
    queueWarm(warm);

    // mobile browsers drop WebGL contexts under memory pressure: rebuild when it comes back
    const onLost = (e: Event) => {
      e.preventDefault();
      dispose?.();
      dispose = undefined;
    };
    const onRestored = () => {
      if (started && !dispose) dispose = startField(canvas, opts);
    };
    canvas.addEventListener('webglcontextlost', onLost);
    canvas.addEventListener('webglcontextrestored', onRestored);

    return () => {
      near.disconnect();
      unqueueWarm(warm);
      canvas.removeEventListener('webglcontextlost', onLost);
      canvas.removeEventListener('webglcontextrestored', onRestored);
      dispose?.();
    };
  }, [shapesKey, colorKey, count, auto, pitch, spin, wave, size]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
