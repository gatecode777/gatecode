'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';

/**
 * Page change as particles, in the same mint/teal dust as the hero particle fields.
 *   Leave:  from the point you clicked, the page is erased cell by cell. Its text,
 *           images and buttons break into particles that blow outward and drift.
 *   Arrive: once the new page has rendered underneath, the drifting particles fly
 *           into the new page's layout and line up on a dot grid. The page then
 *           dissolves into view, again starting from the click point.
 * Two WebGL passes on one canvas: a dithered ink mask and a point cloud whose
 * motion is computed from time on the GPU. Particle positions are sampled from the
 * real layout (text line boxes, images, buttons) of the old and new page.
 * Internal links only; new tabs, downloads, menu toggles and same-page anchors are
 * left alone. Reduced motion gets a short fade instead.
 */

const COVER_MS = 900;
const REVEAL_MS = 1450;
// after the first page change of a visit the effect runs at ~1.4s so browsing stays quick
const COVER_FAST_MS = 560;
const REVEAL_FAST_MS = 880;
const CELL = 5; // px size of an erase cell; particles snap to the same grid
const BAND = 120; // px width of the dissolving edge
const MAX_PARTICLES = 16000;
const FRONT_POW = 2.2; // erase front: starts fast at the click, slows toward the corners

type Phase = 'idle' | 'cover' | 'hold' | 'reveal';

