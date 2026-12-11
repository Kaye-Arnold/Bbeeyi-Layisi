import { NextResponse } from 'next/server';
import { findPublicProduct } from '@/data/products';
export const dynamic = 'force-dynamic';
export async function GET(_request: Request, {params}: {params: Promise<{slug: string}>}) {
 const {slug} = await params; const product = findPublicProduct(slug);
 if (!product) return new NextResponse(null, { status: 302, headers: { Location: '/', 'Cache-Control': 'no-store' } });
 console.info(JSON.stringify({event:'outbound_click', slug: product.slug, sellerName: product.sellerName, timestamp: new Date().toISOString()}));
 const response = NextResponse.redirect(product.outboundUrl, 302); response.headers.set('Cache-Control', 'no-store'); return response;
}
