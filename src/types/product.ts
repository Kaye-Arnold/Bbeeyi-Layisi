export const categories = ['Power & Mobile', 'Computing', 'Hostel', 'Audio'] as const;
export type Category = (typeof categories)[number];
export interface Product {
  slug: string;
  title: string;
  category: Category;
  description: string;
  priceUgx: number;
  sellerName: string;
  outboundUrl: string;
  lastCheckedAt: string;
  availability: 'in-stock' | 'limited' | 'paused';
  specs: { label: string; value: string }[];
  image: string;
  imageRightsBasis: string;
  listingNote?: string;
}
