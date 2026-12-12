import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import { test } from 'node:test';
import { findPublicProduct, isPublicProduct, products, publicProducts } from '../src/data/products.ts';

const DAY_MS = 24 * 60 * 60 * 1000;
const FIVE_MINUTES_MS = 5 * 60 * 1000;
const NOW = Date.parse('2026-12-12T12:00:00Z');

// Synthetic fixture used only in this test process; it is not an actual offer.
const listing = {
  slug: 'test-freshness-listing',
  title: 'Test listing',
  category: 'Computing',
  description: 'Test fixture',
  priceUgx: 1,
  sellerName: 'Test seller',
  outboundUrl: 'https://www.jumia.ug/test-fixture',
  lastCheckedAt: new Date(NOW).toISOString(),
  availability: 'in-stock',
  specs: [{ label: 'Fixture', value: 'Fresh' }],
  image: '/product-placeholder.svg',
  imageRightsBasis: 'Test fixture',
};

const withCheckOffset = (offset) => ({ ...listing, lastCheckedAt: new Date(NOW + offset).toISOString() });

test('expires only after the full 24-hour window', () => {
  assert.equal(isPublicProduct(withCheckOffset(-DAY_MS + 1), NOW), true);
  assert.equal(isPublicProduct(withCheckOffset(-DAY_MS), NOW), true);
  assert.equal(isPublicProduct(withCheckOffset(-DAY_MS - 1), NOW), false);
});

test('requires an ISO timestamp with a zone and tolerates only a small future offset', () => {
  assert.equal(isPublicProduct({ ...listing, lastCheckedAt: '2026-12-12T15:00:00+03:00' }, NOW), true);
  for (const lastCheckedAt of ['', '2026-12-12T12:00:00', '2026-13-12T12:00:00Z']) {
    assert.equal(isPublicProduct({ ...listing, lastCheckedAt }, NOW), false);
  }
  assert.equal(isPublicProduct(withCheckOffset(FIVE_MINUTES_MS), NOW), true);
  assert.equal(isPublicProduct(withCheckOffset(FIVE_MINUTES_MS + 1), NOW), false);
});

test('freshness does not override paused, sample, or destination checks', () => {
  assert.equal(isPublicProduct({ ...listing, availability: 'paused' }, NOW), false);
  assert.equal(isPublicProduct({ ...listing, listingNote: 'SAMPLE / UNVERIFIED PLACEHOLDER' }, NOW), false);
  assert.equal(isPublicProduct({ ...listing, outboundUrl: 'https://example.com/' }, NOW), false);
});

// Resolve the same imports Next bundles, without needing a running server.
const resolver = registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === '@/data/products') {
      return nextResolve(new URL('../src/data/products.ts', import.meta.url).href, context);
    }
    return nextResolve(specifier === 'next/server' ? 'next/server.js' : specifier, context);
  },
});
const { GET } = await import('../src/app/go/[slug]/route.ts').finally(() => resolver.deregister());

test('filters click logs without changing valid redirects and rejects expired slugs', async (t) => {
  const offer = withCheckOffset(-DAY_MS);
  const index = products.push(offer) - 1;
  t.after(() => { products.splice(index, 1); });
  let now = NOW;
  t.mock.method(Date, 'now', () => now);
  const log = t.mock.method(console, 'info', () => {});
  const request = (headers, slug = offer.slug) => GET(
    new Request(`http://localhost/go/${slug}`, { headers }),
    { params: Promise.resolve({ slug }) },
  );

  for (const headers of [
    { Purpose: 'Prefetch' }, { 'Sec-Purpose': 'prefetch;prerender' },
    { 'X-Purpose': 'preview' }, { 'X-Moz': 'prefetch' }, { 'Next-Router-Prefetch': '1' },
    { 'User-Agent': 'Mozilla/5.0 (compatible; Googlebot/2.1)' },
    { 'User-Agent': 'facebookexternalhit/1.1' }, { 'User-Agent': 'WhatsApp/2.0' },
  ]) {
    const response = await request(headers);
    assert.equal(response.status, 302);
    assert.equal(response.headers.get('location'), offer.outboundUrl);
    assert.equal(response.headers.get('cache-control'), 'no-store');
  }
  assert.equal(log.mock.callCount(), 0);

  const normal = await request({ 'User-Agent': 'Mozilla/5.0 (Linux; Android 13; CUBOT)' });
  assert.equal(normal.status, 302);
  assert.equal(normal.headers.get('location'), offer.outboundUrl);
  assert.equal(log.mock.callCount(), 1);
  const event = JSON.parse(log.mock.calls[0].arguments[0]);
  assert.equal(event.event, 'outbound_click');
  assert.equal(event.slug, offer.slug);

  now += 1;
  for (const slug of [offer.slug, 'missing-listing']) {
    const response = await request({}, slug);
    assert.equal(response.status, 302);
    assert.equal(response.headers.get('location'), '/');
    assert.equal(response.headers.get('cache-control'), 'no-store');
  }
  assert.equal(log.mock.callCount(), 1);
});

test('catalogue queries and slug lookups re-evaluate freshness on each call', (t) => {
  const offer = withCheckOffset(-DAY_MS);
  const index = products.push(offer) - 1;
  t.after(() => { products.splice(index, 1); });
  let now = NOW;
  t.mock.method(Date, 'now', () => now);

  assert.ok(publicProducts().includes(offer));
  assert.equal(findPublicProduct(offer.slug), offer);
  now += 1;
  assert.ok(!publicProducts().includes(offer));
  assert.equal(findPublicProduct(offer.slug), undefined);
});
