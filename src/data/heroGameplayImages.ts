import { heroMediaLibrary } from './mediaLibrary';

/** Homepage hero — on-domain Path of Exile gameplay captures. */
export const heroGameplayImages = heroMediaLibrary.map((img) => ({
  src: img.src,
  alt: img.alt,
  caption: img.caption,
  captionDesc: img.captionDesc,
}));