import { POE_MAP_IMAGE_URLS } from './poeImageUrls';

export interface ProductGalleryCard {
  id: string;
  title: string;
  image: string;
  imageAlt: string;
  tag: string;
  points: string[];
}

/** In-raid gallery cards on the Path of Exile products hub. */
export const productGalleryCards: ProductGalleryCard[] = [
  {
    id: 'PoE-combat-assist',
    title: 'Combat & Aim',
    image: POE_MAP_IMAGE_URLS[0],
    imageAlt: 'Path of Exile in-raid gameplay screenshot',
    tag: 'Combat',
    points: [
      'Tune mapping scriptsance and recoil control for your preferred feel.',
      'Review weapon handling and target tracking options.',
      'Adjust movement and timing for close-range encounters.',
    ],
  },
  {
    id: 'PoE-esp',
    title: 'Vision & ESP',
    image: POE_MAP_IMAGE_URLS[1],
    imageAlt: 'Path of Exile tactical gameplay screenshot',
    tag: 'Vision',
    points: [
      'Use player and distance indicators to read nearby activity.',
      'Identify teammates and opponents more clearly.',
      'Keep visual information legible across dark and outdoor scenes.',
    ],
  },
  {
    id: 'PoE-world-esp',
    title: 'Tactical & Map Intel',
    image: POE_MAP_IMAGE_URLS[2],
    imageAlt: 'Path of Exile in-raid tactical view',
    tag: 'Tactics',
    points: [
      'Review map routes, cover, and useful sightlines.',
      'Track nearby combat activity and changing threats.',
      'Use positioning information to plan safer rotations.',
    ],
  },
];
