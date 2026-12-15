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
    if (desktopSelector) {
      const toggle = desktopSelector.querySelector<HTMLButtonElement>(".lang-selector-toggle");
      const options = desktopSelector.querySelectorAll<HTMLButtonElement>(".lang-option");
      if (toggle) {
        const setOpen = (open: boolean) => {
          desktopSelector.classList.toggle("is-open", open);
          toggle.setAttribute("aria-expanded", String(open));
        };
        const onToggle = (event: Event) => {
          event.stopPropagation();
          setOpen(!desktopSelector.classList.contains("is-open"));
        };
        const onDocumentClick = (event: Event) => {
          if (event.target instanceof Node && !desktopSelector.contains(event.target)) {
            setOpen(false);
          }
        };
        const onEscape = (event: Event) => {
          if ((event as KeyboardEvent).key === "Escape") {
            setOpen(false);
            toggle.focus();
          }
        };
        listen(toggle, "click", onToggle);
        options.forEach((option) => {
          listen(option, "click", (event) => {
            event.stopPropagation();
            setOpen(false);
          });
        });
        listen(document, "click", onDocumentClick);
        listen(document, "keydown", onEscape);
      }
    }

    const mobileLanguage = document.querySelector<HTMLElement>("[data-mobile-lang]");
    if (mobileLanguage) {
      const toggle = mobileLanguage.querySelector<HTMLButtonElement>(".mobile-lang-toggle");
      if (toggle) {
        const setOpen = (open: boolean) => {
          mobileLanguage.classList.toggle("is-open", open);
          toggle.setAttribute("aria-expanded", String(open));
        };
        listen(toggle, "click", (event) => {
          event.stopPropagation();
          setOpen(!mobileLanguage.classList.contains("is-open"));
        });
        mobileLanguage.querySelectorAll<HTMLButtonElement>(".mobile-lang-option").forEach((option) => {
          listen(option, "click", (event) => event.stopPropagation());
        });
        listen(document, "click", (event) => {
          if (event.target instanceof Node && !mobileLanguage.contains(event.target)) {
            setOpen(false);
          }
        });
      }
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
