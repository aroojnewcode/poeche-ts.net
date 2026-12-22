/**
 * Product availability is maintained manually. Do not imply a live check.
 */

export type StatusLevel = 'online' | 'updating' | 'offline';

export interface StatusProductLine {
  id: string;
  name: string;
  status: StatusLevel;
  detail: string;
  href: string;
}

export const STATUS_LABEL: Record<StatusLevel, string> = {
  online: 'Online',
  updating: 'Check with support',
  offline: 'Offline',
};

/** Overall store health shown on /status/ and the operator pill when online. */
export const LIVE_STATUS_OVERALL: StatusLevel = 'updating';

export const LIVE_STATUS_HEADLINE =
  'Confirm current Path of Exile compatibility and availability with support before purchase.';

/** Shown on /status/ for transparency after GGG patches (update manually). */
export const LIVE_STATUS_LAST_VERIFIED = 'Dec 22, 2026';
export const LIVE_STATUS_GAME_BUILD_NOTE =
  'Last reviewed after Path of Exile 3.x / league client updates — rebuild timing varies; always read the banner before mapping.';

export const LIVE_STATUS_PRODUCTS: StatusProductLine[] = [
  {
    id: 'lite',
    name: 'PoE Lite',
    status: 'updating',
    detail: 'Monster ESP, map reveal, radar',
    href: '/products/path-of-exile-cheats/lite/',
  },
  {
    id: 'pro',
    name: 'PoE Pro',
    status: 'updating',
    detail: 'Auto-loot, auto-flask + Lite ESP',
    href: '/products/path-of-exile-cheats/pro/',
  },
  {
    id: 'skin',
    name: 'Skin Changer',
    status: 'updating',
    detail: 'Local cosmetic preview',
    href: '/products/path-of-exile-cheats/unlock-all/',
  },
  {
    id: 'hwid',
    name: 'HWID Spoofer',
    status: 'updating',
    detail: 'Spoof workflow + portal guide',
    href: '/products/path-of-exile-cheats/hwid-spoofer/',
  },
  {
    id: 'ugc',
    name: 'UGC recovery',
    status: 'updating',
    detail: 'Appeal workspace tools',
    href: '/products/path-of-exile-cheats/ugc/',
  },
  {
    id: 'cloud-dma',
    name: 'Cloud DMA',
    status: 'updating',
    detail: 'External routing add-on — see utilities hub',
    href: '/products/path-of-exile-cheats/utilities/',
  },
];
