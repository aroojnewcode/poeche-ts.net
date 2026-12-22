/**
 * Download PoE media from Supabase to public/images/poe/ (on-domain for build/QA).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'public', 'images', 'poe');

const SOURCES = [
  {
    url: 'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/poe/ad4c79ec-795c-4c4f-b7f2-4126c15eb0d4/1797929440225-7s4ac5-poe.webp',
    file: 'poe-gameplay-1.webp',
  },
  {
    url: 'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/poe/ad4c79ec-795c-4c4f-b7f2-4126c15eb0d4/1797929428744-rjsd7v-phoenix-poe-s2.webp',
    file: 'phoenix-poe-s2.webp',
  },
  {
    url: 'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/poe/ad4c79ec-795c-4c4f-b7f2-4126c15eb0d4/1797929417986-aswlbe-poe3.webp',
    file: 'poe-gameplay-3.webp',
  },
  {
    url: 'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/poe/ad4c79ec-795c-4c4f-b7f2-4126c15eb0d4/1797929404164-ysn0mi-poe5.webp',
    file: 'poe-gameplay-5.webp',
  },
  {
    url: 'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/poe/cca2201a-cc10-4e8d-8111-5846274d9396/1797062940186-18sk0l-dark-fantasy-rpg-with-purple-cheat-menu.webp',
    file: 'poe-cheat-menu-hero.webp',
  },
];

async function download(url, dest) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await sharp(buf).webp({ quality: 88 }).toFile(dest);
}

fs.mkdirSync(outDir, { recursive: true });
for (const { url, file } of SOURCES) {
  const dest = path.join(outDir, file);
  console.log('Fetching', file);
  await download(url, dest);
}
console.log('PoE media saved under public/images/poe/');