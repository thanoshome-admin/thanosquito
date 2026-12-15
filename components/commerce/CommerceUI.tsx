"use client";

import { useState, type FormEvent } from "react";
import { ACCESSORY_PRODUCT, PRODUCTS } from "../../lib/woocommerce";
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
    wcMode,
    isCartOpen,
    setIsCartOpen,
    isOrderModalOpen,
    setIsOrderModalOpen,
    checkoutPreview,
    setCheckoutPreview,
    checkoutLoading,
    checkoutError,
    getStock,
    addToCart,
    updateQty,
    removeFromCart,
    clearCart,
    startCheckout,
  } = useCart();

  const [orderIdInput, setOrderIdInput] = useState("#WC-10482");
  const [orderEmailInput, setOrderEmailInput] = useState("");
  const [orderResult, setOrderResult] = useState<OrderResult | null>(null);
  const [orderLoading, setOrderLoading] = useState(false);

  const accessory = ACCESSORY_PRODUCT as CatalogProduct | undefined;
  const hasAccessory = accessory ? cart.some((item) => item.slug === accessory.slug) : true;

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
      <div className="tq-wc-dock" aria-label="Shopping cart and order tracking">
        <button
          type="button"
          className="tq-wc-dock-btn tq-wc-dock-orders"
          onClick={() => setIsOrderModalOpen(true)}
          title="Track WooCommerce Order"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
            <rect x="9" y="3" width="6" height="4" rx="1" />
            <path d="M9 12h6M9 16h4" />
          </svg>
          <span>Orders</span>
        </button>

        <button
          type="button"
          className="tq-wc-dock-btn tq-wc-dock-cart"
          onClick={() => setIsCartOpen(true)}
          aria-label={`Open shopping cart with ${cartCount} items`}
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <path d="M16 10a4 4 0 0 1-8 0" />
          </svg>
          <span>Cart</span>
          <span className="tq-wc-dock-badge">{cartCount}</span>
        </button>
      </div>

      {isCartOpen && (
        <div className="tq-wc-backdrop tq-wc-backdrop-right" onClick={() => setIsCartOpen(false)}>
          <aside
            className="tq-wc-drawer"
            onClick={(e) => e.stopPropagation()}
            aria-label="Shopping Cart"
          >
            <div className="tq-wc-drawer-header">
              <div>
                <h2 className="tq-wc-drawer-title">Your Cart ({cartCount})</h2>
                <span className="tq-wc-mode-tag">
                  {wcMode === "live" ? "WooCommerce Live Sync" : "WooCommerce Checkout Ready"}
                </span>
              </div>
              <button
                type="button"
                className="tq-wc-close"
                onClick={() => setIsCartOpen(false)}
                aria-label="Close cart"
              >
                ✕
              </button>
            </div>

            <div className="tq-wc-drawer-body">
              {cart.length === 0 ? (
                <div className="tq-wc-empty">
                  <p className="tq-wc-empty-title">Your cart is empty.</p>
                  <p className="tq-wc-empty-text">
                    Select a THANOSQUITO X9 finish on the Products page to test live WooCommerce inventory and checkout handoff.
                  </p>
                  <a
                    href="/products/#order-x9"
                    className="tq-wc-btn-primary"
                    onClick={() => setIsCartOpen(false)}
                  >
                    Configure X9
                  </a>
                </div>
              ) : (
                <>
                  <ul className="tq-wc-cart-list">
                    {cart.map((item) => {
                      const catalogItem = (PRODUCTS as CatalogProduct[]).find(
                        (p) => p.slug === item.slug
                      );
                      const stock = catalogItem ? getStock(catalogItem) : { stockQuantity: 99 };
                      const atMax = item.quantity >= stock.stockQuantity;

                      return (
                        <li key={item.slug} className="tq-wc-cart-item">
                          <div className="tq-wc-cart-thumb">
                            <img src={item.image} alt={item.name} />
                          </div>
                          <div className="tq-wc-cart-info">
                            <div className="tq-wc-cart-name">{item.name}</div>
                            <div className="tq-wc-cart-meta">
                              ${item.price.toFixed(2)} · SKU: {item.sku} · WC #{item.wcProductId}
                            </div>
                            <div className="tq-wc-cart-controls">
                              <div className="tq-wc-stepper">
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
                              <div className="tq-wc-stock-cap">Max WooCommerce stock reached</div>
                            )}
                          </div>
                        </li>
                      );
                    })}
                  </ul>

                  {accessory && !hasAccessory && (
                    <div className="tq-wc-upsell">
                      <img src={accessory.image} alt={accessory.name} className="tq-wc-upsell-img" />
                      <div className="tq-wc-upsell-body">
                        <div className="tq-wc-upsell-title">{accessory.name}</div>
                        <div className="tq-wc-upsell-price">${accessory.price.toFixed(2)} USD</div>
                      </div>
                      <button
                        type="button"
                        className="tq-wc-upsell-btn"
                        onClick={() => addToCart(accessory, 1)}
                      >
                        + Add
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>

            {cart.length > 0 && (
              <div className="tq-wc-drawer-footer">
                {checkoutError && <div className="tq-wc-error">{checkoutError}</div>}
                <div className="tq-wc-subtotal-row">
                  <span>Subtotal</span>
                  <strong>${cartSubtotal.toFixed(2)} USD</strong>
                </div>
                <p className="tq-wc-note">
                  Shipping, tax, and payment (Stripe / PayPal / Apple Pay) are handled securely by WooCommerce Checkout.
                </p>
                <button
                  type="button"
                  className="tq-wc-btn-primary tq-wc-btn-full"
                  disabled={checkoutLoading}
                  onClick={() => startCheckout()}
                >
                  {checkoutLoading
                    ? "Validating WooCommerce Stock..."
                    : "Proceed to WooCommerce Checkout"}
                </button>
              </div>
            )}
          </aside>
        </div>
      )}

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
