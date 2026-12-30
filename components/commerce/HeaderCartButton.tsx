"use client";

import { useCart } from "./CartProvider";
import { useLanguage } from "../i18n/LanguageProvider";
import { t } from "../../lib/i18n/translate";

export function HeaderCartButton() {
  const { cartCount, setIsCartOpen } = useCart();
  const { lang } = useLanguage();

  return (
    <button
      type="button"
      className="tq-header-cart-btn"
      onClick={() => setIsCartOpen(true)}
      aria-label={
        cartCount > 0
          ? `${t("Open cart", lang)} (${cartCount})`
          : t("Open cart", lang)
      }
    >
      <svg
        className="tq-header-cart-icon"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M6.5 8h11l1.1 11.5a1.5 1.5 0 0 1-1.5 1.5H6.9a1.5 1.5 0 0 1-1.5-1.5L6.5 8Z" />
        <path d="M9 8V6a3 3 0 0 1 6 0v2" />
      </svg>
      {cartCount > 0 && (
        <span className="tq-header-cart-badge" aria-hidden="true">
          {cartCount > 99 ? "99+" : cartCount}
        </span>
      )}
    </button>
  );
}