const PRECISION = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
`;

const NOISE = `
float h1(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float vnoise(vec2 p){vec2 i=floor(p);vec2 f=fract(p);vec2 u=f*f*(3.-2.*f);
  return mix(mix(h1(i),h1(i+vec2(1.,0.)),u.x),mix(h1(i+vec2(0.,1.)),h1(i+vec2(1.,1.)),u.x),u.y);}
`;

/* ---------- pass 1: the ink that erases the page ---------- */
const MASK_VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const MASK_FRAG = `${PRECISION}
uniform vec2 uRes;
uniform float uScale;
uniform vec2 uPt;
uniform float uCovR;
uniform float uRevR;
uniform float uBand;
uniform float uCell;
${NOISE}
void main(){
  vec2 px=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y)/uScale;
  vec2 cell=floor(px/uCell);
  vec2 cc=(cell+.5)*uCell;
  float dist=length(cc-uPt);
  // ragged front; each cell in the band flips at its own random moment (dither dissolve)
  float d=dist+(vnoise(cc/90.)-.5)*70.+uBand*h1(cell);
  float cov=step(d,uCovR);
  float clr=step(d,uRevR);
  float a=cov*(1.-clr);
  vec3 ink=vec3(.027,.067,.125)+vec3(.012,.06,.07)*exp(-dist/520.);
  // cells right at either front glow teal for a moment
  float e1=cov*(1.-smoothstep(0.,26.,uCovR-d));
  float e2=a*(1.-smoothstep(0.,26.,d-uRevR));
  vec3 col=ink+vec3(.1,.46,.44)*(e1*.55+e2*.65);
  gl_FragColor=vec4(col*a,a);
}`;

/* ---------- pass 2: the particles ---------- */
const PTS_VERT = `
attribute vec2 aHome;
attribute vec2 aTarget;
attribute vec4 aRand;
uniform vec2 uView;
uniform vec2 uPt;
uniform float uSpan;
uniform float uBand;
uniform float uCoverDur;
uniform float uTime;
uniform float uU;
uniform float uRevR;
uniform float uPx;
uniform float uPow;
varying float vA;
varying float vHot;
varying float vTint;
${NOISE}
float ease(float x){return x<.5?4.*x*x*x:1.-pow(-2.*x+2.,3.)/2.;}
float invFront(float y){return 1.-pow(max(1.-clamp(y,0.,1.),1e-6),1./uPow);}
vec2 rot(vec2 v,float a){float c=cos(a);float s=sin(a);return vec2(c*v.x-s*v.y,s*v.x+c*v.y);}
void main(){
  vec2 away=aHome-uPt;
  float L=length(away);
  // born when the erase front reaches this spot (same ragged front as the mask)
  float dRag=L+(vnoise(aHome/90.)-.5)*70.+uBand*aRand.y;
  float age=uTime-uCoverDur*invFront(dRag/uSpan);
  float ag=clamp(age,0.,8.);

  // blown outward from the click, then a slow swirl around it
  vec2 dir=L>1.?away/L:vec2(cos(aRand.x*6.283),sin(aRand.x*6.283));
  dir=rot(dir,(aRand.y-.5)*1.4);
  float k=1.-exp(-ag*2.4);
  vec2 p=aHome+dir*(40.+230.*aRand.z*aRand.z)*k;
  float w=ag*(.7+aRand.w*.9)+aRand.x*6.283;
  p+=vec2(sin(w),cos(w*1.3))*16.*k;
  p.y-=24.*ag*aRand.w;
  p=uPt+rot(p-uPt,.09*ag*(.5+.5*aRand.x));

  float hot=exp(-max(age,0.)*3.2);
  float a=step(0.,age)*smoothstep(0.,.05,age)*(.62+.38*aRand.w);
  a*=.85+.15*sin(uTime*2.2+aRand.x*40.);

  if(uU>=0.){
    // re-align: fly into the new page's layout, nearest to the click first
    float dT=length(aTarget-uPt);
    float s=.25*clamp(dT/uSpan,0.,1.)+.05*aRand.z;
    float l=(uU-s)/.4;
    float e=ease(clamp(l,0.,1.));
    p=mix(p,aTarget,e);
    a=mix(a,.82+.18*aRand.w,e);
    // then vanish as the new page dissolves in under them
    float dR=dT+(vnoise(aTarget/90.)-.5)*70.+uBand*aRand.y;
    float gone=smoothstep(-4.,26.,uRevR-dR);
    // a glint as each dot clicks into place, and again as the page burns through it
    hot=max(max(hot*(1.-e),exp(-abs(l-1.)*9.)*.75),exp(-abs(uRevR-dR)/34.)*e);
    a*=1.-gone;
  }

  vA=a;
  vHot=hot;
  vTint=aRand.x;
  gl_Position=vec4(p.x/uView.x*2.-1.,1.-p.y/uView.y*2.,0.,1.);
  gl_PointSize=a>.002?uPx*(1.25+1.35*aRand.w)*(1.+hot*.9):0.;
}`;
const PTS_FRAG = `
precision mediump float;
varying float vA;
varying float vHot;
varying float vTint;
void main(){
  vec2 c=gl_PointCoord-.5;
  float d=dot(c,c);
  if(d>.25||vA<.002) discard;
  float a=smoothstep(.25,.02,d)*vA;
  vec3 col=mix(vec3(.86,.95,.9),vec3(.37,.89,.85),smoothstep(.35,.75,vTint));
  col=mix(col,vec3(1.),vHot*.6);
  gl_FragColor=vec4(col*a,a);
}`;

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const front = (t: number) => 1 - Math.pow(1 - t, FRONT_POW);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

type Uniforms = Record<string, WebGLUniformLocation | null>;
type Gl = {
  gl: WebGLRenderingContext;
  mask: { prog: WebGLProgram; buf: WebGLBuffer; loc: number; u: Uniforms };
  pts: { prog: WebGLProgram; home: WebGLBuffer; target: WebGLBuffer; rand: WebGLBuffer; locs: [number, number, number]; u: Uniforms };
};

function program(gl: WebGLRenderingContext, vsrc: string, fsrc: string) {
  const shader = (type: number, src: string) => {
    const sh = gl.createShader(type);
    if (!sh) return null;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      if (process.env.NODE_ENV !== 'production') console.warn('[PageTransition]', gl.getShaderInfoLog(sh));
      return null;
    }
    return sh;
  };
  const vs = shader(gl.VERTEX_SHADER, vsrc);
  const fs = shader(gl.FRAGMENT_SHADER, fsrc);
  const prog = gl.createProgram();
  if (!vs || !fs || !prog) return null;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  return gl.getProgramParameter(prog, gl.LINK_STATUS) ? prog : null;
}

function makeGl(canvas: HTMLCanvasElement): Gl | null {
  const gl = canvas.getContext('webgl', {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    depth: false,
    stencil: false,
  }) as WebGLRenderingContext | null;
  if (!gl) return null;
  const mp = program(gl, MASK_VERT, MASK_FRAG);
  const pp = program(gl, PTS_VERT, PTS_FRAG);
  if (!mp || !pp) return null;
  const buffer = (data: Float32Array) => {
    const b = gl.createBuffer()!;
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);
    return b;
  };
  const rand = new Float32Array(MAX_PARTICLES * 4);
  for (let i = 0; i < rand.length; i++) rand[i] = Math.random();
  const uni = (prog: WebGLProgram, names: string[]) => Object.fromEntries(names.map((n) => [n, gl.getUniformLocation(prog, n)]));
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  return {
    gl,
    mask: {
      prog: mp,
      buf: buffer(new Float32Array([-1, -1, 3, -1, -1, 3])),
      loc: gl.getAttribLocation(mp, 'p'),
      u: uni(mp, ['uRes', 'uScale', 'uPt', 'uCovR', 'uRevR', 'uBand', 'uCell']),
    },
    pts: {
      prog: pp,
      home: buffer(new Float32Array(MAX_PARTICLES * 2)),
      target: buffer(new Float32Array(MAX_PARTICLES * 2)),
      rand: buffer(rand),
      locs: [gl.getAttribLocation(pp, 'aHome'), gl.getAttribLocation(pp, 'aTarget'), gl.getAttribLocation(pp, 'aRand')],
      u: uni(pp, ['uView', 'uPt', 'uSpan', 'uBand', 'uCoverDur', 'uTime', 'uU', 'uRevR', 'uPx', 'uPow']),
    },
  };
}

/**
 * Points spread over what is actually on screen: text line boxes (weighted up, they
 * are thin), images, buttons and fields, plus a light sprinkle over the background.
 * Snapped to the erase grid so the dots line up with the cells of the mask.
 */
function sampleLayout(n: number, w: number, h: number): Float32Array {
  const rects: number[] = [];
  const add = (r: DOMRect, weight: number) => {
    const x0 = Math.max(0, r.left);
    const y0 = Math.max(0, r.top);
    const x1 = Math.min(w, r.right);
    const y1 = Math.min(h, r.bottom);
    if (x1 - x0 < 2 || y1 - y0 < 2) return;
    rects.push(x0, y0, x1 - x0, y1 - y0, (x1 - x0) * (y1 - y0) * weight);
  };
  const onScreen = (r: DOMRect) => r.bottom > 0 && r.top < h && r.right > 0 && r.left < w && r.width > 0;

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  let visited = 0;
  for (let node = walker.nextNode(); node && visited < 6000 && rects.length < 15000; node = walker.nextNode()) {
    visited++;
    if (!node.textContent || !node.textContent.trim()) continue;
    const el = node.parentElement;
    if (!el || /^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE)$/.test(el.tagName)) continue;
    if (!onScreen(el.getBoundingClientRect())) continue;
    range.selectNodeContents(node);
    for (const r of Array.from(range.getClientRects())) add(r, 4);
  }
  document.querySelectorAll('img, video, svg, canvas, button, input, textarea, select, .fl-btn').forEach((el) => {
    if (el.classList.contains('pt-canvas')) return;
    const r = el.getBoundingClientRect();
    if (onScreen(r)) add(r, el.tagName === 'CANVAS' ? 0.2 : 1);
  });

  const count = rects.length / 5;
  const cum = new Float64Array(count);
  let total = 0;
  for (let i = 0; i < count; i++) cum[i] = total += rects[i * 5 + 4];

  const out = new Float32Array(n * 2);
  const snap = (v: number) => (Math.floor(v / CELL) + 0.5) * CELL;
  for (let i = 0; i < n; i++) {
    let x: number;
    let y: number;
    if (!count || Math.random() < 0.22) {
      x = Math.random() * w;
      y = Math.random() * h;
    } else {
      const pick = Math.random() * total;
      let lo = 0;
      let hi = count - 1;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (cum[mid] < pick) lo = mid + 1;
        else hi = mid;
      }
      const b = lo * 5;
      x = rects[b] + Math.random() * rects[b + 2];
      y = rects[b + 1] + Math.random() * rects[b + 3];
    }
    out[i * 2] = snap(x);
    out[i * 2 + 1] = snap(y);
  }
  return out;
}

type Seek = (phase: 'cover' | 'hold' | 'reveal' | null, t?: number, x?: number, y?: number) => void;

export default function PageTransition() {
  const router = useRouter();
  const path = usePathname();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fadeRef = useRef<HTMLDivElement>(null);
  const arriveRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const fade = fadeRef.current;
    if (!canvas || !fade) return;

    const s = {
      phase: 'idle' as Phase,
      x: 0,
      y: 0,
      maxR: 0,
      n: 0,
      t0: 0, // cover start
      start: 0, // current phase start
      raf: 0,
      arrived: false,
      arrivedAt: 0,
      scale: 1,
      cover: COVER_MS,
      reveal: REVEAL_MS,
      runs: 0,
      timers: [] as number[],
    };
    let ctx: Gl | null = null;
    let broken = false;
    let enabled: number[] = [];

    const ensureGl = () => {
      if (ctx || broken) return ctx;
      ctx = makeGl(canvas);
      if (!ctx) broken = true;
      return ctx;
    };

    const size = () => {
      s.scale = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(window.innerWidth * s.scale);
      canvas.height = Math.round(window.innerHeight * s.scale);
    };

    const attribs = (gl: WebGLRenderingContext, list: [number, WebGLBuffer, number][]) => {
      enabled.forEach((l) => gl.disableVertexAttribArray(l));
      enabled = [];
      for (const [loc, buf, comps] of list) {
        if (loc < 0) continue;
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, comps, gl.FLOAT, false, 0, 0);
        enabled.push(loc);
      }
    };

    const upload = (which: 'home' | 'target') => {
      if (!ctx) return;
      const { gl, pts } = ctx;
      gl.bindBuffer(gl.ARRAY_BUFFER, pts[which]);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, sampleLayout(s.n, window.innerWidth, window.innerHeight));
    };

    /** covR / revR: front radii of the erase and the reveal; u: re-align progress (-1 = not yet) */
    const draw = (covR: number, revR: number, time: number, u: number) => {
      if (!ctx) return;
      const { gl, mask, pts } = ctx;
      const span = s.maxR + BAND;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      gl.useProgram(mask.prog);
      attribs(gl, [[mask.loc, mask.buf, 2]]);
      gl.uniform2f(mask.u.uRes, canvas.width, canvas.height);
      gl.uniform1f(mask.u.uScale, s.scale);
      gl.uniform2f(mask.u.uPt, s.x, s.y);
      gl.uniform1f(mask.u.uCovR, covR);
      gl.uniform1f(mask.u.uRevR, revR);
      gl.uniform1f(mask.u.uBand, BAND);
      gl.uniform1f(mask.u.uCell, CELL);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      gl.useProgram(pts.prog);
      attribs(gl, [
        [pts.locs[0], pts.home, 2],
        [pts.locs[1], pts.target, 2],
        [pts.locs[2], pts.rand, 4],
      ]);
      gl.uniform2f(pts.u.uView, window.innerWidth, window.innerHeight);
      gl.uniform2f(pts.u.uPt, s.x, s.y);
      gl.uniform1f(pts.u.uSpan, span);
      gl.uniform1f(pts.u.uBand, BAND);
      gl.uniform1f(pts.u.uCoverDur, s.cover / 1000);
      gl.uniform1f(pts.u.uTime, time);
      gl.uniform1f(pts.u.uU, u);
      gl.uniform1f(pts.u.uRevR, revR);
      gl.uniform1f(pts.u.uPx, s.scale);
      gl.uniform1f(pts.u.uPow, FRONT_POW);
      gl.drawArrays(gl.POINTS, 0, s.n);
    };

    const span = () => s.maxR + BAND;
    const FULL = () => span() + 400;
    const NONE = -1e5;

    // one frame; cover/reveal t runs 0..1, hold uses seconds since the cover began
    const paint = (phase: 'cover' | 'hold' | 'reveal', t: number, seconds: number) => {
      if (phase === 'cover') draw(span() * front(clamp01(t)), NONE, seconds, -1);
      else if (phase === 'hold') draw(FULL(), NONE, seconds, -1);
      else draw(FULL(), span() * easeInOut(clamp01((t - 0.52) / 0.48)), seconds, t);
    };

    const hide = () => {
      s.phase = 'idle';
      cancelAnimationFrame(s.raf);
      canvas.dataset.on = 'false';
    };

    const frame = (now: number) => {
      const sec = (now - s.t0) / 1000;
      if (s.phase === 'cover') {
        const t = (now - s.start) / s.cover;
        paint('cover', t, sec);
        if (t >= 1) s.phase = 'hold';
      } else if (s.phase === 'hold') {
        paint('hold', 0, sec);
        // let the new page render under the cover, then read its layout
        if (s.arrived && now - s.arrivedAt > (s.runs > 1 ? 60 : 120)) {
          upload('target');
          s.phase = 'reveal';
          s.start = performance.now();
        }
      } else if (s.phase === 'reveal') {
        const t = (now - s.start) / s.reveal;
        paint('reveal', Math.min(t, 1), sec);
        if (t >= 1) return hide();
      } else return;
      s.raf = requestAnimationFrame(frame);
    };

    const clearTimers = () => {
      s.timers.forEach((id) => window.clearTimeout(id));
      s.timers = [];
    };

    arriveRef.current = () => {
      if (s.phase === 'idle') return;
      s.arrived = true;
      s.arrivedAt = performance.now();
      if (fade.dataset.on === 'in') {
        fade.dataset.on = 'out';
        s.timers.push(
          window.setTimeout(() => {
            fade.dataset.on = 'false';
            s.phase = 'idle';
          }, 260)
        );
      }
    };

    const prepare = (x: number, y: number, withTargets = false) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      s.x = x;
      s.y = y;
      s.maxR = Math.hypot(Math.max(x, w - x), Math.max(y, h - y)) * 1.02 + 40;
      s.n = Math.round(Math.min(MAX_PARTICLES, Math.max(3500, (w * h) / 95)));
      upload('home');
      if (withTargets) upload('target'); // otherwise read from the new page on arrival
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
      const href = url.pathname + url.search + url.hash;

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        // gentle version: a short fade to dark and back, no movement
        e.preventDefault();
        if (s.phase !== 'idle') return;
        s.phase = 'hold';
        s.arrived = false;
        clearTimers();
        fade.dataset.on = 'in';
        s.timers.push(
          window.setTimeout(() => router.push(href), 170),
          window.setTimeout(() => arriveRef.current?.(), 8000)
        );
        return;
      }

      size();
      if (!ensureGl()) return; // no WebGL: plain navigation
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
      prepare(x, y);
      const first = s.runs++ === 0;
      s.cover = first ? COVER_MS : COVER_FAST_MS;
      s.reveal = first ? REVEAL_MS : REVEAL_FAST_MS;
      s.arrived = false;
      s.phase = 'cover';
      s.t0 = s.start = performance.now();
      canvas.dataset.on = 'true';
      clearTimers();
      router.prefetch(href);
      cancelAnimationFrame(s.raf);
      s.raf = requestAnimationFrame(frame);
      s.timers.push(
        window.setTimeout(() => router.push(href), s.cover),
        // never leave the page covered if navigation stalls
        window.setTimeout(() => arriveRef.current?.(), 8000)
      );
    };

    // dev only: freeze one frame for screenshots, e.g. __ptSeek('cover', 0.5, 600, 300)
    const holder = window as unknown as { __ptSeek?: Seek };
    if (process.env.NODE_ENV !== 'production') {
      holder.__ptSeek = (phase, t = 0.5, x = window.innerWidth / 2, y = window.innerHeight / 2) => {
        cancelAnimationFrame(s.raf);
        if (!phase) return hide();
        size();
        if (!ensureGl()) return;
        prepare(x, y, true);
        canvas.dataset.on = 'true';
        s.cover = COVER_MS;
        s.reveal = REVEAL_MS;
        const cover = COVER_MS / 1000;
        const sec = phase === 'cover' ? t * cover : phase === 'hold' ? cover + 0.4 : cover + 0.4 + t * (REVEAL_MS / 1000);
        paint(phase, t, sec);
      };
    }

    const onLost = (ev: Event) => {
      ev.preventDefault();
      ctx = null;
      broken = true;
      hide();
    };

    window.addEventListener('resize', size);
    canvas.addEventListener('webglcontextlost', onLost);
    document.addEventListener('click', onClick, true);
    return () => {
      window.removeEventListener('resize', size);
      canvas.removeEventListener('webglcontextlost', onLost);
      document.removeEventListener('click', onClick, true);
      cancelAnimationFrame(s.raf);
      clearTimers();
      arriveRef.current = null;
      delete holder.__ptSeek;
    };
  }, [router]);

  useEffect(() => {
    arriveRef.current?.();
  }, [path]);

  return (
    <>
      <canvas ref={canvasRef} className="pt-canvas" data-on="false" aria-hidden="true" />
      <div ref={fadeRef} className="pt-fade" data-on="false" aria-hidden="true" />
    </>
  );
}
