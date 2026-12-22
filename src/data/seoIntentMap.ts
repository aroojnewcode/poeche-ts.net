/**
 * One primary URL per search intent — use on hub pages and internal linking.
 */
export interface SeoIntentRow {
  intent: string;
  primaryPath: string;
  primaryLabel: string;
  secondary: { path: string; label: string }[];
  rule: string;
}

export const SEO_INTENT_MAP: SeoIntentRow[] = [
  {
    intent: 'Buy Path of Exile cheats',
    primaryPath: '/products/path-of-exile-cheats/',
    primaryLabel: 'Products hub',
    secondary: [
      { path: '/products/path-of-exile-cheats/pro/', label: 'Pro auto-loot' },
      { path: '/products/path-of-exile-cheats/lite/', label: 'Lite ESP' },
      { path: '/blog/buy-guide/', label: 'Buy guide' },
      { path: '/status/', label: 'Loader status' },
    ],
    rule: 'Money intent → hub or tier; check /status/ after GGG patches before checkout.',
  },
  {
    intent: 'Safe / undetected / ban risk',
    primaryPath: '/blog/are-path-of-exile-cheats-safe/',
    primaryLabel: 'Are PoE cheats safe?',
    secondary: [
      { path: '/status/', label: 'Status page' },
      { path: '/blog/patch-day/', label: 'GGG patch day' },
    ],
    rule: 'Safety hub is primary; undetected URL is noindex → safe guide.',
  },
  {
    intent: 'HWID / hardware ban',
    primaryPath: '/products/path-of-exile-cheats/hwid-spoofer/',
    primaryLabel: 'HWID Spoofer',
    secondary: [
      { path: '/blog/hwid/', label: 'HWID guide' },
      { path: '/products/path-of-exile-cheats/utilities/', label: 'Utilities' },
    ],
    rule: 'Buy intent → product; education → /blog/hwid/.',
  },
  {
    intent: 'Ban appeal / UGC',
    primaryPath: '/products/path-of-exile-cheats/ugc/',
    primaryLabel: 'UGC product',
    secondary: [{ path: '/products/path-of-exile-cheats/utilities/', label: 'Utilities hub' }],
    rule: 'UGC commercial intent stays on UGC page.',
  },
  {
    intent: 'Map hack / map reveal / radar',
    primaryPath: '/blog/map-overlay/',
    primaryLabel: 'Map overlay guide',
    secondary: [
      { path: '/blog/esp/', label: 'ESP guide' },
      { path: '/products/path-of-exile-cheats/lite/', label: 'Lite tier' },
    ],
    rule: 'Map intent → map-overlay; do not split across vehicle ESP stubs.',
  },
  {
    intent: 'ESP / monster & loot ESP',
    primaryPath: '/blog/esp/',
    primaryLabel: 'ESP guide',
    secondary: [
      { path: '/blog/loot/', label: 'Loot & currency ESP' },
      { path: '/products/path-of-exile-cheats/lite/', label: 'Lite tier' },
    ],
    rule: 'Buy-ESP support URLs noindex → /blog/esp/.',
  },
  {
    intent: 'Auto-loot / auto-flask / Pro scripts',
    primaryPath: '/products/path-of-exile-cheats/pro/',
    primaryLabel: 'Pro tier',
    secondary: [
      { path: '/blog/loot/', label: 'Loot automation' },
      { path: '/blog/lite-vs-pro/', label: 'Lite vs Pro' },
    ],
    rule: 'Automation buyers → Pro product + loot guide.',
  },
  {
    intent: 'Zoom / camera / FOV',
    primaryPath: '/blog/fov/',
    primaryLabel: 'Zoom & FOV guide',
    secondary: [{ path: '/blog/map-overlay/', label: 'Map overlay' }],
    rule: 'Infinity zoom questions → fov guide (verify current modules).',
  },
  {
    intent: 'Lite vs Pro / what to buy',
    primaryPath: '/blog/lite-vs-pro/',
    primaryLabel: 'Lite vs Pro',
    secondary: [
      { path: '/products/path-of-exile-cheats/', label: 'Products hub' },
      { path: '/blog/buy-guide/', label: 'Checkout walkthrough' },
    ],
    rule: '/blog/elite/ noindexes or redirects here.',
  },
  {
    intent: 'Loader status / GGG patch day',
    primaryPath: '/status/',
    primaryLabel: 'Status page',
    secondary: [{ path: '/blog/patch-day/', label: 'Patch-day checklist' }],
    rule: 'Status is canonical after GGG patches; duplicate checklist URLs noindex → patch-day.',
  },
  {
    intent: 'Free cheats / scam loaders',
    primaryPath: '/blog/free/',
    primaryLabel: 'Free cheat risks',
    secondary: [
      { path: '/blog/are-path-of-exile-cheats-safe/', label: 'Safety guide' },
      { path: '/blog/buy-guide/', label: 'Official checkout' },
    ],
    rule: 'Free-download queries → risk education, then hub.',
  },
  {
    intent: 'Path of Exile 2 cheats',
    primaryPath: '/faq/',
    primaryLabel: 'FAQ — PoE 1 vs PoE 2',
    secondary: [{ path: '/products/path-of-exile-cheats/', label: 'PoE 1 products' }],
    rule: 'PoE 2 is a separate client; do not imply cross-game licenses in copy.',
  },
];