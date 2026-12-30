export const PRODUCTS = [
  {
    slug: 'x9-all-black',
    wcProductId: 12,
    sku: 'TQ-X9-BLK',
    category: 'x9-finish',
    name: 'THANOSQUITO X9 — All Black',
    finish: 'All Black',
    tagline: 'Deep, understated monochrome finish.',
    swatch: 'linear-gradient(135deg,#26292d 0 100%)',
    image: '/assets/images/x9-all-black.webp',
    price: 1299.99,
    stockStatus: 'outofstock',
    stockQuantity: 0,
  },
  {
    slug: 'x9-light-gray-dark-gray',
    wcProductId: 13,
    sku: 'TQ-X9-LGDG',
    category: 'x9-finish',
    name: 'THANOSQUITO X9 — Light Gray / Dark Gray',
    finish: 'Light Gray / Dark Gray',
    tagline: 'A refined contrast of light and dark.',
    swatch: 'linear-gradient(135deg,#c9ccd0 0 50%,#3a3f42 50% 100%)',
    image: '/assets/images/x9-light-gray-dark-gray.webp',
    price: 1299.99,
    stockStatus: 'outofstock',
    stockQuantity: 0,
  },
  {
    slug: 'x9-dark-gray-black',
    wcProductId: 14,
    sku: 'TQ-X9-DGBK',
    category: 'x9-finish',
    name: 'THANOSQUITO X9 — Dark Gray',
    finish: 'Dark Gray',
    tagline: 'A subtle, architectural two-tone finish.',
    swatch: 'linear-gradient(135deg,#4a5054 0 50%,#17191c 50% 100%)',
    image: '/assets/images/x9-dark-gray-black.webp',
    price: 1299.99,
    stockStatus: 'outofstock',
    stockQuantity: 0,
  },
  {
    slug: 'x9-maintenance-kit',
    wcProductId: 15,
    sku: 'TQ-X9-KIT',
    category: 'accessory',
    name: 'X9 Collection Chamber & Maintenance Kit',
    finish: 'Accessory',
    tagline: 'Spare removable collection chamber and filter maintenance pack.',
    swatch: 'linear-gradient(135deg,#0D7E88 0 100%)',
    image: '/assets/images/x9-collection-chamber.webp',
    price: 69.0,
    stockStatus: 'instock',
    stockQuantity: 80,
  },
];

export const X9_FINISH_PRODUCTS = PRODUCTS.filter((p) => p.category === 'x9-finish');
export const DARK_GRAY_X9_PRODUCT =
  PRODUCTS.find((p) => p.slug === 'x9-dark-gray-black') || PRODUCTS[0];
export const ACCESSORY_PRODUCT = PRODUCTS.find((p) => p.slug === 'x9-maintenance-kit');

export function getProductBySlug(slug) {
  return PRODUCTS.find((item) => item.slug === slug) || null;
}

export function getDefaultStockMap() {
  const map = {};
  for (const product of PRODUCTS) {
    map[product.wcProductId] = {
      stockStatus: product.stockStatus,
      stockQuantity: product.stockQuantity,
      price: product.price,
    };
  }
  return map;
}

export async function fetchWooStock() {
  const storeUrl = (process.env.WC_STORE_URL || '').replace(/\/+$/, '');
  const fallbackMap = getDefaultStockMap();

  if (!storeUrl) {
    return {
      mode: 'preview',
      source: 'demo-catalog',
      stockMap: fallbackMap,
    };
  }

  try {
    const res = await fetch(`${storeUrl}/wp-json/wc/store/v1/products?per_page=50`, {
      cache: 'no-store',
    });
    if (!res.ok) {
      throw new Error(`WooCommerce Store API status ${res.status}`);
    }
    const wcProducts = await res.json();
    const liveMap = { ...fallbackMap };

    if (Array.isArray(wcProducts)) {
      for (const wp of wcProducts) {
        const qty =
          typeof wp.add_to_cart?.maximum === 'number'
            ? wp.add_to_cart.maximum
            : typeof wp.stock_availability?.max_quantity === 'number'
              ? wp.stock_availability.max_quantity
              : wp.is_in_stock
                ? 20
                : 0;
        let status = 'instock';
        if (!wp.is_in_stock || qty <= 0) {
          status = 'outofstock';
        } else if (qty <= 5) {
          status = 'lowstock';
        }
        const parsedPrice = wp.prices?.price
          ? Number(wp.prices.price) / Math.pow(10, wp.prices.currency_minor_unit ?? 2)
          : undefined;
        liveMap[wp.id] = {
          stockStatus: status,
          stockQuantity: qty,
          ...(typeof parsedPrice === 'number' && !Number.isNaN(parsedPrice)
            ? { price: parsedPrice }
            : {}),
        };
      }
    }

    return {
      mode: 'live',
      source: 'woocommerce-store-api',
      stockMap: liveMap,
    };
  } catch (err) {
    return {
      mode: 'preview',
      source: 'fallback-after-error',
      error: err.message,
      stockMap: fallbackMap,
    };
  }
}

