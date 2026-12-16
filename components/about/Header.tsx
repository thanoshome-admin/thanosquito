"use client";

import { useEffect, useRef, useState } from "react";
import { HeaderCartButton } from "../commerce/HeaderCartButton";
import { LanguageFlag, type LanguageCode } from "./LanguageFlags";

const languages: LanguageCode[] = ["en", "de", "fr", "es", "nl", "pl", "sv", "no", "da"];
const navigation = [
  { label: "Home", href: "/" },
  { label: "Technology", href: "/technology/" },
  { label: "Products", href: "/products/" },
  { label: "About Us", href: "/about/", active: true },
  { label: "Distributors", href: "/distributors/" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [desktopLanguagesOpen, setDesktopLanguagesOpen] = useState(false);
  const [mobileLanguagesOpen, setMobileLanguagesOpen] = useState(false);
  const [language, setLanguage] = useState<LanguageCode>("en");
  const desktopLanguageRef = useRef<HTMLDivElement>(null);
  const mobileLanguageRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setDesktopLanguagesOpen(false);
        setMobileLanguagesOpen(false);
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!desktopLanguageRef.current?.contains(target)) setDesktopLanguagesOpen(false);
      if (!mobileLanguageRef.current?.contains(target)) setMobileLanguagesOpen(false);
      if (
        menuOpen &&
        !drawerRef.current?.contains(target) &&
        !menuButtonRef.current?.contains(target)
      ) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [menuOpen]);

  const selectLanguage = (code: LanguageCode) => {
    setLanguage(code);
    setDesktopLanguagesOpen(false);
    setMobileLanguagesOpen(false);
  };

  const closeMobileNavigation = () => {
    setMenuOpen(false);
    window.setTimeout(() => menuButtonRef.current?.focus({ preventScroll: true }), 0);
  };

  return (
    <header className="site-header" aria-label="THANOSQUITO global header">
      <div className="container header-inner">
        <a className="brand-lockup" href="/" aria-label="THANOSQUITO home">
          <img
            className="brand-logo"
            src="/images/thanosquito-logo.svg"
            alt="THANOSQUITO official logo"
            width="610"
            height="120"
          />
        </a>

        <nav className="main-nav" aria-label="Primary navigation">
          {navigation.map((item) => (
            <a
              key={item.label}
              className={`nav-link${item.active ? " active" : ""}`}
              href={item.href}
              aria-current={item.active ? "page" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <HeaderCartButton />

        <div
          className={`lang-selector${desktopLanguagesOpen ? " is-open" : ""}`}
          data-lang-selector
          ref={desktopLanguageRef}
        >
          <button
            className="lang-selector-toggle"
            type="button"
            aria-label="Select language"
            aria-haspopup="true"
            aria-expanded={desktopLanguagesOpen}
            onClick={() => setDesktopLanguagesOpen((open) => !open)}
          >
            {language.toUpperCase()} <span className="lang-caret" aria-hidden="true">▾</span>
          </button>
          <div className="lang-selector-panel" role="menu" aria-label="Language selector">
            {languages.map((code) => (
              <button
                key={code}
                className={`lang-option${language === code ? " is-current" : ""}`}
                type="button"
                data-lang={code}
                role="menuitemradio"
                aria-checked={language === code}
                onClick={() => selectLanguage(code)}
              >
                <LanguageFlag code={code} />
                <span>{code.toUpperCase()}</span>
              </button>
            ))}
          </div>
        </div>

        <a className="btn btn-primary btn-small header-partner" href="/contact/">Contact</a>

        <button
          ref={menuButtonRef}
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-controls="mobile-drawer"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="menu-lines" aria-hidden="true" />
        </button>
      </div>

      <nav
        ref={drawerRef}
        className="mobile-drawer"
        id="mobile-drawer"
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <div className="mobile-drawer-inner">
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              aria-current={item.active ? "page" : undefined}
              onClick={closeMobileNavigation}
            >
              {item.label}
            </a>
          ))}
          <div
            className={`mobile-lang${mobileLanguagesOpen ? " is-open" : ""}`}
            data-mobile-lang
            ref={mobileLanguageRef}
          >
            <button
              className="mobile-lang-toggle"
              type="button"
              aria-expanded={mobileLanguagesOpen}
              aria-controls="mobile-lang-panel"
              onClick={() => setMobileLanguagesOpen((open) => !open)}
            >
              <span className="mobile-lang-label">Language</span>
              <span className="mobile-lang-current">{language.toUpperCase()}</span>
              <span className="mobile-lang-arrow" aria-hidden="true">▾</span>
            </button>
            <div className="mobile-lang-panel" id="mobile-lang-panel">
              {languages.map((code) => (
                <button
                  key={code}
                  className={`mobile-lang-option${language === code ? " is-current" : ""}`}
                  type="button"
                  data-mobile-lang-option={code}
                  aria-current={language === code ? "true" : undefined}
                  onClick={() => selectLanguage(code)}
                >
                  <LanguageFlag code={code} />
                  <span>{code.toUpperCase()}</span>
                </button>
              ))}
            </div>
          </div>
          <a
            className="btn btn-primary"
            href="/contact/"
            onClick={closeMobileNavigation}
          >
            Contact
          </a>
        </div>
      </nav>
    </header>
  );
}
