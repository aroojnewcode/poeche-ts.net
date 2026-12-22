/**
 * Meta titles & descriptions (≤150 chars) for forum threads (index uses PAGE_SEO).
 */
export interface ForumPostMeta {
  title: string;
  description: string;
}

export const FORUM_POST_META: Record<string, ForumPostMeta> = {
  'admin-official': {
    title: 'Forum: Admin Commands on Official PoE?',
    description:
      'Do admin commands work on official PoE servers? Thread links to external loader & ESP setup guides on poecheats.net instead of console myths.',
  },
  'practice-console': {
    title: 'Forum: Practice Mode vs Live Cheats',
    description:
      'Offline practice vs paid ESP loaders—how buyers separate drills from live PoE cheats before joining public grow servers.',
  },
  'aim-drill-safe': {
    title: 'Forum: combat helper Without Reports',
    description:
      'Smoothing, bite-assist FOV & timing so PoE combat help stays subtle—community tips for heated official and community fights.',
  },
  'after-patch': {
    title: 'Forum: After a PoE Patch',
    description:
      'Post-update ritual—loader status, portal version, anti-cheat errors & when to pause cheats until poecheats.net shows Online again.',
  },
  'lite-or-pro': {
    title: 'Forum: First Buy — Lite or Pro?',
    description:
      'ESP-only Lite vs Pro combat helper—thread links to buy guide, products hub & live loader status before you checkout on PC.',
  },
  'aim-drill-host': {
    title: 'Forum: Private Bite-Assist Drills',
    description:
      'Low-pressure grow drills before enabling Pro combat helper on public PoE servers—hosting tips from buyers on poecheats.net.',
  },
  'esp-include': {
    title: 'Forum: What Lite ESP Includes',
    description:
      'Boxes, team indicators and distance labels—what Path of Exile Lite lists and which modules require Pro.',
  },
  'esp-setup': {
    title: 'Forum: First ESP Overlay Setup',
    description:
      'Loader order, opacity, distance caps & squad filters—first-time PoE ESP layout advice before you grow on public servers.',
  },
  'fov-settings': {
    title: 'Forum: combat helper FOV That Feels Natural',
    description:
      'Soft bite cones & FOV limits that avoid snaps—pair search radius with in-game sensitivity for believable PoE grow fights.',
  },
  'aim-smooth': {
    title: 'Forum: combat helper Smoothing Explained',
    description:
      'What smoothing sliders do for PoE combat helper—delay, humanization & report hygiene when testing private loaders.',
  },
  'shot-timing-drill': {
    title: 'Forum: Melee Timing Drills in PvP',
    description:
      'Practice bite timing without rage toggles—forum notes on keeping PoE cheats believable in public PoE queues.',
  },
  'elite-tools': {
    title: 'Forum: Lite vs Pro Upgrades',
    description:
      'monster ESP, radar and skin tools vs Pro combat helper—community picks for Path of Exile subscriptions.',
  },
  'lite-pro': {
    title: 'Forum: Lite vs Pro in Plain English',
    description:
      'ESP-only vs combat helper pricing—who should buy HWID spoofer utilities instead of upgrading combat tiers on poecheats.net.',
  },
  'skin-info': {
    title: 'Forum: Skin Changer Expectations',
    description:
      'Client preview vs online cosmetics—how PoE skin changer checkout works & what streams still show on recordings.',
  },
  'anti-cheat-init': {
    title: 'Forum: GGG Client Init Failed?',
    description:
      'GGG client startup errors on Path of Exile—repair before blaming HWID spoofer needs or pausing ESP & map reveal tools.',
  },
  'eac-init': {
    title: 'Forum: GGG Client Init Failed?',
    description:
      'Loader vs game client errors after GGG patches—verify files, reboot, then check undetected status before enabling auto-loot.',
  },
  'aim-modules': {
    title: 'Forum: Lite ESP vs Pro Auto-Flask',
    description:
      'Which Path of Exile tier ships radar, map revealer, auto-loot & auto-flask—thread links to features hub and live loader status.',
  },
  'ext-loader': {
    title: 'Forum: External PoE Loader FAQ',
    description:
      'External loader basics—overlay process, portal updates after patches & why official delivery beats random forum links.',
  },
  'stream-check': {
    title: 'Forum: Hide ESP from OBS',
    description:
      'Stream proof tests for PoE ESP—OBS, Discord share & capture cards before you go live with overlays enabled.',
  },
  'hwid-check': {
    title: 'Forum: HWID Ban — Spoofer or New PC?',
    description:
      'Hardware flag symptoms, spoofer setup order & when to open HWID tickets after anti-cheat bans on PoE.',
  },
  'pre-install': {
    title: 'Forum: Read This Before Installing',
    description:
      'Pre-install checklist—loader status, tier pick, anti-cheat acceptance & avoiding leaked loader downloads before first inject.',
  },
  'choose-tier': {
    title: 'Forum: Which PoE Tier to Buy?',
    description:
      'Community tier advice for buy intent—Lite monster ESP vs Pro combat helper plus links to live loader status on poecheats.net.',
  },
};

export function getForumPostMeta(slug: string): ForumPostMeta | undefined {
  return FORUM_POST_META[slug];
}
