'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';

/**
 * Page change as blue fire.
 *   Leave  ("joop"): a flame ignites where you clicked and bursts outward until the
 *                    screen is charred dark.
 *   Arrive ("woop"): the new page loads underneath, and the fire collapses back inward
 *                    to the same point, ending in a small flash.
 * One full-screen WebGL fragment shader (noise-driven flame tongues, sparks, smoky char),
 * created lazily on the first click. Internal links only; new tabs, downloads, menu
 * toggles and same-page anchors are left alone. Reduced motion gets a short fade instead.
 */

const COVER_MS = 780;
const REVEAL_MS = 960;
const FLASH_TAIL = 0.14; // reveal runs a little past 1 for the closing flash

type Phase = 'idle' | 'cover' | 'hold' | 'reveal';

const VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';

const FRAG = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uRes;
uniform vec2 uPt;
uniform float uR;
uniform float uScale;
uniform float uTime;
uniform float uDir;
uniform float uFlash;

float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p);vec2 f=fract(p);vec2 u=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),u.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),u.x),u.y);}
float fbm(vec2 p){float v=0.;float a=.5;mat2 m=mat2(1.6,1.2,-1.2,1.6);
  for(int i=0;i<5;i++){v+=a*noise(p);p=m*p;a*=.5;}return v;}
