/**
 * Point-cloud generators for the particle "smoke" field.
 * Every generator fills `n` points (xyz) in a roughly [-1.2, 1.2] world space.
 * A share of each cloud is always loose haze so shapes read as smoke, not wireframes.
 */

export type ShapeName =
  | 'browser' | 'hub' | 'chart' | 'data' | 'growth' | 'portal' | 'drift' | 'core' | 'wave' | 'vortex'
  // service pages
  | 'code' | 'layers' | 'gear' | 'phone' | 'search' | 'chat' | 'mail' | 'doc' | 'funnel' | 'grid'
  | 'headset' | 'shield' | 'pen' | 'cube' | 'pin'
  // city pages
  | 'palace' | 'gate' | 'arch' | 'towers' | 'fort'
  // companions mixed into page heroes (see looks.ts)
  | 'helix' | 'torus' | 'globe' | 'bloom';

type Vec3 = [number, number, number];

// Deterministic PRNG so server/client and re-mounts produce the same cloud.
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

class Builder {
  out: Float32Array;
  i = 0;
  r: () => number;
  private hasSpare = false;
  private spare = 0;
  constructor(public n: number, seed: number) {
    this.out = new Float32Array(n * 3);
    this.r = mulberry32(seed);
  }
  gauss() {
    // Box–Muller with cached spare sample (halves log/sqrt/trig calls, identical N(0,1) distribution)
    if (this.hasSpare) {
      this.hasSpare = false;
      return this.spare;
    }
    const u = 1 - this.r();
    const v = this.r();
    const mag = Math.sqrt(-2 * Math.log(u));
    const ang = 2 * Math.PI * v;
    this.spare = mag * Math.sin(ang);
    this.hasSpare = true;
    return mag * Math.cos(ang);
  }
  push(x: number, y: number, z: number) {
    if (this.i >= this.n) return;
    const k = this.i * 3;
    this.out[k] = x;
    this.out[k + 1] = y;
    this.out[k + 2] = z;
    this.i++;
  }
  count(share: number) {
    return Math.floor(this.n * share);
  }
  /** Soft volumetric ball, dense core falling off like a puff of smoke. */
  ball(c: Vec3, r: number, share: number) {
    const m = this.count(share);
    for (let j = 0; j < m; j++) {
      const s = r * 0.42;
      this.push(c[0] + this.gauss() * s, c[1] + this.gauss() * s, c[2] + this.gauss() * s);
    }
  }
  /** Thick line / beam between two points. */
  line(a: Vec3, b: Vec3, thick: number, share: number) {
    const m = this.count(share);
    for (let j = 0; j < m; j++) {
      const t = this.r();
      this.push(
        a[0] + (b[0] - a[0]) * t + this.gauss() * thick,
        a[1] + (b[1] - a[1]) * t + this.gauss() * thick,
        a[2] + (b[2] - a[2]) * t + this.gauss() * thick
      );
    }
  }
  /** Quadratic curve a → ctrl → b. */
  curve(a: Vec3, c: Vec3, b: Vec3, thick: number, share: number) {
    const m = this.count(share);
    for (let j = 0; j < m; j++) {
      const t = this.r();
      const u = 1 - t;
      const w = (k: number) => u * u * a[k] + 2 * u * t * c[k] + t * t * b[k];
      this.push(w(0) + this.gauss() * thick, w(1) + this.gauss() * thick, w(2) + this.gauss() * thick);
    }
  }
  /** Filled rectangle in the x/y plane at depth z. */
  rect(x0: number, y0: number, x1: number, y1: number, z: number, jitter: number, share: number) {
    const m = this.count(share);
    for (let j = 0; j < m; j++) {
      this.push(x0 + (x1 - x0) * this.r(), y0 + (y1 - y0) * this.r(), z + this.gauss() * jitter);
    }
  }
  /** Box volume (used for chart bars). */
  box(c: Vec3, size: Vec3, share: number) {
    const m = this.count(share);
    for (let j = 0; j < m; j++) {
      this.push(
        c[0] + (this.r() - 0.5) * size[0],
        c[1] + (this.r() - 0.5) * size[1],
        c[2] + (this.r() - 0.5) * size[2]
      );
    }
  }
  /** Ring in the x/z plane, tilted later by the camera. */
  ring(c: Vec3, r: number, thick: number, share: number, tilt = 0) {
    const m = this.count(share);
    const ct = Math.cos(tilt);
    const st = Math.sin(tilt);
    for (let j = 0; j < m; j++) {
      const a = this.r() * Math.PI * 2;
      const x = Math.cos(a) * r + this.gauss() * thick;
      const y0 = this.gauss() * thick;
      const z0 = Math.sin(a) * r + this.gauss() * thick;
      this.push(c[0] + x, c[1] + y0 * ct - z0 * st, c[2] + y0 * st + z0 * ct);
    }
  }
  /** Hollow cylinder side + rim (database disk). */
  disk(c: Vec3, r: number, h: number, share: number) {
    const m = this.count(share);
    for (let j = 0; j < m; j++) {
      const a = this.r() * Math.PI * 2;
      const top = this.r() < 0.45;
      const rr = top ? r * Math.sqrt(this.r()) : r + this.gauss() * 0.012;
      const y = top ? c[1] + h / 2 + this.gauss() * 0.01 : c[1] + (this.r() - 0.5) * h;
      this.push(c[0] + Math.cos(a) * rr, y, c[2] + Math.sin(a) * rr);
    }
  }
  /** Rectangle outline in the x/y plane. */
  frame(x0: number, y0: number, x1: number, y1: number, z: number, thick: number, share: number) {
    const w = x1 - x0;
    const h = y1 - y0;
    const per = 2 * (w + h);
    this.line([x0, y0, z], [x1, y0, z], thick, (share * w) / per);
    this.line([x0, y1, z], [x1, y1, z], thick, (share * w) / per);
    this.line([x0, y0, z], [x0, y1, z], thick, (share * h) / per);
    this.line([x1, y0, z], [x1, y1, z], thick, (share * h) / per);
  }
  /** Flat sheet in the x/z plane at height y. */
  slab(c: Vec3, w: number, d: number, jitter: number, share: number) {
    const m = this.count(share);
    for (let j = 0; j < m; j++) {
      this.push(
        c[0] + (this.r() - 0.5) * w + this.gauss() * jitter,
        c[1] + this.gauss() * jitter,
        c[2] + (this.r() - 0.5) * d + this.gauss() * jitter
      );
    }
  }
  /** Loose drifting haze around everything so far — the "smoke" edge. */
  haze(spread: number) {
    const placed = this.i;
    while (this.i < this.n) {
      if (placed > 0 && this.r() < 0.7) {
        const k = Math.floor(this.r() * placed) * 3;
        const s = spread * (0.4 + this.r());
        this.push(
          this.out[k] + this.gauss() * s,
          this.out[k + 1] + this.gauss() * s,
          this.out[k + 2] + this.gauss() * s
        );
      } else {
        this.push(this.gauss() * 1.1, this.gauss() * 0.8, this.gauss() * 0.8);
      }
    }
    return this.out;
  }
}

