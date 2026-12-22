import { normalizeSeoPath } from '../config/pageSeo';

/** One canonical URL per search theme — avoids keyword cannibalization. */
export const BODYCAM_SEO_INTENTS = [
  {
    id: 'status',
    terms:
      'Path of Exile cheat status, loader status, undetected Path of Exile cheats, patch day, patch day checklist, status page, Path of Exile cheats online, client integrity patch, loader update, testing status',
    path: '/status/',
    note: 'Per-product online state before checkout or launch.',
  },
  {
    id: 'lite-esp',
    terms:
      'Path of Exile ESP, monster ESP, skeleton ESP, distance ESP, weapon ESP, minion ESP, , strongbox ESP, bot ESP, box ESP, streamproof ESP',
    path: '/products/path-of-exile-cheats/lite/',
    note: 'Awareness tier; no mapping scripts.',
  },
  {
    id: 'pro-aim',
    terms:
      'Path of Exile aimbot, Auto-loot scripts, smoothing aimbot, FOV aimbot, prediction aimbot, humanized aimbot, mapping scripts, triggerbot, recoil control, mapping scripts, stream proof cheat',
    path: '/products/path-of-exile-cheats/pro/',
    note: 'Auto-loot scripts and assist on top of Lite ESP.',
  },
  {
    id: 'skin',
    terms:
      'Path of Exile skin changer, unlock all, skin preview, cosmetic preview local, skin cosmetics hack',
    path: '/products/path-of-exile-cheats/unlock-all/',
    note: 'Local preview; standalone checkout.',
  },
  {
    id: 'hwid',
    terms:
      'HWID spoofer Path of Exile, PoE HWID spoofer, client integrity spoofer, spoofer setup, HWID ban, HWID banned fix, hardware ban, client integrity hardware ban',
    path: '/products/path-of-exile-cheats/hwid-spoofer/',
    note: 'Recovery after hardware flags; not account-only bans.',
  },
  {
    id: 'ugc',
    terms: 'PoE UGC, account recovery, appeal, ban dispute, account ban vs HWID ban',
    path: '/products/path-of-exile-cheats/ugc/',
    note: 'Structured appeals; no guaranteed unban.',
  },
  {
    id: 'buy',
    terms:
      'buy Path of Exile cheats, Path of Exile cheats 2026, Path of Exile cheats 2027, Path of Exile cheats 2027, cheats for Path of Exile, how to buy, how to buy Path of Exile cheats, Path of Exile buy guide, single checkout, Path of Exile, client integrity',
    path: '/products/path-of-exile-cheats/',
    note: 'Tier table + partner checkout (Zadeyo).',
  },
  {
    id: 'Path of Exile-horde',
    terms:
      'Path of Exile PC cheat, Path of Exile Horde cheat, Path of Exile hacks, monster ESP, drone awareness, mapping scripts, recoil control',
    path: '/products/path-of-exile-cheats/',
    note: 'Same hub as buy; Zombies and PvP mode vocabulary in copy.',
  },
  {
    id: 'external',
    terms: 'Path of Exile external hack, Path of Exile external cheat, private loader, portal updates',
    path: '/blog/external/',
    note: 'Architecture; pairs with product hub.',
  },
  {
    id: 'blog-safe',
    terms:
      'are Path of Exile cheats safe, Path of Exile cheats safe, ban risk, client integrity ban, undetected Path of Exile cheats, HWID vs account ban',
    path: '/blog/are-path-of-exile-cheats-safe/',
    note: 'Primary safety intent URL.',
  },
  {
    id: 'blog-eac',
    terms:
      'Path of Exile anti cheat, client integrity, patch day, patch day checklist, patch day hack, loader status after update',
    path: '/blog/patch-day/',
    note: 'Patch-day workflow + status.',
  },
  {
    id: 'blog-anticheat-deep',
    terms: 'Path of Exile anti cheat undetected, ban waves, kernel GGG enforcement',
    path: '/blog/PoE-anti-cheat-undetected/',
    note: 'Secondary AC intent.',
  },
  {
    id: 'blog-aim',
    terms:
      'Path of Exile aimbot, Auto-loot scripts, smoothing aimbot, FOV aimbot, prediction, triggerbot, humanized smoothing, melee tuning',
    path: '/blog/aimbot/',
    note: 'Deep guide; product page stays commercial.',
  },
  {
    id: 'blog-esp',
    terms:
      'Path of Exile ESP, monster ESP, skeleton ESP, weapon ESP, minion ESP, dropped equipment, objective markers',
    path: '/blog/esp/',
    note: 'Educational; links to Lite.',
  },
  {
    id: 'blog-stream',
    terms: 'Path of Exile stream proof cheat, streamproof ESP, OBS overlay',
    path: '/blog/stream-proof/',
    note: 'Creators; stream-proof toggle.',
  },
  {
    id: 'blog-radar',
    terms:
      '2D radar, map overlay, web radar second screen, 360 degree radar, monster radar, radar hack',
    path: '/blog/map-overlay/',
    note: 'Map overlay vs on-screen ESP.',
  },
  {
    id: 'blog-compare',
    terms: 'lite vs pro, internal vs external, DMA vs external, external loader',
    path: '/blog/lite-vs-pro/',
    note: 'Single comparison URL; hub links here.',
  },
  {
    id: 'blog-settings',
    terms:
      'best settings Path of Exile, improve aim, official vs private leagues, community server cheats',
    path: '/blog/settings/',
    note: 'Informational; one CTA to products.',
  },
  {
    id: 'cloud-dma',
    terms: 'Path of Exile cloud DMA, DMA vs external, hardware bridge',
    path: '/products/path-of-exile-cheats/utilities/',
    note: 'Utilities compare + shop card.',
  },
] as const;

