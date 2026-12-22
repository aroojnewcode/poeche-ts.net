import { blogMediaById, blogMediaLibrary, type MediaAsset } from './mediaLibrary';

export interface GameplayImage {
  id: string;
  src: string;
  alt: string;
  caption: string;
  captionDesc: string;
}

function fromMedia(asset: MediaAsset): GameplayImage {
  return {
    id: asset.id,
    src: asset.src,
    alt: asset.alt,
    caption: asset.caption,
    captionDesc: asset.captionDesc,
  };
}

/** Product galleries — on-domain PoE shots (homepage carousel uses heroMediaLibrary). */
export const gameplayImages = {
  espMapOverlay: fromMedia(blogMediaById('poe-gameplay-5')),
  vehicleEsp: fromMedia(blogMediaById('poe-gameplay-4')),
  combatOverlay: fromMedia(blogMediaById('poe-gameplay-2')),
  aimbotFov: fromMedia(blogMediaById('poe-gameplay-6')),
  airEsp: fromMedia(blogMediaById('poe-gameplay-1')),
  groundEsp: fromMedia(blogMediaById('poe-gameplay-3')),
  mapOverlayIcon: fromMedia(blogMediaById('poe-gameplay-7')),
  hackResults: fromMedia(blogMediaById('poe-gameplay-2')),
  menuVisuals: fromMedia(blogMediaById('poe-gameplay-3')),
  menuWorld: fromMedia(blogMediaById('poe-gameplay-5')),
  menuAimbot: fromMedia(blogMediaById('poe-gameplay-6')),
  menuMisc: fromMedia(blogMediaById('poe-gameplay-1')),
} as const satisfies Record<string, GameplayImage>;

export type GameplayImageId = keyof typeof gameplayImages;

export function getGameplayImage(id: GameplayImageId): GameplayImage {
  return gameplayImages[id];
}

export const gameplayImageList = Object.values(gameplayImages);

export const NEW_BLOG_COVERS = blogMediaLibrary.map((m) => m.src);

export const NEW_BLOG_ALTS: Record<string, string> = Object.fromEntries(
  blogMediaLibrary.map((m) => [m.src, m.alt]),
);