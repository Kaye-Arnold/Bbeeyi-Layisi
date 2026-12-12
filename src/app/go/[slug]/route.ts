import { NextResponse } from 'next/server';
import { findPublicProduct } from '@/data/products';

export const dynamic = 'force-dynamic';

const SPECULATIVE_PURPOSE = /(?:^|[\s;,])(?:prefetch|prerender)(?=$|[\s;,])/i;
// Best effort: match crawler signatures rather than every occurrence of "bot"
// (which would also match phone model names such as CUBOT).
const CRAWLER_USER_AGENT = /googlebot|bingbot|duckduckbot|baiduspider|yandexbot|slurp|ahrefsbot|semrushbot|mj12bot|dotbot|petalbot|gptbot|ccbot|applebot|headlesschrome|lighthouse|crawler|spider|\bbot\b/i;
const PREVIEW_USER_AGENT = /bingpreview|facebookexternalhit|facebot|meta-external(?:agent|fetcher)|^whatsapp(?:\/|\s|$)|telegrambot|slackbot|discordbot|linkedinbot|twitterbot|pinterestbot|embedly|skypeuripreview/i;

function shouldLogClick(request: Request): boolean {
  const { headers } = request;
  if (request.method !== 'GET') return false;
  if (SPECULATIVE_PURPOSE.test(`${headers.get('purpose') ?? ''} ${headers.get('sec-purpose') ?? ''}`)) return false;
  if (headers.get('x-purpose')?.toLowerCase() === 'preview') return false;
  if (headers.get('x-moz')?.toLowerCase() === 'prefetch' || headers.has('next-router-prefetch')) return false;

  const userAgent = headers.get('user-agent') ?? '';
  return !CRAWLER_USER_AGENT.test(userAgent) && !PREVIEW_USER_AGENT.test(userAgent);
}

export async function GET(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = findPublicProduct(slug);
  if (!product) return new NextResponse(null, { status: 302, headers: { Location: '/', 'Cache-Control': 'no-store' } });

  if (shouldLogClick(request)) {
    console.info(JSON.stringify({
      event: 'outbound_click',
      slug: product.slug,
      sellerName: product.sellerName,
      timestamp: new Date().toISOString(),
    }));
  }

  const response = NextResponse.redirect(product.outboundUrl, 302);
  response.headers.set('Cache-Control', 'no-store');
  return response;
}
