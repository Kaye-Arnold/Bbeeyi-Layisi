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
    image:'/products/earbuds.webp', imageRightsBasis:'AI-generated illustration; not a product photo', partnerTrackingUrl: '[]',
  },
  {
    slug: 'eageat-adjustable-laptop-stand', title: 'EAGEAT 10 Speed Adjustable Laptop Stand + Phone Stand', category: 'Computing',
    description: 'An adjustable stand for laptop and phone use. Check the seller page for the exact offer and final details.', priceUgx: 9799,
    sellerName: 'DangBa-cod', outboundUrl: 'https://www.jumia.ug/eageat-10-speed-adjustable-laptop-standphone-stand-143516609.html',
    lastCheckedAt: '2026-12-12T06:46:57Z', availability: 'in-stock', specs: [{label:'Adjustment',value:'10 settings'}],
    image:'/products/laptop-stand.webp', imageRightsBasis:'AI-generated illustration; not a product photo', partnerTrackingUrl: '[]',
  },

  { ...sample, slug: 'sample-power-bank', title: 'Sample power bank', category: 'Power & Mobile', description: 'Illustrative placeholder only.', priceUgx: 45000, specs: [{ label: 'Capacity', value: 'Not verified' }] },
  { ...sample, slug: 'sample-laptop-stand', title: 'Sample laptop stand', category: 'Computing', description: 'Illustrative placeholder only.', priceUgx: 35000, specs: [{ label: 'Material', value: 'Not verified' }] },
  { ...sample, slug: 'sample-study-lamp', title: 'Sample study lamp', category: 'Hostel', description: 'Illustrative placeholder only.', priceUgx: 30000, specs: [{ label: 'Power', value: 'Not verified' }] },
  { ...sample, slug: 'sample-earphones', title: 'Sample earphones', category: 'Audio', description: 'Illustrative placeholder only.', priceUgx: 25000, specs: [{ label: 'Connection', value: 'Not verified' }] },
];

// Centralise publication checks so catalog, details and redirects agree.
export function isPublicProduct(product: Product): boolean {
  if (product.availability === 'paused' || product.listingNote?.includes('SAMPLE / UNVERIFIED PLACEHOLDER')) return false;
  if (!product.slug.trim() || !product.title.trim() || !product.sellerName.trim() || !product.imageRightsBasis.trim() || !product.image.trim() || !product.specs.length || product.specs.some(s => !s.label.trim() || !s.value.trim()) || !Number.isFinite(product.priceUgx) || product.priceUgx < 0 || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.test(product.lastCheckedAt) || !Number.isFinite(Date.parse(product.lastCheckedAt))) return false;
  try { const url = new URL(product.outboundUrl); return url.protocol === 'https:' && url.hostname === 'www.jumia.ug' && !url.username && !url.password; } catch { return false; }
}
export const publicProducts = () => products.filter(isPublicProduct);
export const findPublicProduct = (slug: string) => publicProducts().find(product => product.slug === slug);
