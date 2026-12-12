import type { Product } from '@/types/product';

// Demonstration data only. These are not real offers or checks. Replace and verify
// every field, including image/data rights and destination, before publication.
const sample = {
  sellerName: 'SAMPLE / UNVERIFIED PLACEHOLDER',
  outboundUrl: 'https://example.com/',
  lastCheckedAt: '2000-01-01T00:00:00.000Z',
  availability: 'paused',
  image: '/product-placeholder.svg',
  imageRightsBasis: 'Original illustrative placeholder; not a product photograph',
  listingNote: 'SAMPLE / UNVERIFIED PLACEHOLDER — not a real offer',
} as const;

export const products: Product[] = [
  {
    slug: 'oraimo-spacebuds-lite-black', title: 'Oraimo SpaceBuds Lite Sound360 Wireless Earbuds - Black', category: 'Audio',
    description: 'Wireless earbuds for listening on the go. Check the source for the exact offer and final details.', priceUgx: 35000,
    sellerName: 'Oraimo KE Flagship store-COD', outboundUrl: 'https://www.jumia.ug/spacebuds-lite-sound360-anti-lost-true-wireless-earbuds-black-oraimo-mpg7317411.html',
    lastCheckedAt: '2026-12-12T06:46:57Z', availability: 'in-stock', specs: [{label:'Colour',value:'Black'}, {label:'Bluetooth',value:'5.4'}],
    image:'https://images.pexels.com/photos/33298188/pexels-photo-33298188/free-photo-of-minimalist-black-wireless-earbuds-display.jpeg?auto=compress&w=1260&h=750&dpr=1', imageRightsBasis:'Pexels License: stock photo, not the listed product', imageCredit: { photographer: 'Puru Raj', photoUrl: 'https://www.pexels.com/photo/minimalist-black-wireless-earbuds-display-33298188/' }, partnerTrackingUrl: '[]',
  },
  {
    slug: 'eageat-adjustable-laptop-stand', title: 'EAGEAT 10 Speed Adjustable Laptop Stand + Phone Stand', category: 'Computing',
    description: 'An adjustable stand for laptop and phone use. Check the seller page for the exact offer and final details.', priceUgx: 9799,
    sellerName: 'DangBa-cod', outboundUrl: 'https://www.jumia.ug/eageat-10-speed-adjustable-laptop-standphone-stand-143516609.html',
    lastCheckedAt: '2026-12-12T06:46:57Z', availability: 'in-stock', specs: [{label:'Adjustment',value:'10 settings'}],
    image:'https://images.pexels.com/photos/34502055/pexels-photo-34502055/free-photo-of-modern-laptop-on-stand-with-mouse.jpeg?auto=compress&w=1260&h=750&dpr=1', imageRightsBasis:'Pexels License: stock photo, not the listed product', imageCredit: { photographer: 'Karina Finger', photoUrl: 'https://www.pexels.com/photo/modern-laptop-on-stand-with-mouse-34502055/' }, partnerTrackingUrl: '[]',
  },

  { ...sample, slug: 'sample-power-bank', title: 'Sample power bank', category: 'Power & Mobile', description: 'Illustrative placeholder only.', priceUgx: 45000, specs: [{ label: 'Capacity', value: 'Not verified' }] },
  { ...sample, slug: 'sample-laptop-stand', title: 'Sample laptop stand', category: 'Computing', description: 'Illustrative placeholder only.', priceUgx: 35000, specs: [{ label: 'Material', value: 'Not verified' }] },
  { ...sample, slug: 'sample-study-lamp', title: 'Sample study lamp', category: 'Hostel', description: 'Illustrative placeholder only.', priceUgx: 30000, specs: [{ label: 'Power', value: 'Not verified' }] },
  { ...sample, slug: 'sample-earphones', title: 'Sample earphones', category: 'Audio', description: 'Illustrative placeholder only.', priceUgx: 25000, specs: [{ label: 'Connection', value: 'Not verified' }] },
];

const FRESHNESS_WINDOW_MS = 24 * 60 * 60 * 1000;
const CLOCK_SKEW_TOLERANCE_MS = 5 * 60 * 1000;
const ISO_TIMESTAMP = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/;

// Centralise publication checks so catalog, details and redirects agree.
export function isPublicProduct(product: Product, now = Date.now()): boolean {
  if (product.availability === 'paused' || product.listingNote?.includes('SAMPLE / UNVERIFIED PLACEHOLDER')) return false;

  // This controls visibility only; it never re-checks the seller.
  if (!ISO_TIMESTAMP.test(product.lastCheckedAt)) return false;
  const ageMs = now - Date.parse(product.lastCheckedAt);
  if (!(ageMs >= -CLOCK_SKEW_TOLERANCE_MS && ageMs <= FRESHNESS_WINDOW_MS)) return false;

  if (
    !product.slug.trim() || !product.title.trim() || !product.sellerName.trim() ||
    !product.imageRightsBasis.trim() || !product.image.trim() || !product.specs.length ||
    product.specs.some(spec => !spec.label.trim() || !spec.value.trim()) ||
    !Number.isFinite(product.priceUgx) || product.priceUgx < 0
  ) return false;

  try {
    const url = new URL(product.outboundUrl);
    return url.protocol === 'https:' && url.hostname === 'www.jumia.ug' && !url.username && !url.password;
  } catch {
    return false;
  }
}

export const publicProducts = (now = Date.now()) => products.filter(product => isPublicProduct(product, now));
export const findPublicProduct = (slug: string, now = Date.now()) =>
  products.find(product => product.slug === slug && isPublicProduct(product, now));
