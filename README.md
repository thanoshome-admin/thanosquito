# THANOSQUITO — Headless Next.js + WooCommerce Storefront

English-first B2C e-commerce storefront built with **Next.js 14** (App Router) and prepared for multi-language (`i18n`) expansion.

## Architecture Split
- **Frontend (Next.js 14)**: Storefront UI, product catalog, product detail pages (`/products/[slug]`), cart drawer, and multi-language dictionary (`EN`, `DE`, `FR`, `ES`).
- **Backend (WordPress + WooCommerce via `/api/wc`)**: Handles **inventory/stock sync**, **checkout/payment handoff**, and **order status lookup**.

## Environment Variables (Connect Live WooCommerce)
When your WordPress + WooCommerce site is ready, add these environment variables in Vercel Project Settings:
- `WC_STORE_URL`: e.g. `https://shop-backend.yourdomain.com`
- `WC_CONSUMER_KEY`: WooCommerce REST API Consumer Key (for order lookup)
- `WC_CONSUMER_SECRET`: WooCommerce REST API Consumer Secret (for order lookup)
