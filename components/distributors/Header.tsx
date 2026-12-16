"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { HeaderCartButton } from "../commerce/HeaderCartButton";
import { Flag } from "./Flag";
import { languages, navigation, type Language } from "./site-data";

export function Header() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const [mobileLanguageOpen, setMobileLanguageOpen] = useState(false);
  const [language, setLanguage] = useState<Language>("en");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setLanguageOpen(false);
        setMobileLanguageOpen(false);
      }
    };
    const onPointerDown = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
        setLanguageOpen(false);
        setMobileLanguageOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("click", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("click", onPointerDown);
    };
  }, []);

  useEffect(() => {
    if (!notice) return;
    const timeout = window.setTimeout(() => setNotice(""), 5000);
    return () => window.clearTimeout(timeout);
  }, [notice]);

  const selectLanguage = (value: Language) => {
    setLanguage(value);
    setLanguageOpen(false);
    setNotice(
      value === "en"
        ? "English selected."
        : `${value.toUpperCase()} selected. The supplied page content is available in English only.`,
    );
  };

  const isCurrent = (label: string, href: string) => {
    if (label === "Distributors") return pathname === "/distributors" || pathname === "/distributors/";
    if (label === "Home") return pathname === "/";
    return pathname === href.replace(/\/$/, "");
  };

  const languageOptions = (mobile = false) => (
    languages.map((item) => (
      <button
        className={`${mobile ? "mobile-lang-option" : "lang-option"}${language === item ? " is-current" : ""}`}
        type="button"
        key={item}
        onClick={() => selectLanguage(item)}
        aria-current={language === item ? "true" : undefined}
      >
        <span className="lang-flag" aria-hidden="true"><Flag language={item} /></span>
        <span>{item.toUpperCase()}</span>
      </button>
    ))
  );

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header" aria-label="THANOSQUITO global header" ref={headerRef}>
        <div className="container header-inner">
          <a className="brand-lockup brand-lockup-official" href="/" aria-label="THANOSQUITO home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="brand-logo" src="/images/thanosquito-logo.svg" alt="THANOSQUITO official logo" width="610" height="120" />
          </a>

          <nav className="main-nav" aria-label="Primary navigation">
            {navigation.map((item) => (
              <a
                className={`nav-link${isCurrent(item.label, item.href) ? " active" : ""}`}
                href={item.href}
                key={item.label}
                aria-current={isCurrent(item.label, item.href) ? "page" : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <HeaderCartButton />

          <div className={`lang-selector${languageOpen ? " is-open" : ""}`}>
            <button
              className="lang-selector-toggle"
              type="button"
              aria-label="Select language"
              aria-haspopup="true"
              aria-expanded={languageOpen}
              onClick={() => setLanguageOpen((open) => !open)}
            >
              {language.toUpperCase()} <span className="lang-caret" aria-hidden="true">▾</span>
            </button>
            <div className="lang-selector-panel" aria-label="Language selector">
              {languageOptions()}
            </div>
          </div>

          <a className="btn btn-primary btn-small header-partner" href="/contact/">Contact</a>

          <button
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

        <nav className="mobile-drawer" id="mobile-drawer" aria-label="Mobile navigation">
          <div className="mobile-drawer-inner">
            {navigation.map((item) => (
              <a
                href={item.href}
                key={item.label}
                aria-current={isCurrent(item.label, item.href) ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <div className={`mobile-lang${mobileLanguageOpen ? " is-open" : ""}`}>
              <button
                className="mobile-lang-toggle"
                type="button"
                aria-expanded={mobileLanguageOpen}
                aria-controls="mobile-lang-panel"
                onClick={() => setMobileLanguageOpen((open) => !open)}
              >
                <span className="mobile-lang-label">Language</span>
                <span className="mobile-lang-current">{language.toUpperCase()}</span>
                <span className="mobile-lang-arrow" aria-hidden="true">▾</span>
              </button>
              <div className="mobile-lang-panel" id="mobile-lang-panel">
                {languageOptions(true)}
              </div>
            </div>
            <a className="btn btn-primary" href="/contact/" onClick={() => setMenuOpen(false)}>Contact</a>
          </div>
        </nav>
      </header>
      {notice && <div className="language-notice" role="status">{notice}</div>}
    </>
  );
}
