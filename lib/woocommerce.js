export const PRODUCTS = [
  {
    slug: 'smart-zone-repeller-pro',
    wcProductId: 101,
    sku: 'TQ-PRO-01',
    category: 'devices',
    name: 'Smart Zone Repeller Pro',
    tagline: '30-ft odorless patio shield with app timer',
    description:
      'Engineered for decks, backyards, and open-air dining. Creates an invisible 30-foot mosquito barrier in under 10 minutes without smoke, open flames, or DEET spray.',
    price: 89.0,
    compareAtPrice: 109.0,
    rating: 4.9,
    reviews: 318,
    stockStatus: 'instock',
    stockQuantity: 42,
    accentColor: '#0f766e',
    features: [
      '30-foot continuous protection zone',
      'USB-C rechargeable (14-hour battery)',
      'Whisper-quiet thermal diffusion',
      'Weather-resistant IPX5 aluminum body',
    ],
    specs: {
      Coverage: 'Up to 700 sq ft (30 ft zone)',
      Battery: '5,000 mAh Li-Ion · USB-C',
      Runtime: '14 hours per charge',
      Weight: '380 g',
      'WC Product ID': '#101',
    },
  },
  {
    slug: 'solar-patio-shield-lantern',
    wcProductId: 102,
    sku: 'TQ-LNT-02',
    category: 'lanterns',
    name: 'Solar Patio Shield Lantern',
    tagline: 'Warm ambient lighting meets active defense',
    description:
      'Dual-purpose architectural patio lantern combining 2700K dimmable warm glow with precision mosquito diffusion. Charges automatically by day or via USB-C.',
    price: 64.0,
    compareAtPrice: 79.0,
    rating: 4.8,
    reviews: 204,
    stockStatus: 'instock',
    stockQuantity: 27,
    accentColor: '#b45309',
    features: [
      '2700K warm architectural LED glow',
      'High-efficiency monocrystalline solar top',
      '3 brightness + diffusion modes',
      'Rainproof anodized handle',
    ],
    specs: {
      Coverage: '20 ft diameter zone',
      Lighting: '40–220 Lumens (2700K)',
      Charging: 'Solar + USB-C fast charge',
      Weight: '440 g',
      'WC Product ID': '#102',
    },
  },
  {
    slug: 'ultrasonic-home-pod-duo',
    wcProductId: 103,
    sku: 'TQ-POD-03',
    category: 'devices',
    name: 'Ultrasonic Home Pod Duo',
    tagline: 'Silent indoor bedroom & nursery protection',
    description:
      'Minimalist plug-in dual pack designed for bedrooms, nurseries, and home offices. Zero chemicals, zero cartridges, zero audible hum.',
    price: 49.0,
    compareAtPrice: 59.0,
    rating: 4.7,
    reviews: 156,
    stockStatus: 'lowstock',
    stockQuantity: 4,
    accentColor: '#1d4ed8',
    features: [
      '100% chemical-free & pet-safe indoors',
      'Includes 2 synchronized wall pods',
      'Soft night-light halo toggle',
      'Low 2W continuous power draw',
    ],
    specs: {
      Coverage: '2 rooms (up to 400 sq ft each)',
      Power: 'AC 100–240V Global Plug',
      Noise: '0 dB silent operation',
      Weight: '110 g per pod',
      'WC Product ID': '#103',
    },
  },
  {
    slug: 'botanical-refill-4-pack',
    wcProductId: 104,
    sku: 'TQ-RFL-04',
    category: 'refills',
    name: 'Botanical Refill 4-Pack',
    tagline: '160 hours of clean cedar & citronella defense',
    description:
      'Precision-sealed liquid cartridges formulated for all Thanosquito Zone Repellers and Patio Lanterns. Snap-in swap takes two seconds with zero mess.',
    price: 29.0,
    compareAtPrice: 36.0,
    rating: 4.9,
    reviews: 412,
    stockStatus: 'instock',
    stockQuantity: 185,
    accentColor: '#15803d',
    features: [
      '40 hours per cartridge (160 hours total)',
      'Scent-free & light cedar options',
      'Recyclable cartridge housing',
      '3-year sealed shelf stability',
    ],
    specs: {
      Duration: '160 Hours Total',
      Compatibility: 'Pro Repeller & Solar Lantern',
      Formula: 'Plant-derived active blend',
      PackSize: '4 Cartridges',
      'WC Product ID': '#104',
    },
  },
  {
    slug: 'camp-trail-mini-clip',
    wcProductId: 105,
    sku: 'TQ-CMP-05',
    category: 'devices',
    name: 'Camp & Trail Mini Clip',
    tagline: 'Featherweight carabiner clip for hikes & travel',
    description:
      'Clips directly to backpacks, tent loops, or strollers. Rugged rubberized shell built for alpine trails, lakeside camps, and evening walks.',
    price: 39.0,
    compareAtPrice: null,
    rating: 4.6,
    reviews: 89,
    stockStatus: 'outofstock',
    stockQuantity: 0,
    accentColor: '#475569',
    features: [
      'Ultra-light 125g trail build',
      'Integrated aerospace carabiner clip',
      '10-hour rapid USB-C battery',
      'Shockproof silicone bumper',
    ],
    specs: {
      Coverage: '15 ft personal bubble',
      Battery: '2,400 mAh USB-C',
      Rating: 'IP66 Dust & Water Resistant',
      Weight: '125 g',
      'WC Product ID': '#105',
    },
  },
  {
    slug: 'whole-yard-starter-bundle',
    wcProductId: 106,
    sku: 'TQ-BND-06',
    category: 'bundles',
    name: 'Whole-Yard Starter Bundle',
    tagline: 'Pro Repeller + Solar Lantern + 4-Pack Refills',
    description:
      'Complete backyard coverage out of the box. Pair the Smart Zone Repeller Pro and Solar Patio Lantern for overlapping 50-foot perimeter protection.',
    price: 159.0,
    compareAtPrice: 182.0,
    rating: 5.0,
    reviews: 127,
    stockStatus: 'instock',
    stockQuantity: 19,
    accentColor: '#0f172a',
    features: [
      'Includes 1x Smart Zone Repeller Pro',
      'Includes 1x Solar Patio Shield Lantern',
      'Includes 1x Botanical Refill 4-Pack (160 hrs)',
      'Instant bundle savings + Free Express Shipping',
    ],
    specs: {
      Coverage: 'Up to 1,100 sq ft combined',
      Included: '2 Devices + 4 Refills',
      Warranty: '2-Year Replacement Guarantee',
      Shipping: 'Free Express Shipping Included',
      'WC Product ID': '#106',
    },
  },
];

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
          typeof wp.stock_availability?.max_quantity === 'number'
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

  if (storeUrl && mode === 'live') {
    return {
      mode: 'live',
      verified: true,
      checkoutUrl: `${storeUrl}/checkout/?headless_cart=${encodeURIComponent(cartParam)}`,
      lineItems,
      total,
    };
  }

  return {
    mode: 'preview',
    verified: true,
    simulatedCheckoutUrl: `https://your-wordpress-site.com/checkout/?headless_cart=${encodeURIComponent(cartParam)}`,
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

  // Preview demo response
  const normalized = cleanId.toUpperCase();
  if (normalized === 'WC-10482' || normalized === '10482') {
    return {
      found: true,
      mode: 'preview',
      orderId: '#WC-10482',
      status: 'Processing · In Transit (DHL Express)',
      total: '$159.00 USD',
      tracking: 'DHL-US-948271045',
      items: ['1x Whole-Yard Starter Bundle'],
    };
  }

  return {
    found: true,
    mode: 'preview',
    orderId: `#${normalized}`,
    status: 'Confirmed · Preparing Dispatch (Demo)',
    total: '$89.00 USD',
    tracking: 'Assigned upon WooCommerce shipment',
    items: ['1x Smart Zone Repeller Pro'],
  };
}
