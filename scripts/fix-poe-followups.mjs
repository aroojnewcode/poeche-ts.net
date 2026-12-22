import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SKIP = new Set(['node_modules', '.git', 'dist']);

function walk(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(e.name)) continue;
    const f = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(f));
    else if (/\.(ts|astro|mjs|json|md)$/.test(e.name)) out.push(f);
  }
  return out;
}

const reps = [
  [/\/go\/PoE\//gi, '/go/poe/'],
  [/\/images\/poe\/poe-gameplay-2\.webp/g, '/images/poe/phoenix-poe-s2.webp'],
  ["from './are-path-of-exile-cheats-safe-post'", "from './are-poe-cheats-safe-post'"],
  ['areBodycamCheatsSafePost', 'arePoeCheatsSafePost'],
  ["checkoutPath('PoE')", "checkoutPath('poe')"],
  ["checkoutHopPath('PoE')", "checkoutHopPath('poe')"],
  ["checkoutPath('bodycam')", "checkoutPath('poe')"],
  ["checkoutForSlug('bodycam')", "checkoutForSlug('poe')"],
  ['checkoutPath("PoE")', "checkoutPath('poe')"],
  ['bodycamCheckoutIncludedFeatures', 'poeCheckoutIncludedFeatures'],
  ['bodycamCheckoutDeliverySteps', 'poeCheckoutDeliverySteps'],
];

let n = 0;
for (const file of walk(root)) {
  if (file.includes('fix-poe-followups')) continue;
  let t = fs.readFileSync(file, 'utf8');
  let u = t;
  for (const [a, b] of reps) u = u.replaceAll(a, b);
  if (u !== t) {
    fs.writeFileSync(file, u);
    n++;
  }
}
console.log('fixed', n, 'files');