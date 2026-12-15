import { NextResponse } from 'next/server';
import {
  buildWooCheckoutHandoff,
  fetchWooStock,
  lookupWooOrder,
} from '../../../lib/woocommerce';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const action = searchParams.get('action') || 'stock';

  if (action === 'order') {
    const orderId = searchParams.get('id') || '';
    const email = searchParams.get('email') || '';
    const result = await lookupWooOrder(orderId, email);
    return NextResponse.json(result);
  }

  const stockData = await fetchWooStock();
  return NextResponse.json(stockData);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const items = Array.isArray(body?.items) ? body.items : [];
    if (items.length === 0) {
      return NextResponse.json(
        { verified: false, error: 'Cart is empty.' },
        { status: 400 }
      );
    }
    const result = await buildWooCheckoutHandoff(items);
    if (!result.verified) {
      return NextResponse.json(result, { status: 409 });
    }
    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      { verified: false, error: 'Invalid checkout payload.' },
      { status: 400 }
    );
  }
}
