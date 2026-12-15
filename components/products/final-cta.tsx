"use client";

import { useState } from "react";
import { X9_FINISH_PRODUCTS } from "../../lib/woocommerce";
import { useCart, type CatalogProduct } from "../commerce/CartProvider";

export function FinalCta() {
  const finishes = X9_FINISH_PRODUCTS as CatalogProduct[];
  const [selectedSlug, setSelectedSlug] = useState(finishes[0]?.slug || "x9-all-black");

  const { getStock, addToCart, startCheckout, checkoutLoading } = useCart();
  const activeProduct = finishes.find((p) => p.slug === selectedSlug) || finishes[0];
  const stock = getStock(activeProduct);
  const isOut = stock.stockStatus === "outofstock" || stock.stockQuantity <= 0;
  const formattedPrice = stock.price.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  function renderStockPill() {
    if (isOut) {
      return <span className="pm-cta-2c-stock pm-cta-2c-stock-out">Out of Stock</span>;
    }
    if (stock.stockStatus === "lowstock" || stock.stockQuantity <= 5) {
      return (
        <span className="pm-cta-2c-stock pm-cta-2c-stock-low">
          Low Stock · Only {stock.stockQuantity} left
        </span>
      );
    }
    return <span className="pm-cta-2c-stock pm-cta-2c-stock-in">In Stock · Ships in 24h</span>;
  }

  return (
    <section aria-labelledby="pm-cta-title" className="pm pm-cta pm-cta-2c" id="contact">
      <div className="pm-cta-inner container">
        <p className="pm-eyebrow">Discover THANOSQUITO X9</p>
        <h2 className="pm-cta-title" id="pm-cta-title">
          Bring THANOSQUITO X9 Home.
        </h2>
        <p className="pm-cta-desc">
          Engineered for effortless, chemical-free outdoor living. Choose your finish and order
          direct — delivered ready for quiet, continuous backyard protection.
        </p>

        <div className="pm-cta-2c-card">
          <div className="pm-cta-2c-media">
            <div aria-hidden="true" className="pm-cta-2c-glow" />
            <img
              src={activeProduct.image}
              alt={activeProduct.name}
              className="pm-cta-2c-img"
              width={680}
              height={1512}
            />
            <span className="pm-cta-2c-caption">{activeProduct.finish}</span>
          </div>

          <div className="pm-cta-2c-details">
            <div className="pm-cta-2c-top">
              <div>
                <p className="pm-cta-2c-kicker">THANOSQUITO X9 · DIRECT TO HOME</p>
                <div className="pm-cta-2c-price-row">
                  <span className="pm-cta-2c-price">${formattedPrice}</span>
                  <span className="pm-cta-2c-currency">USD</span>
                </div>
              </div>
              {renderStockPill()}
            </div>

            <p className="pm-cta-2c-included">
              Complete X9 System · Integrated CO₂ Module &amp; Collection Chamber Included
            </p>

            <div className="pm-cta-2c-finishes" role="radiogroup" aria-label="Choose X9 finish">
              {finishes.map((item) => {
                const selected = item.slug === activeProduct.slug;
                return (
                  <button
                    key={item.slug}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    className={
                      selected ? "pm-cta-2c-finish is-active" : "pm-cta-2c-finish"
                    }
                    onClick={() => setSelectedSlug(item.slug)}
                  >
                    <span className="pm-cta-2c-swatch" style={{ background: item.swatch }} />
                    <span>{item.finish}</span>
                  </button>
                );
              })}
            </div>

            <div className="pm-cta-actions pm-cta-2c-actions">
              <button
                type="button"
                className="btn btn-primary pm-cta-btn"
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
                      quantity: 1,
                    },
                  ])
                }
              >
                {checkoutLoading ? "Preparing Checkout..." : `Buy Now — $${formattedPrice}`}
              </button>
              <button
                type="button"
                className="pm-cta-2c-btn-secondary"
                disabled={isOut}
                onClick={() => addToCart(activeProduct, 1)}
              >
                {isOut ? "Out of Stock" : "Add to Cart"}
              </button>
            </div>

            <div className="pm-cta-2c-trust">
              <span>Free Express Shipping</span>
              <span aria-hidden="true">·</span>
              <span>30-Day Home Trial</span>
              <span aria-hidden="true">·</span>
              <span>2-Year Warranty</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