export async function buildWooCheckoutHandoff(items) {
  const { mode, stockMap } = await fetchWooStock();
  const storeUrl = (process.env.WC_STORE_URL || '').replace(/\/+$/, '');

  const lineItems = [];
  let total = 0;

  for (const reqItem of items) {
    const product = PRODUCTS.find(
      (p) => p.wcProductId === Number(reqItem.wcProductId) || p.slug === reqItem.slug
    );
    if (!product) {
      return { verified: false, error: `Unknown product: ${reqItem.slug || reqItem.wcProductId}` };
    }
    const stockInfo = stockMap[product.wcProductId] || {
      stockStatus: product.stockStatus,
      stockQuantity: product.stockQuantity,
      price: product.price,
    };
    const requestedQty = Math.max(1, Number(reqItem.quantity) || 1);

    if (stockInfo.stockStatus === 'outofstock' || stockInfo.stockQuantity <= 0) {
      return { verified: false, error: `${product.name} is currently out of stock.` };
    }
    if (requestedQty > stockInfo.stockQuantity) {
      return {
        verified: false,
        error: `Only ${stockInfo.stockQuantity} units available for ${product.name}.`,
      };
    }

    const unitPrice = stockInfo.price ?? product.price;
    const lineTotal = Number((unitPrice * requestedQty).toFixed(2));
    total = Number((total + lineTotal).toFixed(2));

    lineItems.push({
      wcProductId: product.wcProductId,
      sku: product.sku,
      name: product.name,
      quantity: requestedQty,
      unitPrice,
      lineTotal,
    });
  }

  const cartParam = lineItems.map((l) => `${l.wcProductId}:${l.quantity}`).join(',');
  const buildTargetUrl = (base) => {
    if (lineItems.length === 1) {
      const first = lineItems[0];
      return `${base}/checkout/?add-to-cart=${first.wcProductId}&quantity=${first.quantity}`;
    }
    return `${base}/checkout/?headless_cart=${encodeURIComponent(cartParam)}`;
  };

  if (storeUrl && mode === 'live') {
    return {
      mode: 'live',
      verified: true,
      checkoutUrl: buildTargetUrl(storeUrl),
      lineItems,
      total,
    };
  }

  return {
    mode: 'preview',
    verified: true,
    simulatedCheckoutUrl: buildTargetUrl('https://your-wordpress-site.com'),
    lineItems,
    total,
  };
}

export async function lookupWooOrder(orderId, email) {
  const cleanId = String(orderId || '').replace(/^#/, '').trim();
  const storeUrl = (process.env.WC_STORE_URL || '').replace(/\/+$/, '');
  const key = process.env.WC_CONSUMER_KEY || '';
  const secret = process.env.WC_CONSUMER_SECRET || '';

  if (!cleanId) {
    return { found: false, error: 'Please enter an Order ID (e.g. #WC-10482).' };
  }

  if (storeUrl && key && secret) {
    try {
      const numericId = cleanId.replace(/[^0-9]/g, '');
      const auth = Buffer.from(`${key}:${secret}`).toString('base64');
      const res = await fetch(`${storeUrl}/wp-json/wc/v3/orders/${numericId}`, {
        headers: { Authorization: `Basic ${auth}` },
        cache: 'no-store',
      });
      if (!res.ok) {
        return { found: false, error: 'Order not found in WooCommerce.' };
      }
      const order = await res.json();
      if (
        email &&
        order.billing?.email &&
        order.billing.email.toLowerCase() !== String(email).trim().toLowerCase()
      ) {
        return { found: false, error: 'Billing email does not match this order.' };
      }
      return {
        found: true,
        mode: 'live',
        orderId: `#${order.number || order.id}`,
        status: order.status,
        total: `$${order.total} ${order.currency || 'USD'}`,
        tracking: 'Synced from WooCommerce Fulfillment',
        items: (order.line_items || []).map((li) => `${li.quantity}x ${li.name}`),
      };
    } catch (err) {
      return { found: false, error: err.message };
    }
  }

  const normalized = cleanId.toUpperCase();
  if (normalized === 'WC-10482' || normalized === '10482') {
    return {
      found: true,
      mode: 'preview',
      orderId: '#WC-10482',
      status: 'Processing · In Transit (DHL Express)',
      total: '$1,299.99 USD',
      tracking: 'DHL-US-948271045',
      items: ['1x THANOSQUITO X9 — All Black'],
    };
  }

  return {
    found: true,
    mode: 'preview',
    orderId: `#${normalized}`,
    status: 'Confirmed · Preparing Dispatch (Demo)',
    total: '$1,299.99 USD',
    tracking: 'Assigned upon WooCommerce shipment',
    items: ['1x THANOSQUITO X9 — All Black'],
  };
}
