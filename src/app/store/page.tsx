import Link from 'next/link';
import type { Metadata } from 'next';
import ProductCard from '@/components/ProductCard';
import { publicProducts } from '@/data/products';
import { categories } from '@/types/product';

export const metadata: Metadata = { title: 'Shop the collection | Bbeeyi Layisi', description: 'Browse independent product finds and check the details with the seller.' };
type SearchParams = { q?: string | string[]; category?: string | string[]; sort?: string | string[] };
const first = (value: string | string[] | undefined) => Array.isArray(value) ? value[0] : value;

export default async function StorePage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  const query = (first(params.q) ?? '').trim().slice(0, 200);
  const requestedCategory = first(params.category);
  const category = categories.find(item => item === requestedCategory) ?? '';
  const sort = first(params.sort) === 'name' ? 'name' : 'featured';
  const results = publicProducts().filter(product => (!category || product.category === category) && `${product.title} ${product.description} ${product.sellerName} ${product.category}`.toLowerCase().includes(query.toLowerCase()));
  if (sort === 'name') results.sort ( (a, b) => a.title.localeCompare(b.title));
  function categoryUrl(value: string) {
    const url = new URLSearchParams();
    if (query) url.set('q', query);
    if (value) url.set('category', value);
    if (sort === 'name') url.set('sort', sort);
    return `/store${url.size ? `?${url}` : ''}`;
  }
  return <section className="shell store-page"><p className="shop-kicker">THE COLLECTION</p><h1>Find your everyday essentials.</h1><p className="store-intro">Browse the edit, then confirm the current price, availability and delivery with the seller.</p>
    <form action="/store" method="get" className="store-search"><label htmlFor="store-q">Search products</label><div><input id="store-q" type="search" name="q" defaultValue={query} maxLength={200} placeholder="Search by product or category"/>{category && <input type="hidden" name="category" value={category}/>}<label className="sr-only" htmlFor="store-sort">Sort products</label><select id="store-sort" name="sort" defaultValue={sort}><option value="featured">Featured</option><option value="name">Name A–Z</option></select><button className="button button-lime" type="submit">Search <span>↗</span></button></div></form>
    <nav className="pills store-pills" aria-label="Product categories"><Link href={categoryUrl('')} className={`pill ${!category ? 'selected' : ''}`} aria-current={!category ? 'page' : undefined}>Shop all</Link>{categories.map(item => <Link key={item} href={categoryUrl(item)} className={`pill ${item === category ? 'selected' : ''}`} aria-current={item === category ? 'page' : undefined}>{item}</Link>)}</nav>
    <div className="results-line"><span>{query ? `RESULTS FOR “${query}”` : category || 'ALL PRODUCTS'}</span><span>{results.length} {results.length === 1 ? 'PRODUCT' : 'PRODUCTS'}</span></div>
    {results.length ? <div className="product-grid">{results.map(product => <ProductCard key={product.slug} product={product}/>)}</div> : <div className="empty"><div><h2>No products found.</h2><p>Try a different search or browse the full collection.</p><Link className="text-link" href="/store">Clear filters ↗</Link></div></div>}
  </section>;
}
