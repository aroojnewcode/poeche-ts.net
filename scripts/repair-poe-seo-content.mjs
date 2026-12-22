/**
 * PoE SEO content repair — replace FPS/Bodycam leftover phrasing in user-facing data.
 * Run: node scripts/repair-poe-seo-content.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SKIP = new Set(['node_modules', '.git', 'dist', 'path-redirects.mjs']);

const REPLACEMENTS = [
  [/Easy Anti-Cheat/gi, 'GGG client checks'],
  [/\bEAC\b/g, 'GGG'],
  [/Easy Anti-Cheat \(EAC\)/gi, 'GGG client'],
  [/anti-cheat/gi, 'GGG enforcement'],
  [/official server/gi, 'trade league'],
  [/Official server/gi, 'Trade league'],
  [/community servers/gi, 'private leagues'],
  [/Community servers/gi, 'Private leagues'],
  [/objective helpers/gi, 'league mechanic highlights'],
  [/objective rounds/gi, 'mapping sessions'],
  [/the objective/gi, 'the map objective'],
  [/around the objective/gi, 'around the boss arena'],
  [/objective play/gi, 'mapping routes'],
  [/objective ESP/gi, 'strongbox ESP'],
  [/practice lobby/gi, 'hideout'],
  [/bot match/gi, 'solo map'],
  [/ranked queue/gi, 'trade league'],
  [/public ranked/gi, 'public trade league'],
  [/MMR/g, 'character level'],
  [/combat helper/gi, 'mapping scripts'],
  [/Soft aim/gi, 'Auto-loot scripts'],
  [/soft aim/gi, 'auto-loot'],
  [/strike timing/gi, 'skill timing'],
  [/weapon sway/gi, 'camera zoom'],
  [/squad routes/gi, 'party routes'],
  [/squad spawn/gi, 'map entrance'],
  [/team fights/gi, 'boss fights'],
  [/matches/gi, 'maps'],
  [/operator name tags/gi, 'rare monster tags'],
  [/operator markers/gi, 'monster markers'],
  [/player radar/gi, 'monster radar'],
  [/Reissad/gi, 'GGG'],
  [/body-camera/gi, 'top-down ARPG'],
  [/tactical FPS/gi, 'Path of Exile ARPG'],
  [/ziplines/gi, 'map transitions'],
  [/stamina/gi, 'energy shield'],
  [/spray drill/gi, 'skill drill'],
  [/grow server/gi, 'trade hub'],
  [/boston PoE cheater/gi, ''],
  [/per operator/gi, 'per build'],
  [/drone ESP/gi, 'minion ESP'],
  [/bomb ESP/gi, ''],
  [/payload esp/gi, ''],
  [/grenade ESP/gi, ''],
];

function walk(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(e.name)) continue;
    const f = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(f));
    else if (/\.(ts|astro|md)$/.test(e.name) && !f.includes('repair-poe-seo-content')) out.push(f);
  }
  return out;
}

const targets = [
  path.join(root, 'src', 'data'),
  path.join(root, 'src', 'i18n'),
];

let filesChanged = 0;
for (const base of targets) {
  if (!fs.existsSync(base)) continue;
  for (const file of walk(base)) {
    if (file.includes('path-redirects')) continue;
    let text = fs.readFileSync(file, 'utf8');
    let next = text;
    for (const [re, rep] of REPLACEMENTS) {
      next = next.replace(re, rep);
    }
    if (next !== text) {
      fs.writeFileSync(file, next);
      filesChanged++;
    }
  }
}
console.log('repair-poe-seo-content: updated', filesChanged, 'files');