const generators = {
  /** Web development — a floating browser window with code lines and a cursor beam. */
  browser(b: Builder) {
    const z = 0;
    b.rect(-1.05, -0.7, 1.05, 0.7, z, 0.015, 0.3);
    b.rect(-1.05, 0.55, 1.05, 0.7, z + 0.02, 0.01, 0.08);
    for (let k = 0; k < 3; k++) b.ball([-0.95 + k * 0.1, 0.625, z + 0.04], 0.07, 0.012);
    const lines: [number, number, number][] = [
      [-0.85, 0.2, 0.35],
      [-0.85, 0.42, 0.2],
      [-0.7, 0.55, 0.05],
      [-0.7, 0.3, -0.1],
      [-0.85, 0.1, -0.25],
      [-0.85, 0.5, -0.4],
    ];
    for (const [x0, x1, y] of lines) b.line([x0, y, z + 0.05], [x1, y, z + 0.05], 0.012, 0.035);
    b.rect(0.35, -0.5, 0.9, 0.4, z + 0.06, 0.01, 0.07);
    b.ball([0.62, -0.05, z + 0.1], 0.22, 0.04);
    b.curve([-0.6, -0.65, 0.05], [-0.1, 0.4, 0.9], [0.62, 0.95, 0.6], 0.018, 0.1);
    b.ball([0.62, 0.95, 0.6], 0.22, 0.05);
    return b.haze(0.09);
  },

  /** BPO — a central hub with agents orbiting on a ring, connected by beams. */
  hub(b: Builder) {
    b.ball([0, 0, 0], 0.55, 0.16);
    const nodes = 7;
    for (let k = 0; k < nodes; k++) {
      const a = (k / nodes) * Math.PI * 2;
      const p: Vec3 = [Math.cos(a) * 1.0, Math.sin(a * 2) * 0.12, Math.sin(a) * 1.0];
      b.ball(p, 0.2, 0.035);
      b.line([0, 0, 0], p, 0.012, 0.03);
    }
    b.ring([0, 0, 0], 1.0, 0.018, 0.12);
    b.ring([0, 0, 0], 0.62, 0.03, 0.06, 0.9);
    return b.haze(0.1);
  },

  /** Accounting — a 3D bar chart on a grid floor with a trend line. */
  chart(b: Builder) {
    // floor (x/z plane)
    const fm = b.count(0.16);
    for (let j = 0; j < fm; j++) b.push(-1.1 + 2.2 * b.r(), -0.7 + b.gauss() * 0.01, -0.6 + 1.2 * b.r());
    const heights = [0.35, 0.55, 0.45, 0.8, 1.0, 1.35];
    heights.forEach((h, k) => {
      const x = -0.85 + k * 0.34;
      b.box([x, -0.7 + h / 2, 0], [0.18, h, 0.18], 0.072);
    });
    const pts: Vec3[] = heights.map((h, k) => [-0.85 + k * 0.34, -0.7 + h + 0.18, 0]);
    for (let k = 0; k < pts.length - 1; k++) b.line(pts[k], pts[k + 1], 0.012, 0.02);
    b.ball(pts[pts.length - 1], 0.2, 0.04);
    return b.haze(0.08);
  },

  /** Data management — stacked database disks with a data stream rising through. */
  data(b: Builder) {
    for (let k = 0; k < 4; k++) b.disk([0, -0.75 + k * 0.42, 0], 0.72, 0.26, 0.15);
    b.line([0, -1.1, 0], [0, 1.15, 0], 0.05, 0.08);
    for (let k = 0; k < 5; k++) {
      const a = k * 1.3;
      b.ball([Math.cos(a) * 1.05, -0.6 + k * 0.32, Math.sin(a) * 1.05], 0.12, 0.012);
    }
    return b.haze(0.1);
  },

  /** Digital marketing — a launch arc from a dense origin into spreading audience clouds. */
  growth(b: Builder) {
    b.curve([-1.05, -0.8, 0.2], [-0.2, -0.65, 0.0], [0.75, 0.75, -0.2], 0.016, 0.14);
    b.ball([0.75, 0.75, -0.2], 0.3, 0.07);
    b.ball([-1.05, -0.8, 0.2], 0.16, 0.025);
    b.ball([-0.35, 0.55, -0.3], 0.95, 0.14);
    b.ball([0.65, -0.25, 0.25], 0.8, 0.13);
    b.ball([-0.9, -0.1, 0.5], 0.55, 0.06);
    return b.haze(0.14);
  },

  /** Hero — a slowly swirling gate/portal of smoke. */
  portal(b: Builder) {
    b.ring([0, 0, 0], 0.95, 0.06, 0.34, Math.PI / 2);
    b.ring([0, 0, 0], 0.72, 0.1, 0.16, Math.PI / 2);
    b.ball([0, 0, 0], 0.9, 0.12);
    b.ring([0, 0, 0], 1.3, 0.16, 0.12, Math.PI / 2 + 0.25);
    return b.haze(0.18);
  },

  /** Scattered, directionless haze — the "before" state. */
  drift(b: Builder) {
    for (let k = 0; k < 9; k++) {
      const c: Vec3 = [(b.r() - 0.5) * 3.6, (b.r() - 0.5) * 1.8, (b.r() - 0.5) * 1.6];
      b.ball(c, 0.4 + b.r() * 0.7, 0.07);
    }
    const m = b.count(0.3);
    for (let j = 0; j < m; j++) b.push((b.r() - 0.5) * 4.4, (b.r() - 0.5) * 2.4, (b.r() - 0.5) * 2);
    return b.haze(0.2);
  },

  /** Everything condensed into one dense core with an orbit shell. */
  core(b: Builder) {
    b.ball([0, 0, 0], 0.75, 0.32);
    const m = b.count(0.22);
    for (let j = 0; j < m; j++) {
      // thin spherical shell
      const u = b.r() * 2 - 1;
      const a = b.r() * Math.PI * 2;
      const r = 0.95 + b.gauss() * 0.02;
      const q = Math.sqrt(1 - u * u);
      b.push(Math.cos(a) * q * r, u * r, Math.sin(a) * q * r);
    }
    b.ring([0, 0, 0], 1.35, 0.02, 0.12, 0.35);
    b.ring([0, 0, 0], 1.6, 0.03, 0.08, -0.5);
    return b.haze(0.12);
  },

  /** Flat lattice terrain; the shader rolls it into waves. */
  wave(b: Builder) {
    const W = 3.4;
    const D = 1.6;
    const lines = b.count(0.62);
    for (let j = 0; j < lines; j++) {
      if (b.r() < 0.6) {
        const z = -D + Math.round(b.r() * 16) * ((2 * D) / 16);
        b.push(-W + 2 * W * b.r(), b.gauss() * 0.008, z + b.gauss() * 0.008);
      } else {
        const x = -W + Math.round(b.r() * 34) * ((2 * W) / 34);
        b.push(x + b.gauss() * 0.008, b.gauss() * 0.008, -D + 2 * D * b.r());
      }
    }
    const fill = b.count(0.28);
    for (let j = 0; j < fill; j++) b.push(-W + 2 * W * b.r(), b.gauss() * 0.02, -D + 2 * D * b.r());
    return b.haze(0.08);
  },

  /** Three-armed spiral galaxy (x/z plane) — spun by the camera. */
  vortex(b: Builder) {
    b.ball([0, 0, 0], 0.38, 0.12);
    const arms = 3;
    const m = b.count(0.68);
    for (let j = 0; j < m; j++) {
      const arm = j % arms;
      const t = Math.pow(b.r(), 0.7);
      const a = (arm / arms) * Math.PI * 2 + t * 4.2;
      const r = 0.1 + t * 1.45;
      const s = 0.03 + t * 0.12;
      b.push(Math.cos(a) * r + b.gauss() * s, b.gauss() * (0.03 + t * 0.05), Math.sin(a) * r + b.gauss() * s);
    }
    return b.haze(0.14);
  },
};

