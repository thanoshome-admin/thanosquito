"use client";

import { useEffect } from "react";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import TechnologyHero from "./sections/TechnologyHero";
import Co2Supply from "./sections/Co2Supply";
import HostAttraction from "./sections/HostAttraction";
import Co2Process from "./sections/Co2Process";
import CaptureMechanism from "./sections/CaptureMechanism";
import PracticalOperation from "./sections/PracticalOperation";
import IntegratedSystem from "./sections/IntegratedSystem";
import FinalCta from "./sections/FinalCta";
import { X9_SPEC_TRANSLATIONS } from "../../lib/x9-spec-translations";

export default function TechnologyPage() {
  useEffect(() => {
    const cleanups: Array<() => void> = [];
    const listen = (
      target: Document | HTMLElement,
      type: string,
      handler: EventListener,
    ) => {
      target.addEventListener(type, handler);
      cleanups.push(() => target.removeEventListener(type, handler));
    };

    const desktopSelector = document.querySelector<HTMLElement>("[data-lang-selector]");
    const desktopToggle = desktopSelector?.querySelector<HTMLButtonElement>(".lang-selector-toggle");
    const desktopOptions = Array.from(desktopSelector?.querySelectorAll<HTMLButtonElement>(".lang-option") ?? []);
    const mobileLanguage = document.querySelector<HTMLElement>("[data-mobile-lang]");
    const mobileLanguageToggle = mobileLanguage?.querySelector<HTMLButtonElement>(".mobile-lang-toggle");
    const mobileLanguageOptions = Array.from(mobileLanguage?.querySelectorAll<HTMLButtonElement>(".mobile-lang-option") ?? []);
    const mobileLanguageCurrent = mobileLanguage?.querySelector<HTMLElement>(".mobile-lang-current");

    const setDesktopLanguageOpen = (open: boolean) => {
      desktopSelector?.classList.toggle("is-open", open);
      desktopToggle?.setAttribute("aria-expanded", String(open));
    };

    const setMobileLanguageOpen = (open: boolean) => {
      mobileLanguage?.classList.toggle("is-open", open);
      mobileLanguageToggle?.setAttribute("aria-expanded", String(open));
    };

    const selectLanguage = (code: string) => {
      const label = code.toUpperCase();
      desktopOptions.forEach((option) => {
        const current = option.dataset.lang === code;
        option.classList.toggle("is-current", current);
        if (current) option.setAttribute("aria-current", "true");
        else option.removeAttribute("aria-current");
      });
      mobileLanguageOptions.forEach((option) => {
        const current = option.dataset.mobileLangOption === code;
        option.classList.toggle("is-current", current);
        if (current) option.setAttribute("aria-current", "true");
        else option.removeAttribute("aria-current");
      });
      if (desktopToggle?.firstChild) {
        desktopToggle.firstChild.textContent = `${label} `;
      }
      if (mobileLanguageCurrent) mobileLanguageCurrent.textContent = label;

      const localizedSpec = X9_SPEC_TRANSLATIONS[code] ?? X9_SPEC_TRANSLATIONS.en;
      const energyLabel = document.querySelector<HTMLElement>("[data-tech-energy-label]");
      const energyVal = document.querySelector<HTMLElement>("[data-tech-energy-val]");
      if (energyLabel) energyLabel.textContent = localizedSpec.dailyEnergyLabel;
      if (energyVal) energyVal.textContent = localizedSpec.dailyEnergyValue;
    };

    if (desktopSelector && desktopToggle) {
      const onToggle = (event: Event) => {
        event.stopPropagation();
        setDesktopLanguageOpen(!desktopSelector.classList.contains("is-open"));
      };
      const onDocumentClick = (event: Event) => {
        if (event.target instanceof Node && !desktopSelector.contains(event.target)) {
          setDesktopLanguageOpen(false);
        }
      };
      const onEscape = (event: Event) => {
        if ((event as KeyboardEvent).key === "Escape") {
          setDesktopLanguageOpen(false);
          desktopToggle.focus();
        }
      };
      listen(desktopToggle, "click", onToggle);
      desktopOptions.forEach((option) => {
        listen(option, "click", (event) => {
          event.stopPropagation();
          if (option.dataset.lang) selectLanguage(option.dataset.lang);
          setDesktopLanguageOpen(false);
        });
      });
      listen(document, "click", onDocumentClick);
      listen(document, "keydown", onEscape);
    }

    if (mobileLanguage && mobileLanguageToggle) {
      listen(mobileLanguageToggle, "click", (event) => {
        event.stopPropagation();
        setMobileLanguageOpen(!mobileLanguage.classList.contains("is-open"));
      });
      mobileLanguageOptions.forEach((option) => {
        listen(option, "click", (event) => {
          event.stopPropagation();
          const code = option.dataset.mobileLangOption;
          if (code) selectLanguage(code);
          setMobileLanguageOpen(false);
        });
      });
      listen(document, "click", (event) => {
        if (event.target instanceof Node && !mobileLanguage.contains(event.target)) {
          setMobileLanguageOpen(false);
        }
      });
    }

    const menuButton = document.querySelector<HTMLButtonElement>(".menu-toggle");
    const drawer = document.querySelector<HTMLElement>(".mobile-drawer");
    const setMenu = (open: boolean) => {
      document.body.classList.toggle("menu-open", open);
      menuButton?.setAttribute("aria-expanded", String(open));
      menuButton?.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    };
    if (menuButton && drawer) {
      listen(menuButton, "click", (event) => {
        event.stopPropagation();
        setMenu(!document.body.classList.contains("menu-open"));
      });
      drawer.querySelectorAll<HTMLAnchorElement>("a").forEach((link) => {
        listen(link, "click", () => setMenu(false));
      });
      listen(document, "keydown", (event) => {
        if ((event as KeyboardEvent).key === "Escape" && document.body.classList.contains("menu-open")) {
          setMenu(false);
          menuButton.focus();
        }
      });
    }

    document.querySelectorAll<HTMLAnchorElement>('.site-header a[href^="#"], .x9-footer a[href^="#"]').forEach((anchor) => {
      listen(anchor, "click", (event) => {
        const href = anchor.getAttribute("href");
        if (!href || href === "#") return;
        const target = document.getElementById(href.slice(1));
        if (!target) return;
        event.preventDefault();
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const top = target.getBoundingClientRect().top + window.scrollY - 84;
        window.scrollTo({ top, behavior: reduceMotion ? "auto" : "smooth" });
        window.history.replaceState(null, "", href);
      });
    });

    cleanups.push(() => document.body.classList.remove("menu-open"));
    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader />
      <main id="main-content">
        <TechnologyHero />
        <Co2Supply />
        <HostAttraction />
        <Co2Process />
        <CaptureMechanism />
        <PracticalOperation />
        <IntegratedSystem />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}
