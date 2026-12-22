/**
 * One-shot text rebrand Bodycam → Path of Exile / poecheats.net
 * Run from repo root: node scripts/rebrand-to-poe.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const SKIP_DIRS = new Set(['node_modules', '.git', 'dist', '.astro']);
const EXT = new Set(['.ts', '.astro', '.mjs', '.json', '.md', '.css', '.toml', '.html', '.txt', '.yml']);

const FILE_RENAMES = [
  ['src/data/bodycamCheckoutDetails.ts', 'src/data/poeCheckoutDetails.ts'],
  ['src/data/bodycamImageUrls.ts', 'src/data/poeImageUrls.ts'],
  ['src/data/bodycamMasterKeywords.ts', 'src/data/poeMasterKeywords.ts'],
  ['src/data/bodycamSeoIntents.ts', 'src/data/poeSeoIntents.ts'],
  ['src/data/bodycamSeoKeywords.ts', 'src/data/poeSeoKeywords.ts'],
  ['src/data/blog/are-bodycam-cheats-safe-post.ts', 'src/data/blog/are-poe-cheats-safe-post.ts'],
];

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (EXT.has(path.extname(entry.name))) out.push(full);
  }
  return out;
}

function applyReplacements(text, file) {
  let s = text;
  const rules = [
    [/buybodycamcheats\.net/gi, 'poecheats.net'],
    [/\/products\/bodycam-cheats\//g, '/products/path-of-exile-cheats/'],
    [/products\/bodycam-cheats/g, 'products/path-of-exile-cheats'],
    [/bodycam-cheats/g, 'path-of-exile-cheats'],
    [/Bodycam Cheats/g, 'PoE Cheats'],
    [/bodycam Cheats/g, 'PoE Cheats'],
    [/BODYCAM_IMAGE_URLS/g, 'POE_IMAGE_URLS'],
    [/BODYCAM_RAID_IMAGE_URLS/g, 'POE_MAP_IMAGE_URLS'],
    [/bodycamImageUrls/g, 'poeImageUrls'],
    [/bodycamMasterKeywords/g, 'poeMasterKeywords'],
    [/bodycamSeoIntents/g, 'poeSeoIntents'],
    [/bodycamSeoKeywords/g, 'poeSeoKeywords'],
    [/bodycamCheckoutDetails/g, 'poeCheckoutDetails'],
    [/are-bodycam-cheats-safe/g, 'are-poe-cheats-safe'],
    [/nav-bodycam-brand\.webp/g, 'nav-poe-brand.webp'],
    [/bodycam-akm-navbar\.png/g, 'poe-akm-navbar.png'],
    [/bodycam-logo-transparent\.png/g, 'poe-logo-transparent.png'],
    [/bodycam-mark-transparent\.png/g, 'poe-mark-transparent.png'],
    [/\/images\/blog\/bodycam-shot-/g, '/images/poe/poe-gameplay-'],
    [/bodycam-shot-(\d)/g, 'poe-gameplay-$1'],
    [/%2Fproducts%2Fbodycam/g, '%2Fproducts%2Fpath-of-exile'],
    [/to=%2Fproducts%2Fbodycam/g, 'to=%2Fproducts%2Fpath-of-exile'],
    [/apply-bodycam-user-brand/g, 'apply-poe-user-brand'],
    [/rebuild-bodycam-favicons/g, 'apply-poe-user-brand'],
    [/buybodycamcheats/g, 'poecheats'],
    [/name": "buybodycamcheats"/g, 'name": "poecheats"'],
  ];

  for (const [re, rep] of rules) {
    s = s.replace(re, rep);
  }

  if (!file.includes('path-redirects') && !file.includes('redirects.mjs') && !file.includes('checkout-redirects')) {
    s = s.replace(/\bBodycam\b/g, 'Path of Exile');
    s = s.replace(/\bbodycam\b/g, 'PoE');
  } else {
    s = s.replace(/CHECKOUT_URLS\.bodycam/g, 'CHECKOUT_URLS.poe');
    s = s.replace(/bodycamCheckout/g, 'poeCheckout');
    s = s.replace(/'bodycam':/g, "'poe':");
    s = s.replace(/\/go\/bodycam/g, '/go/poe');
  }

  return s;
}

for (const [from, to] of FILE_RENAMES) {
  const a = path.join(root, from);
  const b = path.join(root, to);
  if (fs.existsSync(a) && !fs.existsSync(b)) {
    fs.renameSync(a, b);
    console.log('Renamed', from, '→', to);
  }
}

const productPages = path.join(root, 'src/pages/products/bodycam-cheats');
const poePages = path.join(root, 'src/pages/products/path-of-exile-cheats');
if (fs.existsSync(productPages) && !fs.existsSync(poePages)) {
  fs.renameSync(productPages, poePages);
  console.log('Renamed product pages directory');
}

const files = walk(root).filter((f) => !f.includes('rebrand-to-poe.mjs'));
let changed = 0;
for (const file of files) {
  const rel = path.relative(root, file);
  const before = fs.readFileSync(file, 'utf8');
  const after = applyReplacements(before, rel);
  if (after !== before) {
    fs.writeFileSync(file, after);
    changed++;
  }
}
console.log(`Updated ${changed} files.`);