const UP = Math.PI / 2; // ring tilt that turns an x/z ring to face the camera

Object.assign(generators, {
  /** Software — a floating </> */
  code(b: Builder) {
    b.line([-0.5, 0.5, 0], [-1.05, 0, 0], 0.024, 0.1);
    b.line([-1.05, 0, 0], [-0.5, -0.5, 0], 0.024, 0.1);
    b.line([0.5, 0.5, 0], [1.05, 0, 0], 0.024, 0.1);
    b.line([1.05, 0, 0], [0.5, -0.5, 0], 0.024, 0.1);
    b.line([0.24, 0.68, 0.05], [-0.24, -0.68, -0.05], 0.024, 0.13);
    b.ball([0, 0, -0.2], 1.1, 0.1);
    return b.haze(0.1);
  },
  /** UI/UX — stacked interface layers. */
  layers(b: Builder) {
    for (let k = 0; k < 3; k++) {
      const y = -0.55 + k * 0.55;
      b.slab([0, y, 0], 1.7, 1.15, 0.012, 0.13);
      b.slab([-0.45, y + 0.02, -0.2], 0.55, 0.35, 0.01, 0.035);
      b.line([-0.05, y + 0.02, 0.25], [0.7, y + 0.02, 0.25], 0.01, 0.02);
    }
    b.line([0.85, -0.55, 0.58], [0.85, 0.55, 0.58], 0.01, 0.03);
    return b.haze(0.09);
  },
  /** Support & maintenance — a turning gear. */
  gear(b: Builder) {
    b.ring([0, 0, 0], 0.72, 0.05, 0.26, UP);
    b.ring([0, 0, 0], 0.28, 0.04, 0.1, UP);
    const teeth = 10;
    for (let k = 0; k < teeth; k++) {
      const a = (k / teeth) * Math.PI * 2;
      b.box([Math.cos(a) * 0.9, Math.sin(a) * 0.9, 0], [0.2, 0.2, 0.18], 0.026);
    }
    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * Math.PI * 2 + 0.4;
      b.line([Math.cos(a) * 0.3, Math.sin(a) * 0.3, 0], [Math.cos(a) * 0.7, Math.sin(a) * 0.7, 0], 0.02, 0.02);
    }
    return b.haze(0.1);
  },
  /** Mobile apps — a phone with an app grid. */
  phone(b: Builder) {
    b.frame(-0.5, -0.95, 0.5, 0.95, 0, 0.02, 0.24);
    b.rect(-0.44, -0.82, 0.44, 0.82, -0.02, 0.01, 0.12);
    b.line([-0.12, 0.88, 0.02], [0.12, 0.88, 0.02], 0.012, 0.015);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) b.ball([-0.27 + c * 0.27, 0.55 - r * 0.32, 0.06], 0.13, 0.016);
    b.line([-0.15, -0.86, 0.03], [0.15, -0.86, 0.03], 0.01, 0.01);
    return b.haze(0.09);
  },
  /** SEO & search — a magnifying glass over a results list. */
  search(b: Builder) {
    b.ring([-0.2, 0.2, 0], 0.55, 0.045, 0.28, UP);
    b.line([0.2, -0.2, 0], [0.9, -0.9, 0], 0.06, 0.16);
    b.ball([-0.2, 0.2, -0.05], 0.55, 0.08);
    for (let k = 0; k < 3; k++) b.line([-0.5, 0.42 - k * 0.2, 0.02], [0.05 - k * 0.12, 0.42 - k * 0.2, 0.02], 0.012, 0.025);
    return b.haze(0.1);
  },
  /** Social & support — two speech bubbles. */
  chat(b: Builder) {
    b.frame(-1.0, -0.05, 0.35, 0.7, 0, 0.02, 0.14);
    b.line([-0.7, -0.05, 0], [-0.82, -0.3, 0], 0.018, 0.02);
    for (let k = 0; k < 3; k++) b.ball([-0.55 + k * 0.22, 0.33, 0.02], 0.1, 0.02);
    b.frame(-0.25, -0.75, 1.0, -0.12, 0.25, 0.02, 0.13);
    b.line([0.7, -0.75, 0.25], [0.82, -0.98, 0.25], 0.018, 0.02);
    b.rect(-0.2, -0.7, 0.95, -0.17, 0.24, 0.01, 0.1);
    return b.haze(0.1);
  },
  /** Email — an envelope. */
  mail(b: Builder) {
    b.frame(-0.95, -0.6, 0.95, 0.6, 0, 0.02, 0.2);
    b.line([-0.95, 0.6, 0], [0, -0.08, 0.05], 0.02, 0.07);
    b.line([0.95, 0.6, 0], [0, -0.08, 0.05], 0.02, 0.07);
    b.line([-0.95, -0.6, 0], [-0.25, 0.05, 0.02], 0.016, 0.03);
    b.line([0.95, -0.6, 0], [0.25, 0.05, 0.02], 0.016, 0.03);
    b.rect(-0.9, -0.55, 0.9, 0.55, -0.03, 0.01, 0.12);
    return b.haze(0.1);
  },
  /** Content, documents & tax — a page of text. */
  doc(b: Builder) {
    b.frame(-0.62, -0.85, 0.62, 0.85, 0, 0.018, 0.18);
    b.rect(-0.58, -0.8, 0.58, 0.8, -0.02, 0.01, 0.1);
    b.line([0.32, 0.85, 0.02], [0.62, 0.55, 0.02], 0.016, 0.02);
    const rows = [0.5, 0.3, 0.1, -0.1, -0.3, -0.5];
    rows.forEach((y, k) => b.line([-0.42, y, 0.04], [k % 2 ? 0.2 : 0.42, y, 0.04], 0.012, 0.03));
    b.ball([0.25, -0.62, 0.06], 0.2, 0.03);
    return b.haze(0.1);
  },
  /** Lead generation — a funnel with leads dropping through. */
  funnel(b: Builder) {
    for (let k = 0; k < 6; k++) b.ring([0, 0.75 - k * 0.24, 0], 1.0 - k * 0.15, 0.02, 0.05);
    b.line([0, -0.45, 0], [0, -1.05, 0], 0.05, 0.08);
    for (let k = 0; k < 7; k++) b.ball([(b.r() - 0.5) * 1.3, 0.95 + b.r() * 0.35, (b.r() - 0.5) * 0.6], 0.12, 0.012);
    return b.haze(0.1);
  },
  /** Data entry & spreadsheets — a sheet of cells. */
  grid(b: Builder) {
    for (let r = 0; r <= 5; r++) b.line([-1.0, -0.7 + r * 0.28, 0], [1.0, -0.7 + r * 0.28, 0], 0.01, 0.028);
    for (let c = 0; c <= 5; c++) b.line([-1.0 + c * 0.4, -0.7, 0], [-1.0 + c * 0.4, 0.7, 0], 0.01, 0.022);
    const filled = [[0, 0], [1, 2], [2, 1], [3, 3], [4, 0], [2, 4], [0, 3], [4, 4]];
    for (const [r, c] of filled) b.rect(-0.98 + c * 0.4, -0.68 + r * 0.28, -0.64 + c * 0.4, -0.44 + r * 0.28, 0.02, 0.006, 0.03);
    b.rect(-1.0, 0.7, 1.0, 0.86, 0.01, 0.01, 0.06);
    return b.haze(0.08);
  },
  /** Call centre & tech support — a headset. */
  headset(b: Builder) {
    b.curve([-0.78, -0.05, 0], [0, 1.25, 0], [0.78, -0.05, 0], 0.035, 0.2);
    b.ball([-0.82, -0.25, 0], 0.4, 0.12);
    b.ball([0.82, -0.25, 0], 0.4, 0.12);
    b.curve([-0.82, -0.45, 0.1], [-0.7, -0.95, 0.3], [-0.05, -0.85, 0.35], 0.02, 0.06);
    b.ball([-0.02, -0.85, 0.35], 0.16, 0.03);
    return b.haze(0.1);
  },
  /** Audit & compliance — a shield with a check. */
  shield(b: Builder) {
    b.line([-0.75, 0.72, 0], [0.75, 0.72, 0], 0.02, 0.06);
    b.curve([-0.75, 0.72, 0], [-0.8, -0.35, 0], [0, -0.98, 0], 0.02, 0.12);
    b.curve([0.75, 0.72, 0], [0.8, -0.35, 0], [0, -0.98, 0], 0.02, 0.12);
    b.ball([0, 0, -0.08], 0.85, 0.1);
    b.line([-0.32, 0.0, 0.08], [-0.06, -0.28, 0.08], 0.03, 0.04);
    b.line([-0.06, -0.28, 0.08], [0.4, 0.3, 0.08], 0.03, 0.06);
    return b.haze(0.1);
  },
  /** Graphic design — a pen nib drawing a bezier curve. */
  pen(b: Builder) {
    b.line([0, -0.25, 0], [-0.42, 0.45, 0], 0.02, 0.07);
    b.line([0, -0.25, 0], [0.42, 0.45, 0], 0.02, 0.07);
    b.curve([-0.42, 0.45, 0], [0, 0.75, 0], [0.42, 0.45, 0], 0.02, 0.05);
    b.line([0, -0.25, 0.02], [0, 0.3, 0.02], 0.012, 0.03);
    b.ring([0, 0.3, 0.02], 0.07, 0.012, 0.02, UP);
    b.curve([-1.05, -0.9, 0.2], [-0.2, -0.05, 0.3], [1.05, -0.85, 0.1], 0.016, 0.12);
    b.ball([-1.05, -0.9, 0.2], 0.12, 0.02);
    b.ball([1.05, -0.85, 0.1], 0.12, 0.02);
    b.line([-0.2, -0.05, 0.3], [-0.7, 0.3, 0.3], 0.01, 0.02);
    b.ball([-0.7, 0.3, 0.3], 0.1, 0.012);
    return b.haze(0.1);
  },
  /** Packaging & products — a cube. */
  cube(b: Builder) {
    const s = 0.62;
    const v: Vec3[] = [];
    for (const x of [-s, s]) for (const y of [-s, s]) for (const z of [-s, s]) v.push([x, y, z]);
    const edges = [[0, 1], [0, 2], [0, 4], [1, 3], [1, 5], [2, 3], [2, 6], [3, 7], [4, 5], [4, 6], [5, 7], [6, 7]];
    for (const [a, c] of edges) b.line(v[a], v[c], 0.02, 0.045);
    b.box([0, 0, 0], [s * 1.6, s * 1.6, s * 1.6], 0.12);
    return b.haze(0.1);
  },
  /** Locations — a map pin over a ground ring. */
  pin(b: Builder) {
    b.ring([0, 0.35, 0], 0.5, 0.03, 0.18, UP);
    b.curve([-0.47, 0.18, 0], [-0.3, -0.35, 0], [0, -0.85, 0], 0.025, 0.09);
    b.curve([0.47, 0.18, 0], [0.3, -0.35, 0], [0, -0.85, 0], 0.025, 0.09);
    b.ball([0, 0.35, 0], 0.32, 0.06);
    b.ring([0, -0.95, 0], 0.7, 0.02, 0.1);
    b.ring([0, -0.95, 0], 1.2, 0.03, 0.08);
    return b.haze(0.12);
  },
  /** Jaipur — a stepped palace facade of small windows (jharokhas). */
  palace(b: Builder) {
    const rows = 8;
    for (let r = 0; r < rows; r++) {
      const y = -0.85 + r * 0.22;
      const cols = Math.max(1, 9 - r);
      for (let c = 0; c < cols; c++) {
        const x = (c - (cols - 1) / 2) * 0.22;
        b.ball([x, y, (r % 2) * 0.05], 0.1, 0.0085);
      }
      b.line([-((cols - 1) / 2) * 0.22 - 0.1, y - 0.1, 0.03], [((cols - 1) / 2) * 0.22 + 0.1, y - 0.1, 0.03], 0.008, 0.008);
    }
    for (let k = -1; k <= 1; k++) b.curve([k * 0.3 - 0.1, 0.95, 0], [k * 0.3, 1.12, 0], [k * 0.3 + 0.1, 0.95, 0], 0.012, 0.01);
    b.rect(-1.05, -0.98, 1.05, -0.92, 0, 0.01, 0.05);
    return b.haze(0.08);
  },
  /** Delhi — a memorial arch. */
  gate(b: Builder) {
    b.box([-0.62, -0.25, 0], [0.38, 1.3, 0.3], 0.13);
    b.box([0.62, -0.25, 0], [0.38, 1.3, 0.3], 0.13);
    b.box([0, 0.62, 0], [1.66, 0.42, 0.32], 0.15);
    b.box([0, 0.95, 0], [1.1, 0.22, 0.26], 0.06);
    b.curve([-0.43, -0.9, 0.16], [0, 0.85, 0.16], [0.43, -0.9, 0.16], 0.016, 0.06);
    b.slab([0, -0.95, 0], 2.4, 1.2, 0.01, 0.08);
    return b.haze(0.09);
  },
  /** Mumbai — a waterfront arch with domed turrets over the sea. */
  arch(b: Builder) {
    b.box([0, 0.05, 0], [1.3, 1.1, 0.3], 0.12);
    b.curve([-0.3, -0.5, 0.17], [0, 0.6, 0.17], [0.3, -0.5, 0.17], 0.016, 0.05);
    for (const x of [-0.85, -0.5, 0.5, 0.85]) {
      b.box([x, -0.05, 0], [0.22, 0.9, 0.22], 0.035);
      b.ball([x, 0.5, 0], 0.18, 0.02);
    }
    b.ball([0, 0.78, 0], 0.3, 0.04);
    const m = b.count(0.18);
    for (let j = 0; j < m; j++) {
      const x = -1.5 + 3 * b.r();
      const z = -0.2 + 1.4 * b.r();
      b.push(x, -0.62 + Math.sin(x * 4 + z * 3) * 0.04 + b.gauss() * 0.01, z);
    }
    return b.haze(0.09);
  },
  /** Gurugram — a skyline of glass towers. */
  towers(b: Builder) {
    const hs = [0.9, 1.5, 1.15, 1.85, 1.3, 0.8, 1.6];
    hs.forEach((h, k) => {
      const x = -1.05 + k * 0.35;
      const z = (k % 3) * 0.18 - 0.18;
      b.box([x, -0.95 + h / 2, z], [0.24, h, 0.24], 0.06);
      for (let f = 0.2; f < h; f += 0.22) b.line([x - 0.12, -0.95 + f, z + 0.125], [x + 0.12, -0.95 + f, z + 0.125], 0.006, 0.004);
    });
    b.slab([0, -0.97, 0], 2.8, 1.2, 0.01, 0.06);
    return b.haze(0.08);
  },
  /** Pune — a fortified gateway between two bastions. */
  fort(b: Builder) {
    b.rect(-1.1, -0.9, 1.1, 0.25, 0, 0.012, 0.22);
    for (let k = 0; k < 11; k++) b.box([-1.0 + k * 0.2, 0.33, 0], [0.1, 0.14, 0.08], 0.006);
    b.disk([-0.45, -0.35, 0.15], 0.3, 1.25, 0.12);
    b.disk([0.45, -0.35, 0.15], 0.3, 1.25, 0.12);
    b.curve([-0.17, -0.9, 0.2], [0, 0.0, 0.2], [0.17, -0.9, 0.2], 0.016, 0.05);
    return b.haze(0.09);
  },
});

