import { Product } from '@/data/products';

/**
 * Real product photography, one representative photo per device *type*
 * (not per individual SKU — sourcing a distinct licensed photo for all 38
 * catalog items isn't realistic without a paid shoot). Photos are from
 * Unsplash — free for commercial use, no attribution required.
 * https://unsplash.com/license
 *
 * Each entry is the Unsplash photo id (the `photo-XXXX` segment). Kept as a
 * plain id + helper so the query string (sizing/format) stays in one place.
 */
export const PHOTO_ID_BY_KIND: Record<Product['art']['kind'], string> = {
  phone: 'photo-1557968623-bb7601aae078', // iPhone — Efren Barahona
  tablet: 'photo-1616469829167-0bd76a80c913', // iPad — Souvik Banerjee
  laptop: 'photo-1498049860654-af1a5c566876', // MacBook Pro — Christopher Gower
  desktop: 'photo-1498049860654-af1a5c566876', // Mac desktop line — reuses the MacBook photo
  watch: 'photo-1675535350277-6fdb9948bfcb', // Apple Watch — Christian García
  earbuds: 'photo-1511025998370-7d59f82e9c8f', // AirPods — Barrett Ward
  accessory: 'photo-1608377205849-29e866f59df4', // Apple accessories — Moritz Kindler
};

export function unsplashUrl(photoId: string, width = 900): string {
  return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${width}&q=75`;
}