/** ≤8 terms per route for `<meta name="keywords">` — never paste into body copy. */
export const PAGE_META_KEYWORDS: Record<string, readonly string[]> = {
  '/': [
    'buy Path of Exile cheats',
    'Path of Exile cheats 2026',
    'Path of Exile cheats 2027',
    'cheats for Path of Exile',
    'Path of Exile PC cheat',
    'undetected Path of Exile cheats',
    'Path of Exile loader status',
    'how to buy Path of Exile cheats',
  ],
  '/status/': [
    'Path of Exile loader status',
    'Path of Exile cheat status',
    'Path of Exile loader update',
    'Path of Exile patch day',
    'undetected Path of Exile cheats',
    'Path of Exile anti cheat',
    'Path of Exile cheats online',
    'Path of Exile external loader',
  ],
  '/products/path-of-exile-cheats/': [
    'buy Path of Exile cheats',
    'Path of Exile cheats 2027',
    'cheats for Path of Exile',
    'how to buy Path of Exile cheats',
    'Path of Exile PC cheat',
    'Path of Exile Horde cheat',
    'undetected Path of Exile cheats',
    'Path of Exile client integrity',
  ],
  '/products/path-of-exile-cheats/details/': [
    'Path of Exile buy guide',
    'how to buy Path of Exile cheats',
    'Path of Exile cheats 2026',
    'Lite vs Pro',
    'Path of Exile cheat subscription',
    'checkout',
    'Path of Exile cheat status',
    'buy Path of Exile cheats',
  ],
  '/products/path-of-exile-cheats/lite/': [
    'Path of Exile ESP',
    'Path of Exile minion ESP',
    'Path of Exile monster ESP',
    'Path of Exile strongbox ESP',
    'Path of Exile monster ESP',
    'Path of Exile weapon ESP',
    'Path of Exile 2D radar',
    'Path of Exile stream proof',
  ],
  '/products/path-of-exile-cheats/pro/': [
    'Path of Exile aimbot',
    'Path of Exile Auto-loot scripts',
    'Path of Exile smoothing aimbot',
    'Path of Exile FOV aimbot',
    'Path of Exile mapping scripts',
    'Path of Exile triggerbot',
    'Path of Exile prediction aimbot',
    'humanized aimbot',
  ],
  '/products/path-of-exile-cheats/unlock-all/': [
    'Path of Exile skin changer',
    'skin cosmetics hack',
    'cosmetic preview',
    'unlock all',
  ],
  '/products/path-of-exile-cheats/hwid-spoofer/': [
    'PoE HWID spoofer',
    'Path of Exile spoofer setup',
    'PoE HWID banned fix',
    'Path of Exile hardware ban',
    'HWID ban',
    'hardware ban',
  ],
  '/products/path-of-exile-cheats/ugc/': [
    'PoE UGC',
    'Path of Exile account recovery',
    'ban appeal',
    'account recovery',
  ],
  '/products/path-of-exile-cheats/utilities/': [
    'PoE HWID spoofer',
    'PoE UGC',
    'Path of Exile cloud DMA',
    'hardware ban',
    'account recovery',
  ],
  '/blog/': [
    'Path of Exile buy guide',
    'how to buy Path of Exile cheats',
    'Path of Exile cheats safe',
    'Path of Exile ban risk',
    'Path of Exile ESP cheat',
    'patch day hack',
    'undetected Path of Exile cheats',
    'Path of Exile external hack',
  ],
  '/forum/': [
    'Path of Exile cheats',
    'Path of Exile private cheats',
    'Path of Exile loader status',
    'Lite vs Pro',
    'PoE HWID ban',
    'Path of Exile ESP',
  ],
  '/faq/': [
    'Path of Exile cheats safe',
    'Path of Exile ban risk',
    'Path of Exile cheat subscription',
    'Path of Exile loader status',
    'Path of Exile external hack',
    'buy Path of Exile cheats',
  ],
  '/reviews/': [
    'Path of Exile cheats',
    'Path of Exile cheats 2026',
    'buy Path of Exile cheats',
    'Path of Exile private cheats',
  ],
  '/support/': [
    'Path of Exile javelin anti cheat error',
    'Path of Exile loader',
    'Path of Exile spoofer setup',
    'buy Path of Exile cheats',
    'Path of Exile external loader',
    'Path of Exile anti cheat',
    'PoE HWID ban',
    'how to buy Path of Exile cheats',
  ],
};