Object.assign(generators, {
  /** Double helix, like a strand of DNA, with rungs between the strands. */
  helix(b: Builder) {
    const strands = b.count(0.66);
    for (let j = 0; j < strands; j++) {
      const t = b.r();
      const a = t * Math.PI * 5 + (j % 2) * Math.PI;
      b.push(Math.cos(a) * 0.55 + b.gauss() * 0.03, -1.2 + t * 2.4 + b.gauss() * 0.02, Math.sin(a) * 0.55 + b.gauss() * 0.03);
    }
    const rungs = b.count(0.2);
    for (let j = 0; j < rungs; j++) {
      const t = (Math.floor(b.r() * 24) + 0.5) / 24;
      const a = t * Math.PI * 5;
      const u = -1 + 2 * b.r();
      b.push(Math.cos(a) * 0.55 * u, -1.2 + t * 2.4 + b.gauss() * 0.006, Math.sin(a) * 0.55 * u);
    }
    return b.haze(0.1);
  },
  /** A tilted ring of smoke (torus). */
  torus(b: Builder) {
    const m = b.count(0.82);
    const tilt = 1.15;
    for (let j = 0; j < m; j++) {
      const u = b.r() * Math.PI * 2;
      const v = b.r() * Math.PI * 2;
      const rr = 0.3 * Math.sqrt(b.r());
      const x = (1.05 + rr * Math.cos(v)) * Math.cos(u);
      const y = rr * Math.sin(v);
      const z = (1.05 + rr * Math.cos(v)) * Math.sin(u);
      b.push(x, y * Math.cos(tilt) - z * Math.sin(tilt), y * Math.sin(tilt) + z * Math.cos(tilt));
    }
    return b.haze(0.1);
  },
  /** Wireframe globe: latitude and longitude lines around a soft core. */
  globe(b: Builder) {
    b.ball([0, 0, 0], 0.5, 0.1);
    const m = b.count(0.74);
    const R = 1.1;
    for (let j = 0; j < m; j++) {
      if (b.r() < 0.5) {
        const lat = (Math.floor(b.r() * 9) - 4) * (Math.PI / 10);
        const lon = b.r() * Math.PI * 2;
        b.push(R * Math.cos(lat) * Math.cos(lon), R * Math.sin(lat), R * Math.cos(lat) * Math.sin(lon));
      } else {
        const lon = Math.floor(b.r() * 12) * (Math.PI / 6);
        const lat = (b.r() - 0.5) * Math.PI;
        b.push(R * Math.cos(lat) * Math.cos(lon), R * Math.sin(lat), R * Math.cos(lat) * Math.sin(lon));
      }
    }
    return b.haze(0.06);
  },
  /** Seven-petal flower drawn as a rose curve, with depth. */
  bloom(b: Builder) {
    b.ball([0, 0, 0], 0.22, 0.08);
    const m = b.count(0.8);
    for (let j = 0; j < m; j++) {
      const a = b.r() * Math.PI * 2;
      const r = 1.25 * Math.abs(Math.cos(3.5 * a)) * Math.pow(b.r(), 0.35);
      b.push(Math.cos(a) * r + b.gauss() * 0.02, Math.sin(a) * r + b.gauss() * 0.02, (1.25 - r) * 0.35 * (b.r() - 0.5) + b.gauss() * 0.03);
    }
    return b.haze(0.1);
  },
});

const cache = new Map<string, Float32Array>();

export function buildShape(name: ShapeName, n: number): Float32Array {
  const key = `${name}:${n}`;
  let v = cache.get(key);
  if (!v) {
    const gen = (generators as Record<string, (b: Builder) => Float32Array>)[name];
    let seed = n;
    for (let k = 0; k < name.length; k++) seed = (seed * 31 + name.charCodeAt(k)) >>> 0;
    v = gen(new Builder(n, seed));
    cache.set(key, v);
  }
  return v;
}