vec3 fire(float k){
  vec3 c=mix(vec3(.01,.03,.24),vec3(.05,.26,.98),smoothstep(0.,.32,k));
  c=mix(c,vec3(.24,.74,1.),smoothstep(.32,.7,k));
  return mix(c,vec3(.9,.98,1.),smoothstep(.7,1.,k));
}
void main(){
  vec2 px=gl_FragCoord.xy/uScale;
  vec2 pt=uPt/uScale;
  vec2 d=px-pt;
  float dist=length(d);
  vec2 dir=d/max(dist,1.);
  vec2 q=px/240.;
  float t=uTime;

  // ragged burning edge (moves outward on leave, inward on arrive)
  float amp=min(uR*.3,60.)+uR*.05;
  float warp=fbm(q*1.2+vec2(t*.12,-t*.09));
  float edgeN=(fbm(q*2.3-dir*t*.8*uDir+warp*1.4)-.5)*2.*amp;
  float e=dist-uR+edgeN;
  float inside=1.-smoothstep(-1.5,1.5,e);

  // flames rise from the edge. Solve exactly where the burning edge sits directly
  // below this pixel (upper arc, or lower arc when we're inside the char) and light
  // the pixel by its height above it, so tongues climb up and sway like real fire.
  float tn=fbm(vec2(px.x/55.,px.y/150.-t*2.4)+warp*.6);
  float L=(40.+220.*pow(tn,1.4))*clamp(uR/90.,.35,1.);
  float w=7.+7.*tn;
  float fl=exp(-e*e/(w*w));
  float Rp=uR-edgeN;
  float sway=(noise(vec2(px.y/45.-t*2.2,px.x/90.))-.5)*30.;
  float dx=px.x+sway-pt.x;
  float dy=px.y-pt.y;
  float hw=Rp*Rp-dx*dx;
  if(hw>0.){
    float r=sqrt(hw);
    float s1=dy-r;
    float s2=dy+r;
    float h=s1>0.?s1:(s2>0.?s2:-1.);
    if(h>0.) fl=max(fl,pow(clamp(1.-h/L,0.,1.),1.3)*smoothstep(0.,24.,r));
  }
  fl*=.72+.28*fbm(vec2(px.x/28.,px.y/60.-t*3.6));

  // sparks drifting up and away
  float sp=noise(q*40.-vec2(dir.x*.5,1.)*t*30.);
  float spark=smoothstep(.9,.985,sp)*(1.-smoothstep(0.,220.,abs(e)))*clamp(uR/60.,0.,1.);

  // charred cover: smoky ink with a glowing rim just inside the edge
  float rim=exp(min(e,0.)/24.)*inside;
  float smoke=fbm(q*1.5+vec2(t*.04,t*.07));
  vec3 ink=vec3(.027,.067,.125);
  vec3 cover=ink*(.7+.6*smoke)+vec3(.03,.16,.55)*rim+vec3(.45,.8,1.)*pow(rim,4.)*smoothstep(.4,.7,warp);

  vec3 col=cover*inside;
  float a=inside;
  float fa=smoothstep(.03,.32,fl);
  col+=fire(fl)*fa;
  a=max(a,fa*.88);
  col+=vec3(.55,.85,1.)*spark;
  a=max(a,spark*.85);
  float fla=uFlash*exp(-dist/70.);
  col+=vec3(.6,.88,1.)*fla;
  a=max(a,fla);
  gl_FragColor=vec4(min(col,vec3(1.)),clamp(a,0.,1.));
}`;

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

type Gl = {
  gl: WebGLRenderingContext;
  u: Record<'res' | 'pt' | 'r' | 'scale' | 'time' | 'dir' | 'flash', WebGLUniformLocation | null>;
};

function makeGl(canvas: HTMLCanvasElement): Gl | null {
  const gl = canvas.getContext('webgl', {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    depth: false,
    stencil: false,
  }) as WebGLRenderingContext | null;
  if (!gl) return null;
  const shader = (type: number, src: string) => {
    const sh = gl.createShader(type);
    if (!sh) return null;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null;
  };
  const vs = shader(gl.VERTEX_SHADER, VERT);
  const fs = shader(gl.FRAGMENT_SHADER, FRAG);
  const prog = gl.createProgram();
  if (!vs || !fs || !prog) return null;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const at = (n: string) => gl.getUniformLocation(prog, n);
  return {
    gl,
    u: { res: at('uRes'), pt: at('uPt'), r: at('uR'), scale: at('uScale'), time: at('uTime'), dir: at('uDir'), flash: at('uFlash') },
  };
}

type Seek = (phase: 'cover' | 'reveal' | null, t?: number, x?: number, y?: number) => void;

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
      start: 0,
      raf: 0,
      arrived: false,
      arrivedAt: 0,
      scale: 1,
      timers: [] as number[],
    };
    let ctx: Gl | null = null;
    let broken = false;

    const ensureGl = () => {
      if (ctx || broken) return ctx;
      ctx = makeGl(canvas);
      if (!ctx) broken = true;
      return ctx;
    };

    const size = () => {
      s.scale = Math.min(window.devicePixelRatio || 1, 1.5) * 0.7;
      canvas.width = Math.round(window.innerWidth * s.scale);
      canvas.height = Math.round(window.innerHeight * s.scale);
    };

    const draw = (r: number, dir: number, flash: number) => {
      if (!ctx) return;
      const { gl, u } = ctx;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(u.res, canvas.width, canvas.height);
      gl.uniform2f(u.pt, s.x * s.scale, canvas.height - s.y * s.scale);
      gl.uniform1f(u.r, r);
      gl.uniform1f(u.scale, s.scale);
      gl.uniform1f(u.time, (performance.now() / 1000) % 600);
      gl.uniform1f(u.dir, dir);
      gl.uniform1f(u.flash, flash);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    // one frame of either half; t runs 0..1 (reveal runs on to 1 + FLASH_TAIL)
    const paint = (phase: 'cover' | 'reveal' | 'hold', t: number) => {
      if (phase === 'cover') draw(s.maxR * easeInOut(Math.min(t, 1)), 1, Math.max(0, 1 - t * 3.2));
      else if (phase === 'hold') draw(s.maxR * 1.3, 1, 0);
      else {
        const flash = t > 0.8 ? Math.sin(Math.min((t - 0.8) / (0.2 + FLASH_TAIL), 1) * Math.PI) * 0.85 : 0;
        draw(s.maxR * (1 - easeInOut(Math.min(t, 1))), -1, flash);
      }
    };

    const hide = () => {
      s.phase = 'idle';
      cancelAnimationFrame(s.raf);
      canvas.dataset.on = 'false';
    };

    const frame = (now: number) => {
      if (s.phase === 'cover') {
        const t = (now - s.start) / COVER_MS;
        paint('cover', t);
        if (t >= 1) s.phase = 'hold';
      } else if (s.phase === 'hold') {
        paint('hold', 0);
        // let the new page paint once under the cover before burning through
        if (s.arrived && now - s.arrivedAt > 90) {
          s.phase = 'reveal';
          s.start = now;
        }
      } else if (s.phase === 'reveal') {
        const t = (now - s.start) / REVEAL_MS;
        paint('reveal', t);
        if (t >= 1 + FLASH_TAIL) return hide();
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
      const w = window.innerWidth;
      const h = window.innerHeight;
      s.x = x;
      s.y = y;
      s.maxR = Math.hypot(Math.max(x, w - x), Math.max(y, h - y)) * 1.1 + 140;
      s.arrived = false;
      s.phase = 'cover';
      s.start = performance.now();
      canvas.dataset.on = 'true';
      clearTimers();
      router.prefetch(href);
      cancelAnimationFrame(s.raf);
      s.raf = requestAnimationFrame(frame);
      s.timers.push(
        window.setTimeout(() => router.push(href), COVER_MS),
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
        s.x = x;
        s.y = y;
        s.maxR = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y)) * 1.1 + 140;
        canvas.dataset.on = 'true';
        paint(phase, t);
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
      <canvas ref={canvasRef} className="pt-burn" data-on="false" aria-hidden="true" />
      <div ref={fadeRef} className="pt-fade" data-on="false" aria-hidden="true" />
    </>
  );
}
