"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { HeaderCartButton } from "../commerce/HeaderCartButton";
import { DesktopLanguageSelector, MobileLanguageSelector } from "./LanguageSelector";
import { navigation, type LanguageCode } from "../../data/navigation";

type SiteHeaderProps = {
  current?: string;
};

export function SiteHeader({ current = "contact" }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [language, setLanguage] = useState<LanguageCode>("en");
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const contactHref = "/contact/";

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const handleClick = (event: MouseEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setMenuOpen(false);
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("click", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("click", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, [menuOpen]);

  return (
    <header className="site-header" aria-label="THANOSQUITO global header" ref={headerRef}>
      <div className="container header-inner">
        <Link className="brand-lockup brand-lockup-official" href="/" aria-label="THANOSQUITO home">
          <Image
            className="brand-logo"
            src="/assets/thanosquito-logo.svg"
            alt="THANOSQUITO"
            width={610}
            height={120}
            priority
          />
        </Link>

        <nav className="main-nav" aria-label="Primary navigation">
          {navigation.map((item) => (
            <Link
              key={item.key}
              className={`nav-link${current === item.key ? " active" : ""}`}
              href={item.href}
              aria-current={current === item.key ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <HeaderCartButton />

        <DesktopLanguageSelector language={language} onChange={setLanguage} />

        <Link
          className="btn btn-primary btn-small header-partner"
          href={contactHref}
          aria-current={current === "contact" ? "page" : undefined}
        >
          Contact
        </Link>

        <button
          ref={menuButtonRef}
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-controls="mobile-drawer"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((value) => !value)}
        >
          <span className="menu-lines" aria-hidden="true" />
        </button>
      </div>

      <nav className="mobile-drawer" id="mobile-drawer" aria-label="Mobile navigation" aria-hidden={!menuOpen}>
        <div className="mobile-drawer-inner">
          {navigation.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              aria-current={current === item.key ? "page" : undefined}
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <MobileLanguageSelector language={language} onChange={setLanguage} tabbable={menuOpen} />
          <Link
            className="btn btn-primary"
            href={contactHref}
            aria-current={current === "contact" ? "page" : undefined}
            tabIndex={menuOpen ? 0 : -1}
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </Link>
        </div>
      </nav>
    </header>
  );
}
