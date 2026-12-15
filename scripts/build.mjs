// Runs `next build --webpack` with NODE_ENV forced to "production".
// A NODE_ENV=development value in the host's environment variables (e.g. copied from
// .env.local.example) makes prerendering fail with
// "Cannot read properties of null (reading 'useContext')".
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';

if (process.env.NODE_ENV && process.env.NODE_ENV !== 'production') {
  console.warn(`[build] NODE_ENV="${process.env.NODE_ENV}" is not valid for a production build; using "production".`);
}
const nextBin = createRequire(import.meta.url).resolve('next/dist/bin/next');
const res = spawnSync(process.execPath, [nextBin, 'build', '--webpack'], {
  stdio: 'inherit',
  env: { ...process.env, NODE_ENV: 'production' },
});
process.exit(res.status ?? 1);
