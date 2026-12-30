"use client";

import { useEffect, useRef, useState } from "react";
import { HeaderCartButton } from "../commerce/HeaderCartButton";
import { DesktopLanguageSelector, MobileLanguageSelector } from "../i18n/LanguageSelector";
import { useLanguage } from "../i18n/LanguageProvider";
import { t } from "../../lib/i18n/translate";

const NAV_ITEMS = [
  { key: "home", label: "Home", href: "/" },
  { key: "technology", label: "Technology", href: "/technology/" },
  { key: "products", label: "Products", href: "/products/" },
  { key: "about", label: "About Us", href: "/about/" },
  { key: "distributors", label: "Distributors", href: "/distributors/" },
] as const;

export function UnifiedHeader({
  active,
  logoSrc = "/images/thanosquito-logo.svg",
  skipTarget = "#main-content",
  showSkip = false,
  brandClass = "brand-lockup brand-lockup-official",
}: {
  active: "home" | "technology" | "products" | "about" | "distributors" | "contact";
  logoSrc?: string;
  skipTarget?: string;
  showSkip?: boolean;
  brandClass?: string;
}) {
  const { lang, localizeHref } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    const onClickOutside = (event: MouseEvent) => {
      if (menuOpen && headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("click", onClickOutside);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("click", onClickOutside);
    };
  }, [menuOpen]);

  return (
    <>
      {showSkip && (
        <a className="skip-link" href={skipTarget}>
          {t("Skip to content", lang)}
        </a>
      )}
      <header
        aria-label={t("THANOSQUITO global header", lang)}
        className="site-header"
        ref={headerRef}
      >
        <div className="container header-inner">
          <a
            aria-label={t("THANOSQUITO home", lang)}
            className={brandClass}
            href={localizeHref("/")}
          >
            <img
              alt="THANOSQUITO official logo"
              className="brand-logo"
              decoding="async"
              height={120}
              src={logoSrc}
              width={610}
            />
          </a>

          <nav aria-label={t("Primary navigation", lang)} className="main-nav">
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.key;
              return (
                <a
                  key={item.key}
                  aria-current={isActive ? "page" : undefined}
                  className={`nav-link${isActive ? " active" : ""}`}
                  href={localizeHref(item.href)}
                >
                  {t(item.label, lang)}
                </a>
              );
            })}
          </nav>

          <HeaderCartButton />

          <DesktopLanguageSelector />

          <a
            aria-current={active === "contact" ? "page" : undefined}
            className="btn btn-primary btn-small header-partner"
            href={localizeHref("/contact/")}
          >
            {t("Contact", lang)}
          </a>

          <button
            ref={menuBtnRef}
            aria-controls="mobile-drawer"
            aria-expanded={menuOpen}
            aria-label={t(menuOpen ? "Close navigation menu" : "Open navigation menu", lang)}
            className="menu-toggle"
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span aria-hidden="true" className="menu-lines" />
          </button>
        </div>

        <nav
          aria-label={t("Mobile navigation", lang)}
          aria-hidden={!menuOpen}
          className="mobile-drawer"
          id="mobile-drawer"
        >
          <div className="mobile-drawer-inner">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.key}
                aria-current={active === item.key ? "page" : undefined}
                href={localizeHref(item.href)}
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => setMenuOpen(false)}
              >
                {t(item.label, lang)}
              </a>
            ))}
            <MobileLanguageSelector tabbable={menuOpen} />
            <a
              aria-current={active === "contact" ? "page" : undefined}
              className="btn btn-primary"
              href={localizeHref("/contact/")}
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => setMenuOpen(false)}
            >
              {t("Contact", lang)}
            </a>
          </div>
        </nav>
      </header>
    </>
  );
}
