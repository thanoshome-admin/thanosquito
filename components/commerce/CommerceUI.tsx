"use client";

import { useEffect, useState, type FormEvent } from "react";
import { PRODUCTS } from "../../lib/woocommerce";
import { useCart, type CatalogProduct } from "./CartProvider";

type OrderResult = {
  found: boolean;
  mode?: string;
  orderId?: string;
  status?: string;
  total?: string;
  tracking?: string;
  items?: string[];
  error?: string;
};

export function CommerceUI() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    isCartOpen,
    setIsCartOpen,
    isOrderModalOpen,
    setIsOrderModalOpen,
    checkoutPreview,
    setCheckoutPreview,
    checkoutLoading,
    checkoutError,
    getStock,
    updateQty,
    removeFromCart,
    clearCart,
    startCheckout,
  } = useCart();

  const [orderIdInput, setOrderIdInput] = useState("#WC-10482");
  const [orderEmailInput, setOrderEmailInput] = useState("");
  const [orderResult, setOrderResult] = useState<OrderResult | null>(null);
  const [orderLoading, setOrderLoading] = useState(false);

  useEffect(() => {
    if (!isCartOpen) return;

    const htmlEl = document.documentElement;
    const bodyEl = document.body;
    const prevHtmlOverflow = htmlEl.style.overflow;
    const prevBodyOverflow = bodyEl.style.overflow;
    const prevBodyPaddingRight = bodyEl.style.paddingRight;
    const scrollbarWidth = window.innerWidth - htmlEl.clientWidth;

    htmlEl.style.overflow = "hidden";
    bodyEl.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      bodyEl.style.paddingRight = `${scrollbarWidth}px`;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsCartOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      htmlEl.style.overflow = prevHtmlOverflow;
      bodyEl.style.overflow = prevBodyOverflow;
      bodyEl.style.paddingRight = prevBodyPaddingRight;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isCartOpen, setIsCartOpen]);

  const formattedSubtotal = cartSubtotal.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  async function handleOrderLookup(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setOrderLoading(true);
    setOrderResult(null);
    try {
      const params = new URLSearchParams({
        action: "order",
        id: orderIdInput,
        email: orderEmailInput,
      });
      const res = await fetch(`/api/wc?${params.toString()}`);
      const data = await res.json();
      setOrderResult(data);
    } catch {
      setOrderResult({ found: false, error: "Unable to reach WooCommerce Order API." });
    } finally {
      setOrderLoading(false);
    }
  }

  return (
    <>
      <div className="tq-wc-dock" aria-label="Shopping cart">
        <button
          type="button"
          className="tq-wc-dock-btn tq-wc-dock-cart"
          onClick={() => setIsCartOpen(true)}
          aria-label={`Open shopping cart with ${cartCount} items`}
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <path d="M16 10a4 4 0 0 1-8 0" />
          </svg>
          <span>Cart</span>
          <span className="tq-wc-dock-badge">{cartCount}</span>
        </button>
      </div>

      <div
        className={isCartOpen ? "tq-wc-drawer-overlay is-open" : "tq-wc-drawer-overlay"}
        aria-hidden={!isCartOpen}
        onClick={() => setIsCartOpen(false)}
      >
        <aside
          className="tq-wc-drawer"
          role="dialog"
          aria-modal={isCartOpen}
          aria-label="Shopping Cart"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="tq-wc-drawer-header">
            <div className="tq-wc-drawer-heading">
              <h2 className="tq-wc-drawer-title">Your Cart</h2>
              <span className="tq-wc-drawer-count">
                {cartCount} {cartCount === 1 ? "item" : "items"}
              </span>
            </div>
            <button
              type="button"
              className="tq-wc-close"
              onClick={() => setIsCartOpen(false)}
              aria-label="Close cart"
            >
              ×
            </button>
          </div>

          <div className="tq-wc-drawer-body">
            {cart.length === 0 ? (
              <div className="tq-wc-empty">
                <p className="tq-wc-empty-title">Your cart is empty.</p>
                <p className="tq-wc-empty-text">
                  Add THANOSQUITO X9 to your cart to proceed with checkout.
                </p>
                <button
                  type="button"
                  className="tq-wc-btn-primary"
                  onClick={() => setIsCartOpen(false)}
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              <ul className="tq-wc-cart-list">
                {cart.map((item) => {
                  const catalogItem = (PRODUCTS as CatalogProduct[]).find(
                    (p) => p.slug === item.slug
                  );
                  const stock = catalogItem
                    ? getStock(catalogItem)
                    : { stockQuantity: 99, price: item.price };
                  const unitPrice = stock.price ?? item.price;
                  const formattedUnitPrice = unitPrice.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  });
                  const atMax = item.quantity >= stock.stockQuantity;
                  const displayTitle =
                    item.wcProductId === 14 || item.slug.startsWith("x9-")
                      ? "THANOSQUITO X9"
                      : item.name;
                  const displayFinish = item.finish || "Dark Gray";

                  return (
                    <li key={item.slug} className="tq-wc-cart-item">
                      <div className="tq-wc-cart-thumb">
                        <div aria-hidden="true" className="tq-wc-cart-thumb-glow" />
                        <img src={item.image} alt={displayTitle} />
                      </div>
                      <div className="tq-wc-cart-info">
                        <div className="tq-wc-cart-top">
                          <div className="tq-wc-cart-name">{displayTitle}</div>
                          <div className="tq-wc-cart-price">${formattedUnitPrice}</div>
                        </div>
                        <div className="tq-wc-cart-finish">Finish: {displayFinish}</div>
                        <div className="tq-wc-cart-controls">
                          <div className="tq-wc-stepper tq-wc-cart-stepper" aria-label="Quantity">
                            <button
                              type="button"
                              onClick={() =>
                                updateQty(item.slug, item.quantity - 1, stock.stockQuantity)
                              }
                              aria-label="Decrease quantity"
                            >
                              −
                            </button>
                            <span>{item.quantity}</span>
                            <button
                              type="button"
                              disabled={atMax}
                              onClick={() =>
                                updateQty(item.slug, item.quantity + 1, stock.stockQuantity)
                              }
                              aria-label="Increase quantity"
                            >
                              +
                            </button>
                          </div>
                          <button
                            type="button"
                            className="tq-wc-remove"
                            onClick={() => removeFromCart(item.slug)}
                          >
                            Remove
                          </button>
                        </div>
                        {atMax && (
                          <div className="tq-wc-stock-cap">Max available stock reached</div>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {cart.length > 0 && (
            <div className="tq-wc-drawer-footer">
              {checkoutError && <div className="tq-wc-error">{checkoutError}</div>}
              <div className="tq-wc-subtotal-row">
                <span>Subtotal</span>
                <strong>${formattedSubtotal}</strong>
              </div>
              <p className="tq-wc-note">Shipping and taxes calculated at checkout.</p>
              <button
                type="button"
                className="tq-wc-btn-primary tq-wc-btn-full"
                disabled={checkoutLoading}
                onClick={() => startCheckout()}
              >
                {checkoutLoading ? "Preparing Checkout..." : "Proceed to Checkout"}
              </button>
              <button
                type="button"
                className="tq-wc-btn-continue"
                onClick={() => setIsCartOpen(false)}
              >
                Continue Shopping
              </button>
              <p className="tq-wc-drawer-trust">Secure Checkout · 2-Year Warranty</p>
            </div>
          )}
        </aside>
      </div>

      {checkoutPreview && (
        <div
          className="tq-wc-backdrop tq-wc-backdrop-center"
          onClick={() => setCheckoutPreview(null)}
        >
          <div className="tq-wc-modal" onClick={(e) => e.stopPropagation()}>
            <div className="tq-wc-modal-head">
              <span className="tq-wc-pill-ok">Stock Verified · WooCommerce Handoff</span>
              <button
                type="button"
                className="tq-wc-close"
                onClick={() => setCheckoutPreview(null)}
                aria-label="Close checkout preview"
              >
                ✕
              </button>
            </div>
            <h3 className="tq-wc-modal-title">Ready for WooCommerce Checkout</h3>
            <p className="tq-wc-modal-desc">
              Configure <code>WC_STORE_URL</code> in Vercel Project Settings to redirect shoppers directly to your WordPress + WooCommerce checkout (Stripe / PayPal / Apple Pay) with this verified order payload:
            </p>
            <div className="tq-wc-url-box">
              <div className="tq-wc-url-label">Target Checkout Redirect URL</div>
              <code className="tq-wc-url-code">
                {checkoutPreview.simulatedCheckoutUrl || checkoutPreview.checkoutUrl}
              </code>
            </div>
            <pre className="tq-wc-json">
              {JSON.stringify(
                {
                  verified: checkoutPreview.verified,
                  total: `$${Number(checkoutPreview.total || 0).toFixed(2)} USD`,
                  lineItems: checkoutPreview.lineItems,
                },
                null,
                2
              )}
            </pre>
            <div className="tq-wc-modal-actions">
              <button
                type="button"
                className="tq-wc-btn-ghost"
                onClick={() => {
                  clearCart();
                  setCheckoutPreview(null);
                }}
              >
                Reset Demo Cart
              </button>
              <button
                type="button"
                className="tq-wc-btn-primary"
                onClick={() => setCheckoutPreview(null)}
              >
                Continue Browsing
              </button>
            </div>
          </div>
        </div>
      )}

      {isOrderModalOpen && (
        <div
          className="tq-wc-backdrop tq-wc-backdrop-center"
          onClick={() => setIsOrderModalOpen(false)}
        >
          <div className="tq-wc-modal" onClick={(e) => e.stopPropagation()}>
            <div className="tq-wc-modal-head">
              <h3 className="tq-wc-modal-title" style={{ margin: 0 }}>
                Track WooCommerce Order
              </h3>
              <button
                type="button"
                className="tq-wc-close"
                onClick={() => setIsOrderModalOpen(false)}
                aria-label="Close order tracker"
              >
                ✕
              </button>
            </div>
            <p className="tq-wc-modal-desc">
              Query live order fulfillment status via WordPress + WooCommerce REST API. Try demo order <strong>#WC-10482</strong>.
            </p>
            <form onSubmit={handleOrderLookup} className="tq-wc-order-form">
              <label className="tq-wc-field">
                <span>Order ID</span>
                <input
                  type="text"
                  value={orderIdInput}
                  onChange={(e) => setOrderIdInput(e.target.value)}
                  placeholder="#WC-10482"
                  required
                />
              </label>
              <label className="tq-wc-field">
                <span>Billing Email (optional in demo)</span>
                <input
                  type="email"
                  value={orderEmailInput}
                  onChange={(e) => setOrderEmailInput(e.target.value)}
                  placeholder="customer@example.com"
                />
              </label>
              <button
                type="submit"
                className="tq-wc-btn-primary tq-wc-btn-full"
                disabled={orderLoading}
              >
                {orderLoading ? "Checking WooCommerce..." : "Check Order Status"}
              </button>
            </form>

            {orderResult && (
              <div className="tq-wc-order-result">
                {orderResult.found ? (
                  <>
                    <div>
                      <strong>{orderResult.orderId}</strong>{" "}
                      <span className="tq-wc-pill-ok">
                        {orderResult.mode === "live" ? "Live WC" : "Preview"}
                      </span>
                    </div>
                    <div>
                      <strong>Status:</strong> {orderResult.status}
                    </div>
                    <div>
                      <strong>Tracking:</strong> {orderResult.tracking}
                    </div>
                    <div>
                      <strong>Items:</strong> {(orderResult.items || []).join(", ")} (
                      {orderResult.total})
                    </div>
                  </>
                ) : (
                  <div className="tq-wc-error">{orderResult.error}</div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
