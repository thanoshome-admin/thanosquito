"use client";

import { useState } from "react";
import { X9_FINISH_PRODUCTS } from "../../lib/woocommerce";
import { useCart, type CatalogProduct } from "../commerce/CartProvider";

export function BuyX9Section() {
  const finishes = X9_FINISH_PRODUCTS as CatalogProduct[];
  const [selectedSlug, setSelectedSlug] = useState(finishes[0]?.slug || "x9-all-black");
  const [qty, setQty] = useState(1);

  const { getStock, addToCart, startCheckout, checkoutLoading, wcMode } = useCart();
  const activeProduct = finishes.find((p) => p.slug === selectedSlug) || finishes[0];
  const stock = getStock(activeProduct);
  const isOut = stock.stockStatus === "outofstock" || stock.stockQuantity <= 0;
  const maxQty = Math.max(1, stock.stockQuantity);

  function renderStockBadge() {
    if (isOut) {
      return <span className="tq-wc-badge-out">Out of Stock</span>;
    }
    if (stock.stockStatus === "lowstock" || stock.stockQuantity <= 5) {
      return <span className="tq-wc-badge-low">Low Stock · Only {stock.stockQuantity} left</span>;
    }
    return <span className="tq-wc-badge-in">In Stock ({stock.stockQuantity} available)</span>;
  }

  return (
    <section id="order-x9" className="tq-wc-buy-section" aria-labelledby="tq-order-title">
      <div className="tq-wc-buy-container">
        <div className="tq-wc-buy-grid">
          <div className="tq-wc-buy-stage">
            <img
              src={activeProduct.image}
              alt={activeProduct.name}
              className="tq-wc-buy-img"
            />
            <div className="tq-wc-buy-stage-meta">
              <span>{activeProduct.finish}</span>
              <span>SKU: {activeProduct.sku} · WC #{activeProduct.wcProductId}</span>
            </div>
          </div>

          <div className="tq-wc-buy-panel">
            <p className="tq-wc-eyebrow">ORDER THANOSQUITO X9</p>
            <h2 id="tq-order-title" className="tq-wc-buy-title">
              Configure &amp; Order Direct.
            </h2>
            <p className="tq-wc-buy-desc">
              Choose your finish below. Inventory availability, secure payment processing, and order tracking are synced directly with WooCommerce.
            </p>

            <div className="tq-wc-price-row">
              <span className="tq-wc-price">${stock.price.toFixed(2)}</span>
              <span className="tq-wc-currency">USD</span>
              {renderStockBadge()}
            </div>

            <div className="tq-wc-finish-label">Select Finish</div>
            <div className="tq-wc-finish-list" role="radiogroup" aria-label="Select X9 Finish">
              {finishes.map((item) => {
                const itemStock = getStock(item);
                const selected = item.slug === activeProduct.slug;
                return (
                  <button
                    key={item.slug}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    className={selected ? "tq-wc-finish-btn is-selected" : "tq-wc-finish-btn"}
                    onClick={() => {
                      setSelectedSlug(item.slug);
                      setQty(1);
                    }}
                  >
                    <span className="tq-wc-swatch" style={{ background: item.swatch }} />
                    <span className="tq-wc-finish-text">
                      <strong>{item.finish}</strong>
                      <small>{item.tagline}</small>
                    </span>
                    <span className="tq-wc-finish-stock">
                      {itemStock.stockQuantity > 0 ? `${itemStock.stockQuantity} in stock` : "Sold out"}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="tq-wc-buy-actions">
              <div className="tq-wc-stepper tq-wc-stepper-dark" aria-label="Quantity">
                <button
                  type="button"
                  disabled={isOut || qty <= 1}
                  onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span>{isOut ? 0 : qty}</span>
                <button
                  type="button"
                  disabled={isOut || qty >= maxQty}
                  onClick={() => setQty((prev) => Math.min(maxQty, prev + 1))}
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                className="tq-wc-btn-primary"
                disabled={isOut}
                onClick={() => addToCart(activeProduct, qty)}
              >
                {isOut ? "Out of Stock" : "Add to Cart"}
              </button>

              <button
                type="button"
                className="tq-wc-btn-outline"
                disabled={isOut || checkoutLoading}
                onClick={() =>
                  startCheckout([
                    {
                      slug: activeProduct.slug,
                      wcProductId: activeProduct.wcProductId,
                      sku: activeProduct.sku,
                      name: activeProduct.name,
                      finish: activeProduct.finish,
                      image: activeProduct.image,
                      price: stock.price,
                      quantity: qty,
                    },
                  ])
                }
              >
                {checkoutLoading ? "Checking Stock..." : "Buy Now (WooCommerce)"}
              </button>
            </div>

            <div className="tq-wc-sync-bar">
              <span className="tq-wc-sync-dot" />
              <span>
                {wcMode === "live"
                  ? "Connected to live WordPress + WooCommerce inventory & checkout"
                  : "Preview Mode · Set WC_STORE_URL in Vercel to connect live WooCommerce checkout"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
