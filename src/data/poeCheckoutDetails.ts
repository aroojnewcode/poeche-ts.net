export interface CheckoutFeatureRow {
  title: string;
  description: string;
}

export const poeCheckoutIncludedFeatures: CheckoutFeatureRow[] = [
  {
    title: 'Monster & chest ESP',
    description:
      'Rare packs, chests, and league mechanics tagged on-screen so you spend less time guessing what is off-camera.',
  },
  {
    title: 'Loot & rarity highlights',
    description:
      'Currency, div cards, and valuable uniques stand out in messy piles—tune filters instead of staring at every white drop.',
  },
  {
    title: 'Map overlay helpers',
    description:
      'A readable minimap layer for delves, maps, and open zones when the default view feels cramped.',
  },
  {
    title: 'League & patch notes',
    description:
      'Copy is written for PoE leagues on Windows. Lite is mostly awareness; Pro adds the heavier combat-side modules.',
  },
  {
    title: 'HWID spoofer (separate product)',
    description:
      'Only grab this if support confirms a hardware flag—not something we bundle into Lite or Pro by default.',
  },
  {
    title: 'Status page + Discord',
    description:
      'Peek at poecheats.net/status before you load anything. Support wants your order email and client version when something breaks.',
  },
];

export const poeCheckoutDeliverySteps = [
  'Read the status banner on the homepage (and Discord #status if you use it).',
  'Start the loader only when your tier shows Online—not Testing or Offline.',
  'Checkout on poecheats.net for portal access; licenses are digital, instant, worldwide.',
];