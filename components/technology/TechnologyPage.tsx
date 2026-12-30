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
import { useLanguage } from "../i18n/LanguageProvider";
import { localizeReactNode } from "../../lib/i18n/translate";

export default function TechnologyPage() {
  const { lang } = useLanguage();

  useEffect(() => {
    const cleanups: Array<() => void> = [];
    const listen = (
      target: Document | HTMLElement,
      type: string,
      handler: EventListener
    ) => {
      target.addEventListener(type, handler);
      cleanups.push(() => target.removeEventListener(type, handler));
    };

    const localizedSpec = X9_SPEC_TRANSLATIONS[lang] ?? X9_SPEC_TRANSLATIONS.en;
    const energyLabel = document.querySelector<HTMLElement>("[data-tech-energy-label]");
    const energyVal = document.querySelector<HTMLElement>("[data-tech-energy-val]");
    if (energyLabel) energyLabel.textContent = localizedSpec.dailyEnergyLabel;
    if (energyVal) energyVal.textContent = localizedSpec.dailyEnergyValue;

    document
      .querySelectorAll<HTMLAnchorElement>('.site-header a[href^="#"], .x9-footer a[href^="#"]')
      .forEach((anchor) => {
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

    return () => cleanups.forEach((cleanup) => cleanup());
  }, [lang]);

  return (
    <>
      <SiteHeader />
      <a className="skip-link" href="#main-content">
        {localizeReactNode("Skip to content", lang)}
      </a>
      <main id="main-content">
        {localizeReactNode(TechnologyHero(), lang)}
        {localizeReactNode(Co2Supply(), lang)}
        {localizeReactNode(HostAttraction(), lang)}
        {localizeReactNode(Co2Process(), lang)}
        {localizeReactNode(CaptureMechanism(), lang)}
        {localizeReactNode(PracticalOperation(), lang)}
        {localizeReactNode(IntegratedSystem(), lang)}
        {localizeReactNode(FinalCta(), lang)}
      </main>
      <SiteFooter />
    </>
  );
}
