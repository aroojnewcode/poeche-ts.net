/**
 * Hero carousel vs blog/product imagery (on-domain WebP under /images/blog/).
 */
import { POE_IMAGE_URLS } from './poeImageUrls';

export const heroMediaLibrary = [
  {
    id: 'PoE-hero-1',
    hero: true,
    src: POE_IMAGE_URLS[0],
    alt: 'Path of Exile endgame fight with loot on the ground',
    caption: 'In-map farming',
    captionDesc: 'Late-league mapping with dense packs and currency drops visible on screen.',
  },
  {
    id: 'PoE-hero-2',
    hero: true,
    src: POE_IMAGE_URLS[1],
    alt: 'Path of Exile phoenix boss encounter screenshot',
    caption: 'Boss arenas',
    captionDesc: 'High-pressure fights where telegraphs and positioning matter more than raw DPS.',
  },
  {
    id: 'PoE-hero-3',
    hero: true,
    src: POE_IMAGE_URLS[2],
    alt: 'Path of Exile outdoor zone with skill effects',
    caption: 'Open zones',
    captionDesc: 'Wide areas where packet skills and camera zoom changes how quickly you spot rares.',
  },
  {
    id: 'PoE-hero-4',
    hero: true,
    src: POE_IMAGE_URLS[3],
    alt: 'Path of Exile cheat menu overlay on dark fantasy map',
    caption: 'Loader menu',
    captionDesc: 'Tier toggles for ESP, loot filters and utilities before you jump into a map.',
  },
  {
    id: 'PoE-hero-5',
    hero: true,
    src: POE_IMAGE_URLS[4],
    alt: 'Path of Exile combat with loot filter highlights',
    caption: 'Loot routing',
    captionDesc: 'Filter-driven pickups so you spend less time clicking grey items and more time running maps.',
  },
] as const;

/** Blog / product galleries — local PoE masters */
export const blogMediaLibrary = [
  {
    id: 'poe-gameplay-1',
    src: POE_IMAGE_URLS[0],
    alt: 'Path of Exile map clear with currency drops',
    caption: 'Map clear',
    captionDesc: 'Typical tier-16 pacing once your build is online and the loot filter is tuned.',
  },
  {
    id: 'poe-gameplay-2',
    src: POE_IMAGE_URLS[1],
    alt: 'Phoenix fight in Path of Exile',
    caption: 'Guardian damage check',
    captionDesc: 'Long boss phases where extra awareness from overlays is worth the risk.',
  },
  {
    id: 'poe-gameplay-3',
    src: POE_IMAGE_URLS[2],
    alt: 'Path of Exile skill effects in an outdoor map',
    caption: 'Delve pacing',
    captionDesc: 'Skill clutter can hide ground effects—overlays should stay minimal.',
  },
  {
    id: 'poe-gameplay-4',
    src: POE_IMAGE_URLS[3],
    alt: 'Purple cheat menu over Path of Exile gameplay',
    caption: 'Feature list',
    captionDesc: 'What each tier actually ships—confirm with support after every GGG patch.',
  },
  {
    id: 'poe-gameplay-5',
    src: POE_IMAGE_URLS[4],
    alt: 'Path of Exile fight with filtered loot beams',
    caption: 'Currency hunt',
    captionDesc: 'When divines and chaos piles show up, you want them tagged before you portal out.',
  },
  {
    id: 'poe-gameplay-6',
    src: POE_IMAGE_URLS[5],
    alt: 'Cheat menu toggles on a dark Path of Exile map',
    caption: 'Safe defaults',
    captionDesc: 'Start with ESP and loot highlights before touching anything that touches input.',
  },
  {
    id: 'poe-gameplay-7',
    src: POE_IMAGE_URLS[0],
    alt: 'Path of Exile farming route screenshot',
    caption: 'Route planning',
    captionDesc: 'Good routes beat raw speed—know where the league mechanic spawns before you load in.',
  },
] as const;

export type HeroMediaAsset = (typeof heroMediaLibrary)[number];
export type BlogMediaAsset = (typeof blogMediaLibrary)[number];
export type MediaAsset = HeroMediaAsset | BlogMediaAsset;

function findMedia(id: string): MediaAsset | undefined {
  return (
    heroMediaLibrary.find((m) => m.id === id) ?? blogMediaLibrary.find((m) => m.id === id)
  );
}

export function mediaById(id: string): MediaAsset {
  const hit = findMedia(id);
  if (!hit) throw new Error(`Unknown media id: ${id}`);
  return hit;
}

export function blogMediaById(id: string): BlogMediaAsset {
  const hit = blogMediaLibrary.find((m) => m.id === id);
  if (!hit) throw new Error(`Unknown blog media id: ${id}`);
  return hit;
}
