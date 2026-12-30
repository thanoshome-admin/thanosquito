"use client";

import { DARK_GRAY_X9_PRODUCT } from "../../lib/woocommerce";
import { useCart, type CatalogProduct } from "../commerce/CartProvider";
import { useLanguage } from "../i18n/LanguageProvider";
import { t } from "../../lib/i18n/translate";

export function FinalCta() {
  const { lang } = useLanguage();
  const { getStock, addToCart, startCheckout, checkoutLoading } = useCart();
  const activeProduct = DARK_GRAY_X9_PRODUCT as CatalogProduct;
  const stock = getStock(activeProduct);
  const isOut = stock.stockStatus === "outofstock" || stock.stockQuantity <= 0;
  const formattedPrice = stock.price.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  function renderStockPill() {
    if (isOut) {
      return (
        <span className="pm-cta-2c-stock pm-cta-2c-stock-out">
          {t("Out of Stock", lang)}
        </span>
      );
    }
    return (
      <span className="pm-cta-2c-stock pm-cta-2c-stock-in">
        {t("In Stock", lang)}
      </span>
    );
  }

  return (
    <section aria-labelledby="pm-cta-title" className="pm pm-cta pm-cta-2c" id="order-x9">
      <span aria-hidden="true" className="pm-cta-legacy-anchor" id="contact" />
      <div className="pm-cta-inner container">
        <p className="pm-eyebrow">{t("Discover THANOSQUITO X9", lang)}</p>
        <h2 className="pm-cta-title" id="pm-cta-title">
          {t("Bring THANOSQUITO X9 Home.", lang)}
        </h2>
        <p className="pm-cta-desc">
          {t(
            "Thoughtfully engineered for quiet outdoor living. Order your THANOSQUITO X9 directly.",
            lang
          )}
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
            <span className="pm-cta-2c-caption">{t(activeProduct.finish, lang)}</span>
          </div>

          <div className="pm-cta-2c-details">
            <div className="pm-cta-2c-top">
              <div>
                <p className="pm-cta-2c-kicker">THANOSQUITO X9</p>
                <div className="pm-cta-2c-price-row" dir="ltr">
                  <span className="pm-cta-2c-price">${formattedPrice}</span>
                  <span className="pm-cta-2c-currency">USD</span>
                </div>
              </div>
              {renderStockPill()}
            </div>

            <p className="pm-cta-2c-spec">
              <span className="pm-cta-2c-spec-label">{t("Finish:", lang)}</span>{" "}
              {t("Dark Gray", lang)}
            </p>

            <p className="pm-cta-2c-included">
              {t(
                "Complete X9 System · Integrated CO₂ Module & Collection Chamber Included",
                lang
              )}
            </p>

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
                {checkoutLoading
                  ? t("Preparing Checkout...", lang)
                  : t("Buy Now", lang)}
              </button>
              <button
                type="button"
                className="pm-cta-2c-btn-secondary"
                disabled={isOut}
                onClick={() => addToCart(activeProduct, 1)}
              >
                {isOut ? t("Out of Stock", lang) : t("Add to Cart", lang)}
              </button>
            </div>

            <div className="pm-cta-2c-trust">
              <span>{t("Free Express Shipping", lang)}</span>
              <span aria-hidden="true">·</span>
              <span>{t("30-Day Home Trial", lang)}</span>
              <span aria-hidden="true">·</span>
              <span>{t("2-Year Warranty", lang)}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