/** Per-article keywords (≤8) for indexable blog URLs. */
export const BLOG_META_KEYWORDS: Record<string, readonly string[]> = {
  'are-path-of-exile-cheats-safe': [
    'are Path of Exile cheats safe',
    'Path of Exile ban risk',
    'client integrity ban',
    'HWID vs account ban',
    'undetected Path of Exile cheats',
    'Path of Exile anti cheat',
    'hardware ban',
  ],
  'buy-guide': [
    'Path of Exile buy guide',
    'Path of Exile cheat subscription',
    'how to buy Path of Exile cheats',
    'buy Path of Exile cheats',
    'cheats for Path of Exile',
  ],
  'patch-day': [
    'Path of Exile patch day checklist',
    'patch day',
    'Path of Exile loader status',
    'Path of Exile cheat status',
    'client integrity patch',
  ],
  hwid: [
    'PoE HWID ban',
    'PoE HWID banned fix',
    'Path of Exile spoofer setup',
    'Path of Exile hardware ban',
  ],
  external: [
    'Path of Exile external hack',
    'Path of Exile external cheat',
    'Path of Exile private cheats',
    'Path of Exile loader update',
  ],
  'stream-proof': [
    'Path of Exile stream proof cheat',
    'Path of Exile streamproof ESP',
    'Path of Exile ESP',
  ],
  esp: [
    'Path of Exile ESP',
    'Path of Exile minion ESP',
    'monster ESP',
    'strongbox ESP',
    'monster ESP',
    'monster ESP',
    'skeleton ESP',
  ],
  aimbot: [
    'Path of Exile aimbot',
    'Auto-loot scripts',
    'smoothing aimbot',
    'FOV aimbot',
    'prediction aimbot',
    'triggerbot',
    'melee aimbot',
  ],
  'map-overlay': [
    'Path of Exile map overlay',
    '2D radar',
    '360 degree radar',
    'web radar',
    'monster radar',
  ],
  'lite-vs-pro': [
    'lite vs pro Path of Exile',
    'internal vs external',
    'DMA vs external',
    'Lite ESP',
    'Pro aimbot',
  ],
  loot: ['Path of Exile monster ESP', 'weapon ESP', 'minion ESP', '', 'monster radar'],
  settings: [
    'best settings Path of Exile',
    'Path of Exile aim settings',
    'official vs private leagues',
    'Path of Exile ESP',
    'FOV aimbot',
  ],
  recoil: [
    'Path of Exile skill timing control',
    'Path of Exile no skill timing cheat',
    'Path of Exile RCS cheat',
    'no spread hack',
  ],
  'PoE-anti-cheat-undetected': [
    'Path of Exile anti cheat',
    'GGG anti cheat',
    'undetected Path of Exile cheats',
    'Path of Exile ban risk',
  ],
  'eac-error': [
    'Path of Exile javelin anti cheat error',
    'Path of Exile anti cheat',
    'Path of Exile anti cheat',
    'PoE HWID ban',
    'Path of Exile loader status',
    'hydra cheat scam',
    'Path of Exile hardware ban',
  ],
};

const BLOG_KEYWORD_FALLBACK: readonly string[] = [
  'Path of Exile cheats',
  'cheats for Path of Exile',
  'buy Path of Exile cheats',
  'Path of Exile cheats 2026',
  'Path of Exile cheats 2027',
  'Path of Exile PC cheat',
  'undetected Path of Exile cheats',
  'Path of Exile loader status',
];

export function getMetaKeywordsForPath(pathname: string): string | undefined {
  const path = normalizeSeoPath(pathname);
  let terms = PAGE_META_KEYWORDS[path];

  if (!terms && path.startsWith('/blog/') && path !== '/blog/') {
    const slug = path.replace(/^\/blog\//, '').replace(/\/$/, '');
    terms = BLOG_META_KEYWORDS[slug] ?? BLOG_KEYWORD_FALLBACK;
  }

  if (!terms?.length) return undefined;
  return terms.slice(0, 8).join(', ');
}