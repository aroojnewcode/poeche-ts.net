export const SITE_DOMAIN = 'poecheats.net';
/** Canonical HTTPS origin for sitemaps, IndexNow, and Search Console */
export const SITE_URL = `https://${SITE_DOMAIN}`;
export const CANONICAL_SITE_ORIGIN = SITE_URL;
/** Site mark (favicon + footer). Regenerate: npm run brand:logos */
export const SITE_LOGO = '/images/poe-logo-transparent.png';
/** Navbar corner mark (favicon mark is separate — see Header.astro) */
export const SITE_MARK_IMAGE = '/images/nav-poe-brand.webp';
/** Forum sidebar mark */
export const FORUM_LOGO = '/images/poe-logo-transparent.png';
export const PRODUCT_BASE = '/products/path-of-exile-cheats/';
export const TITLE_PREFIX = 'PoE Cheats';
export const SUPPORT_EMAIL = `support@${SITE_DOMAIN}`;
/** Discord invite for support tickets. Override with PUBLIC_DISCORD_URL. */
export const DISCORD_URL =
  (typeof import.meta !== 'undefined' && (import.meta.env.PUBLIC_DISCORD_URL as string | undefined)?.trim()) ||
  'https://discord.gg/Vu85F8auQS';
