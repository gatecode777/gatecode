import { buildShape, type ShapeName } from './smokeShapes';

type Req =
  | { id: number; kind: 'shape'; name: ShapeName; n: number }
  | { id: number; kind: 'rnd'; n: number };

function buildRnd(n: number) {
  const rnd = new Float32Array(n * 4);
  let seed = 12345;
  for (let i = 0; i < rnd.length; i++) {
    seed = (seed * 16807) % 2147483647;
    rnd[i] = seed / 2147483647;
  }
  return rnd;
}

self.onmessage = (e: MessageEvent<Req>) => {
  const msg = e.data;
  if (msg.kind === 'shape') {
    const data = buildShape(msg.name, msg.n).slice();
    (self as unknown as Worker).postMessage({ id: msg.id, data }, [data.buffer]);
    return;
  }
  const data = buildRnd(msg.n);
  (self as unknown as Worker).postMessage({ id: msg.id, data }, [data.buffer]);
};
