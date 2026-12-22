/**
 * Unique meta titles & descriptions (≤150 chars) for each blog article.
 * On-page H1 stays `post.title`; meta title can differ for SERP fit.
 */
export interface BlogPostMeta {
  title: string;
  description: string;
}

export const BLOG_POST_META: Record<string, BlogPostMeta> = {
  'what-are-path-of-exile-cheats': {
    title: 'What Are PoE Cheats? ESP & Loader Basics',
    description:
      'What PoE cheats are on PC—external loaders vs trainer myths, Lite ESP vs Pro auto-loot, and realistic GGG enforcement ban risk before you buy.',
  },
  'PoE-combat-assist-esp-explained': {
    title: 'PoE Cheats Guide | ESP & auto-loot',
    description:
      'Understand Path of Exile monster ESP, auto-loot, FOV and smoothing. Compare settings for tight maps and confirm current feature support.',
  },
  'undetected-path-of-exile-cheats': {
    title: 'Undetected Path of Exile Cheats | Status',
    description:
      'Undetected Path of Exile cheats explained—loader pauses after GGG patches, honest limits & why status beats “Phoenix undetected” hype.',
  },
  'path-of-exile-cheats-missions-squad': {
    title: 'Path of Exile ESP Presets | Squad and Solo Play',
    description:
      'Compare ESP distance, teammate markers and radar settings for squad and solo Path of Exile matches without an overcrowded screen.',
  },
  'are-path-of-exile-cheats-safe': {
    title: 'Are PoE Cheats Safe? Ban Risk Before You Buy',
    description:
      'Are PoE cheats safe? GGG account, report & HWID ban risk, spoofer limits & what loader status means—no “unbannable” sales talk.',
  },
  'cheat-codes': {
    title: 'PoE Cheat Codes vs Real Hacks Online',
    description:
      'Why admin console codes fail on live PoE—what private ESP & external loaders change on PC when you buy maintained cheat software.',
  },
  'console-tips': {
    title: 'PoE PC Setup vs Live Match Cheats',
    description:
      'Legit graphics, FPS & controls vs PoE cheats on PC—when a private loader with ESP beats offline tricks and ToS-safe practice only.',
  },
  'use-codes': {
    title: 'Activate PoE Cheats After Checkout',
    description:
      'Portal login, loader download & first-session checks after you buy PoE cheats—preset saves without sketchy Discord build links.',
  },
  features: {
    title: 'Path of Exile Cheat Features | ESP & Radar',
    description:
      'Lite vs Pro modules—map reveal, ESP, radar & loot, auto-flask scripts & HWID spoofer add-ons. Phoenix-class map tools vs our tiers.',
  },
  'console-cmds': {
    title: 'PoE Admin Commands vs Paid Cheats',
    description:
      'Admin tools on private hosts are not live PoE cheats—why buyers choose external ESP loaders with portal updates instead of console lists.',
  },
  'lite-vs-pro': {
    title: 'PoE Lite vs Pro | ESP or auto-loot?',
    description:
      'Lite monster ESP vs Pro auto-loot—who should buy which tier, upgrade path & status page checks on poecheats.net before checkout.',
  },
  elite: {
    title: 'PoE Elite Tier Retired | Lite vs Pro Now',
    description:
      'Legacy Elite bookmarks now map to Lite ESP & Pro auto-loot. Compare tiers & checkout when loader support confirms availability on poecheats.net.',
  },
  aimbot: {
    title: 'PoE auto-loot Setup | FOV & Smoothing',
    description:
      'Learn how activation keys, target selection, FOV and smoothing affect Path of Exile aim settings. Check current compatibility before use.',
  },
  esp: {
    title: 'Path of Exile ESP Guide | Monsters & Loot',
    description:
      'Path of Exile ESP setup—monster boxes, rarity colors, radar & loot markers without cluttering your map reveal overlay.',
  },
  fov: {
    title: 'Path of Exile Zoom & FOV | Camera Hack',
    description:
      'Infinity zoom & FOV tweaks for Path of Exile—camera hack limits, readability vs map hack overlays after GGG patches.',
  },
  skins: {
    title: 'PoE Skin Changer Guide | Local Preview',
    description:
      'PoE skin preview basics—what skin changer shows on your PC vs what other players see online, plus stream recording caveats.',
  },
  'patch-day': {
    title: 'GGG Patch Day | Path of Exile Cheats',
    description:
      'GGG patches & league updates—when to pause map hack, ESP & auto-loot, and how undetected status returns on poecheats.net.',
  },
  hwid: {
    title: 'PoE HWID Ban Fix | Spoofer vs New Account',
    description:
      'Hardware bans vs account bans on PoE—spoofer setup order & when PoE HWID spoofer beats a fresh Windows login after GGG enforcement flags.',
  },
  'buy-guide': {
    title: 'How to Buy PoE Cheats | 2026 Guide',
    description:
      'How to buy PoE cheats—pick Lite ESP or Pro auto-loot, verify loader status, portal delivery & what to expect on first launch.',
  },
  bones: {
    title: 'PoE Bone Select | Head vs Body',
    description:
      'Compare head and chest target selection in Path of Exile, plus visibility checks, weapon range and saved aim profiles.',
  },
  'anti-cheat-error': {
    title: 'Path of Exile Client Errors | Not Always a Ban',
    description:
      'GGG client errors vs account bans—repair steps before you assume HWID spoofer time. Path of Exile loader tips after patches.',
  },
  'eac-error': {
    title: 'Path of Exile Login Errors | Loader Safe?',
    description:
      'Login or client errors after GGG patches—fix files first, then re-enable map hack & ESP only when status shows undetected online.',
  },
  external: {
    title: 'PoE External Loader | Cloud DMA 101',
    description:
      'External PoE loaders—portal delivery, cloud configs, stream-proof paths & safer installs than free mod menus from random links.',
  },
  'stream-proof': {
    title: 'PoE Stream Proof ESP | OBS Safe',
    description:
      'Hide PoE ESP from OBS & capture cards—toggle tests, what still shows on stream & creator-friendly presets for private cheats.',
  },
  'map-overlay': {
    title: 'Path of Exile Map Hack & Radar Guide',
    description:
      'Map hack & map revealer settings—radar range, loot pings & 2D overlay placement for Path of Exile mapping without screen clutter.',
  },
  loot: {
    title: 'Path of Exile Auto-Loot & Currency ESP',
    description:
      'Auto-loot filters & currency ESP—what Pro tiers tag on the ground, radar loot cues & sane defaults after GGG economy tweaks.',
  },
  vehicles: {
    title: 'PoE ESP Boxes | Colors & Skeletons',
    description:
      'Compare boxes, skeleton markers, colors and snaplines in Path of Exile ESP. Choose readable player indicators for your display.',
  },
  cameras: {
    title: 'PoE ESP Distance & Radar Zoom',
    description:
      'Draw distance, radar zoom & overlay opacity—performance-friendly ESP settings before you raise operator marker range on PoE servers.',
  },
  recoil: {
    title: 'Path of Exile Recoil Control and Aim Settings',
    description:
      'Understand Path of Exile recoil, weapon handling and aim settings, with practical ways to test changes after a game update.',
  },
  roles: {
    title: 'Path of Exile ESP Filters | Players and Drones',
    description:
      'Use player, teammate and drone filters to keep Path of Exile ESP readable. Check range, visibility and current module support.',
  },
  'buy-PoE-combat-assist-ranked': {
    title: 'Buy PoE auto-loot | Pro Checkout',
    description:
      'Review Pro aim features, compatibility, support and checkout steps before buying Path of Exile software.',
  },
  dupe: {
    title: 'PoE Dupe Scams vs Real Cheats',
    description:
      'Dupe exploit rumors vs server-side checks—why PoE account scams fail & buyers stick to maintained private loaders on poecheats.net.',
  },
  free: {
    title: 'Free PoE Cheats? Mod Menu Risks',
    description:
      'Free mod menus & scam loaders—malware, stale offsets & GGG enforcement bans. Use official checkout & live loader status on poecheats.net instead.',
  },
  steam: {
    title: 'Path of Exile on Steam | Cheat Compatibility',
    description:
      'Path of Exile Steam vs GGG launcher—same ESP, map reveal & radar tools on Windows PC. Check undetected status after GGG patches.',
  },
  Windows: {
    title: 'PoE Cheats on PC',
    description:
      'Check Path of Exile PC requirements, Windows compatibility and GGG enforcement considerations before installing third-party software.',
  },
  settings: {
    title: 'Best PoE Settings | FPS & Controls 2026',
    description:
      'Graphics, sensitivity & keybind baselines for PoE—stable FPS and readable HUD before you tune ESP or auto-loot modules.',
  },
  'PoE-combat-assist-silent-magic-bullet': {
    title: 'Silent Aim Myths on PoE | GGG enforcement Risk',
    description:
      'Understand silent aim and magic bullet claims in Path of Exile, feature differences and the limits of any safety promise.',
  },
  'PoE-resources-aim': {
    title: 'PoE Loot ESP + auto-loot Combo',
    description:
      'Compare Path of Exile ESP and aim-assist settings for match awareness, target selection and clearer overlays.',
  },
  'PoE-esp-ESP': {
    title: 'Buy PoE ESP | Lite Checkout Path',
    description:
      'Compare Path of Exile Lite ESP features, current status and checkout steps. Confirm supported modules before buying.',
  },
  'PoE-movement-macros': {
    title: 'PoE Macros vs auto-loot',
    description:
      'Movement macros vs Pro auto-loot—what to avoid in PoE PvP & when to disable automation during heavy GGG enforcement patch weeks.',
  },
  'PoE-patch-day-checklist': {
    title: 'GGG Patch Checklist | Path of Exile Cheats',
    description:
      'GGG patch checklist—status page, rebuild timing & when map hack, ESP & auto-flask stay offline. Full guide on /blog/patch-day/.',
  },
  'PoE-anti-cheat-undetected': {
    title: 'Undetected Path of Exile Cheats | GGG Reality',
    description:
      'Undetected labels vs GGG server checks—what private loaders can’t promise & how radar, ESP & auto-loot pause after patches.',
  },
  'PoE-accounts': {
    title: 'PoE Accounts After Bans | HWID Tips',
    description:
      'Fresh accounts after HWID bans—hardware flags, spoofer timing, UGC appeals & habits before you buy PoE cheats on a rebuilt PC.',
  },
};

export function getBlogPostMeta(slug: string): BlogPostMeta | undefined {
  return BLOG_POST_META[slug];
}
