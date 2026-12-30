"use client";

import { useEffect, useState, type FormEvent } from "react";
import { PRODUCTS } from "../../lib/woocommerce";
import { useCart, type CatalogProduct } from "./CartProvider";
import { useLanguage } from "../i18n/LanguageProvider";
import { t } from "../../lib/i18n/translate";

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
  const { lang } = useLanguage();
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
      setOrderResult({ found: false, error: t("Unable to reach WooCommerce Order API.", lang) });
    } finally {
      setOrderLoading(false);
    }
  }

  return (
    <>
      <div
        className={isCartOpen ? "tq-wc-drawer-overlay is-open" : "tq-wc-drawer-overlay"}
        aria-hidden={!isCartOpen}
        onClick={() => setIsCartOpen(false)}
      >
        <aside
          className="tq-wc-drawer"
          role="dialog"
          aria-modal={isCartOpen}
          aria-label={t("Shopping Cart", lang)}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="tq-wc-drawer-header">
            <div className="tq-wc-drawer-heading">
              <h2 className="tq-wc-drawer-title">{t("Your Cart", lang)}</h2>
              <span className="tq-wc-drawer-count">
                {cartCount} {t(cartCount === 1 ? "item" : "items", lang)}
              </span>
            </div>
            <button
              type="button"
              className="tq-wc-close"
              onClick={() => setIsCartOpen(false)}
              aria-label={t("Close cart", lang)}
            >
              ×
            </button>
          </div>

          <div className="tq-wc-drawer-body">
            {cart.length === 0 ? (
              <div className="tq-wc-empty">
                <p className="tq-wc-empty-title">{t("Your cart is empty.", lang)}</p>
                <p className="tq-wc-empty-text">
                  {t("Add THANOSQUITO X9 to your cart to proceed with checkout.", lang)}
                </p>
                <button
                  type="button"
                  className="tq-wc-btn-primary"
                  onClick={() => setIsCartOpen(false)}
                >
                  {t("Continue Shopping", lang)}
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
                  const displayFinish = t(item.finish || "Dark Gray", lang);

                  return (
                    <li key={item.slug} className="tq-wc-cart-item">
                      <div className="tq-wc-cart-thumb">
                        <div aria-hidden="true" className="tq-wc-cart-thumb-glow" />
                        <img src={item.image} alt={displayTitle} />
                      </div>
                      <div className="tq-wc-cart-info">
                        <div className="tq-wc-cart-top">
                          <div className="tq-wc-cart-name">{displayTitle}</div>
                          <div className="tq-wc-cart-price" dir="ltr">
                            ${formattedUnitPrice}
                          </div>
                        </div>
                        <div className="tq-wc-cart-finish">
                          {t("Finish:", lang)} {displayFinish}
                        </div>
                        <div className="tq-wc-cart-controls">
                          <div
                            className="tq-wc-stepper tq-wc-cart-stepper"
                            aria-label={t("Quantity", lang)}
                            dir="ltr"
                          >
                            <button
                              type="button"
                              onClick={() =>
                                updateQty(item.slug, item.quantity - 1, stock.stockQuantity)
                              }
                              aria-label={t("Decrease quantity", lang)}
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
                              aria-label={t("Increase quantity", lang)}
                            >
                              +
                            </button>
                          </div>
                          <button
                            type="button"
                            className="tq-wc-remove"
                            onClick={() => removeFromCart(item.slug)}
                          >
                            {t("Remove", lang)}
                          </button>
                        </div>
                        {atMax && (
                          <div className="tq-wc-stock-cap">
                            {t("Max available stock reached", lang)}
                          </div>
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
                <span>{t("Subtotal", lang)}</span>
                <strong dir="ltr">${formattedSubtotal}</strong>
              </div>
              <p className="tq-wc-note">
                {t("Shipping and taxes calculated at checkout.", lang)}
              </p>
              <button
                type="button"
                className="tq-wc-btn-primary tq-wc-btn-full"
                disabled={checkoutLoading}
                onClick={() => startCheckout()}
              >
                {checkoutLoading
                  ? t("Preparing Checkout...", lang)
                  : t("Proceed to Checkout", lang)}
              </button>
              <button
                type="button"
                className="tq-wc-btn-continue"
                onClick={() => setIsCartOpen(false)}
              >
                {t("Continue Shopping", lang)}
              </button>
              <p className="tq-wc-drawer-trust">
                {t("Secure Checkout · 2-Year Warranty", lang)}
              </p>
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
              <span className="tq-wc-pill-ok">
                {t("Stock Verified · WooCommerce Handoff", lang)}
              </span>
              <button
                type="button"
                className="tq-wc-close"
                onClick={() => setCheckoutPreview(null)}
                aria-label={t("Close checkout preview", lang)}
              >
                ✕
              </button>
            </div>
            <h3 className="tq-wc-modal-title">
              {t("Ready for WooCommerce Checkout", lang)}
            </h3>
            <p className="tq-wc-modal-desc">
              {t(
                "Configure WC_STORE_URL in Vercel Project Settings to redirect shoppers directly to your WordPress + WooCommerce checkout (Stripe / PayPal / Apple Pay) with this verified order payload:",
                lang
              )}
            </p>
            <div className="tq-wc-url-box">
              <div className="tq-wc-url-label">
                {t("Target Checkout Redirect URL", lang)}
              </div>
              <code className="tq-wc-url-code" dir="ltr">
                {checkoutPreview.simulatedCheckoutUrl || checkoutPreview.checkoutUrl}
              </code>
            </div>
            <pre className="tq-wc-json" dir="ltr">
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
                {t("Reset Demo Cart", lang)}
              </button>
              <button
                type="button"
                className="tq-wc-btn-primary"
                onClick={() => setCheckoutPreview(null)}
              >
                {t("Continue Browsing", lang)}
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
                {t("Track WooCommerce Order", lang)}
              </h3>
              <button
                type="button"
                className="tq-wc-close"
                onClick={() => setIsOrderModalOpen(false)}
                aria-label={t("Close order tracker", lang)}
              >
                ✕
              </button>
            </div>
            <p className="tq-wc-modal-desc">
              {t(
                "Query live order fulfillment status via WordPress + WooCommerce REST API. Try demo order",
                lang
              )}{" "}
              <strong dir="ltr">#WC-10482</strong>.
            </p>
            <form onSubmit={handleOrderLookup} className="tq-wc-order-form">
              <label className="tq-wc-field">
                <span>{t("Order ID", lang)}</span>
                <input
                  type="text"
                  dir="ltr"
                  value={orderIdInput}
                  onChange={(e) => setOrderIdInput(e.target.value)}
                  placeholder="#WC-10482"
                  required
                />
              </label>
              <label className="tq-wc-field">
                <span>{t("Billing Email (optional in demo)", lang)}</span>
                <input
                  type="email"
                  dir="ltr"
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
                {orderLoading
                  ? t("Checking WooCommerce...", lang)
                  : t("Check Order Status", lang)}
              </button>
            </form>

            {orderResult && (
              <div className="tq-wc-order-result">
                {orderResult.found ? (
                  <>
                    <div>
                      <strong dir="ltr">{orderResult.orderId}</strong>{" "}
                      <span className="tq-wc-pill-ok">
                        {orderResult.mode === "live"
                          ? t("Live WC", lang)
                          : t("Preview", lang)}
                      </span>
                    </div>
                    <div>
                      <strong>{t("Status:", lang)}</strong> {orderResult.status}
                    </div>
                    <div>
                      <strong>{t("Tracking:", lang)}</strong> {orderResult.tracking}
                    </div>
                    <div>
                      <strong>{t("Items:", lang)}</strong>{" "}
                      {(orderResult.items || []).join(", ")} ({orderResult.total})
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
