/** Unique search titles, descriptions (150 chars max), and visible headings by route. */
export interface PageSeoEntry {
  title: string;
  description: string;
  h1: string;
  h2?: string;
}

export const META_DESC_MAX = 150;

export const PAGE_SEO: Record<string, PageSeoEntry> = {
  '/': {
    title: 'Path of Exile Cheats | ESP & Map Reveal PC',
    description:
      'Undetected Path of Exile cheats for PC—ESP, map reveal, radar & auto-loot. Check loader status after GGG patches on poecheats.net.',
    h1: 'Path of Exile Cheats',
    h2: 'ESP, map hack, radar & auto-loot for mapping',
  },
  '/products/path-of-exile-cheats/': {
    title: 'Buy Path of Exile Cheats | Lite & Pro',
    description:
      'Buy Path of Exile cheats—map revealer, monster ESP, radar, auto-flask & currency loot tools. HWID spoofer add-ons. Status first on poecheats.net.',
    h1: 'Buy Path of Exile Cheats',
    h2: 'Map hack, ESP, radar loot & utilities',
  },
  '/products/path-of-exile-cheats/lite/': {
    title: 'Path of Exile Lite | ESP & Map Hack',
    description:
      'Lite Path of Exile cheats—monster ESP, map hack, map reveal & 2D radar. Zoom-friendly overlay. Verify undetected status before checkout.',
    h1: 'Path of Exile Lite ESP & Map Hack',
  },
  '/products/path-of-exile-cheats/pro/': {
    title: 'Path of Exile Pro | Auto-Loot & Scripts',
    description:
      'Pro Path of Exile cheats—auto-loot, auto-flask, currency filters & advanced ESP on Lite. Check GGG patch status before you map.',
    h1: 'Path of Exile Pro Cheats',
  },
  '/products/path-of-exile-cheats/unlock-all/': {
    title: 'Path of Exile Skin Preview Tool',
    description:
      'Local Path of Exile cosmetic preview on your PC—how it differs from real stash skins online and what streams still capture.',
    h1: 'Path of Exile Skin Preview',
  },
  '/products/path-of-exile-cheats/hwid-spoofer/': {
    title: 'Path of Exile HWID Spoofer | Ban Recovery',
    description:
      'Path of Exile HWID spoofer workflow—hardware flags, restore steps & when an account ban needs UGC instead of a spoofer.',
    h1: 'Path of Exile HWID Spoofer',
  },
  '/products/path-of-exile-cheats/ugc/': {
    title: 'Path of Exile Ban Appeal | UGC Tools',
    description:
      'Path of Exile ban appeal kit—timelines, evidence & UGC templates. Not a guaranteed unban; pairs with honest loader status checks.',
    h1: 'Path of Exile Ban Appeal & UGC',
  },
  '/products/path-of-exile-cheats/utilities/': {
    title: 'PoE Utilities | HWID Spoofer & DMA',
    description:
      'Path of Exile utilities—HWID spoofer, UGC appeals & Cloud DMA. Compare 1-PC vs second-PC setups; check status after GGG patches.',
    h1: 'Path of Exile Cheat Utilities',
  },
  '/products/path-of-exile-cheats/details/': {
    title: 'Path of Exile Cheats Pricing & Delivery',
    description:
      'Path of Exile cheat tiers, portal delivery & checkout steps. Lite map reveal vs Pro auto-loot—confirm loader online before paying.',
    h1: 'Path of Exile Cheats Pricing',
    h2: 'Tiers, delivery & supported modules',
  },
  '/blog/': {
    title: 'Path of Exile Cheat Guides | ESP & Patches',
    description:
      'Guides for Path of Exile cheats—map hack setup, radar & loot ESP, auto-flask tips & GGG patch-day checks. Read before you buy.',
    h1: 'Path of Exile Cheat Guides',
    h2: 'ESP, map reveal & GGG patch help',
  },
  '/forum/': {
    title: 'Path of Exile Cheats Forum | Community',
    description:
      'Forum for Path of Exile cheats—ESP tuning, undetected status talk, auto-loot questions & post-GGG-patch habits on poecheats.net.',
    h1: 'Path of Exile Cheats Forum',
    h2: 'Radar, loot ESP & loader talk',
  },
  '/reviews/': {
    title: 'Path of Exile Cheats Reviews',
    description:
      'Buyer reviews for Path of Exile Lite & Pro—map reveal, radar, auto-loot setup and support after GGG updates. Filter by product.',
    h1: 'Path of Exile Cheats Reviews',
    h2: 'What mappers say after checkout',
  },
  '/faq/': {
    title: 'Path of Exile Cheats FAQ',
    description:
      'FAQ—undetected loader status, map hack & ESP scope, auto-loot, currency filters, HWID spoofer needs & GGG patch pauses.',
    h1: 'Path of Exile Cheats FAQ',
    h2: 'Status, bans & feature basics',
  },
  '/terms/': {
    title: 'Path of Exile Cheats Terms of Sale',
    description:
      'Terms for Path of Exile cheat licenses—digital delivery, refunds & acceptable use on poecheats.net before checkout.',
    h1: 'Path of Exile Cheats Terms',
  },
  '/about/': {
    title: 'About poecheats.net | Path of Exile Store',
    description:
      'About poecheats.net—we document Path of Exile ESP, map reveal & loader status after GGG patches—no fake undetected claims.',
    h1: 'About Path of Exile Cheats',
  },
  '/status/': {
    title: 'Path of Exile Cheat Status | GGG Patches',
    description:
      'Loader status for Path of Exile cheats—online, rebuilding or paused after GGG patches & league updates. Check before every session.',
    h1: 'Path of Exile Loader Status',
  },
  '/support/': {
    title: 'Path of Exile Cheats Support',
    description:
      'Support for Path of Exile cheats—install help, portal keys, billing & ban questions. Include order ID and last GGG patch date.',
    h1: 'Path of Exile Cheats Support',
    h2: 'Loader, checkout & recovery help',
  },
  '/privacy/': {
    title: 'Privacy Policy | poecheats.net',
    description:
      'Privacy on poecheats.net—analytics, support tickets & checkout partner data. We do not store game passwords on this site.',
    h1: 'Privacy Policy',
  },
  '/404/': {
    title: 'Page Not Found | Path of Exile Cheats',
    description:
      'Page not found—browse Path of Exile products, map hack guides, loader status or support on poecheats.net.',
    h1: 'Page not found',
  },
};

export function normalizeSeoPath(pathname: string): string {
  let path = pathname || '/';
  if (!path.startsWith('/')) path = `/${path}`;
  if (path !== '/' && !path.endsWith('/')) path = `${path}/`;
  return path;
}

export function getPageSeoEntry(pathname: string): PageSeoEntry | undefined {
  return PAGE_SEO[normalizeSeoPath(pathname)];
}

export function getPageH1(pathname: string): string | undefined {
  return getPageSeoEntry(pathname)?.h1;
}

export function getPageH2(pathname: string): string | undefined {
  return getPageSeoEntry(pathname)?.h2;
}