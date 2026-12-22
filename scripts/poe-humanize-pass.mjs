/** Second-pass wording fixes (FPS leftovers → PoE). */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SKIP = new Set(['node_modules', '.git', 'dist', 'path-redirects.mjs']);

function walk(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(e.name)) continue;
    const f = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(f));
    else if (/\.(ts|astro|mjs|md)$/.test(e.name)) out.push(f);
  }
  return out;
}

const reps = [
  [/Easy Anti-Cheat/gi, 'GGG client checks'],
  [/\bEAC\b/g, 'client integrity'],
  [/body-camera perspective/gi, 'top-down ARPG view'],
  [/player ESP/gi, 'monster ESP'],
  [/aim assist/gi, 'combat helper'],
  [/combat assist/gi, 'combat helper'],
  [/Shot timing assist/gi, 'attack timing helper'],
  [/Community servers and official servers/gi, 'Standard and Hardcore'],
  [/matches and team fights/gi, 'maps and boss fights'],
  [/Reissad/gi, 'GGG'],
  [/Wingman/g, 'Standard'],
  [/Team Deathmatch/g, 'Hardcore'],
  [/operator ESP/gi, 'loot ESP'],
];

let n = 0;
for (const file of walk(path.join(root, 'src'))) {
  if (file.includes('path-redirects')) continue;
  let t = fs.readFileSync(file, 'utf8');
  let u = t;
  for (const [re, rep] of reps) u = u.replace(re, rep);
  if (u !== t) {
    fs.writeFileSync(file, u);
    n++;
  }
}
console.log('humanize pass:', n, 'files');