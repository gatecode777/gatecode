import type { ShapeName } from './smokeShapes';

/**
 * Particle "looks": colour, camera tilt, spin and a companion shape that the page's own
 * shape morphs into and back. Each page picks one from its own key, so heroes, plates and
 * contact sections stop looking the same from page to page.
 */
export type Look = {
  color: [number, number, number];
  pitch: number;
  spin: number;
  wave: number;
  size: number;
  /** Shape the page's own shape morphs into and back from. */
  mix: ShapeName;
  /** Morph period in ms. */
  auto: number;
};

export const LOOKS: Look[] = [
  { color: [0.86, 0.95, 0.9], pitch: -0.42, spin: 0.06, wave: 0, size: 1, mix: 'drift', auto: 7000 }, // mint smoke
  { color: [0.62, 0.84, 1.0], pitch: -0.3, spin: -0.07, wave: 0, size: 1.05, mix: 'globe', auto: 6500 }, // ice blue
  { color: [0.45, 0.95, 0.88], pitch: -0.55, spin: 0.09, wave: 0, size: 0.95, mix: 'helix', auto: 6000 }, // teal
  { color: [0.98, 0.86, 0.6], pitch: -0.36, spin: 0.04, wave: 0, size: 1, mix: 'torus', auto: 7500 }, // warm gold
  { color: [0.76, 0.78, 1.0], pitch: -0.22, spin: -0.05, wave: 0, size: 1.1, mix: 'bloom', auto: 6800 }, // periwinkle
  { color: [0.92, 0.96, 1.0], pitch: -0.6, spin: 0.08, wave: 0, size: 0.9, mix: 'vortex', auto: 7200 }, // silver
  { color: [0.6, 1.0, 0.78], pitch: -0.48, spin: -0.06, wave: 0, size: 1, mix: 'core', auto: 6200 }, // green
  { color: [0.55, 0.9, 1.0], pitch: -0.7, spin: 0.05, wave: 0.18, size: 1.2, mix: 'wave', auto: 8000 }, // sea
];

export function lookFor(key: string): Look {
  let h = 2166136261;
  for (let i = 0; i < key.length; i++) h = Math.imul(h ^ key.charCodeAt(i), 16777619);
  return LOOKS[(h >>> 0) % LOOKS.length];
}

/** Shape pairs for the closing contact section, one picked per page. */
export const CONTACT_MIXES: ShapeName[][] = [
  ['vortex', 'torus'],
  ['globe', 'drift'],
  ['helix', 'core'],
  ['bloom', 'portal'],
  ['wave', 'globe'],
  ['torus', 'helix'],
];

export function contactFor(path: string): { shapes: ShapeName[]; look: Look } {
  let h = 0;
  for (let i = 0; i < path.length; i++) h = (h * 31 + path.charCodeAt(i)) >>> 0;
  return { shapes: CONTACT_MIXES[h % CONTACT_MIXES.length], look: lookFor('contact' + path) };
}
