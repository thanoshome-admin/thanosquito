"use client";

import { useEffect } from "react";
import { PRODUCT_FAQ_TRANSLATIONS } from "./faq-translations";
import { PRODUCT_HERO_CTA_TRANSLATIONS } from "./hero-cta-translations";
import { X9_SPEC_TRANSLATIONS } from "../../lib/x9-spec-translations";

export function PageInteractions() {
  useEffect(() => {
    const cleanups: Array<() => void> = [];
    const timers = new Set<number>();

    const on = (
      target: EventTarget | null,
      type: string,
      handler: EventListener,
      options?: AddEventListenerOptions,
    ) => {
      if (!target) return;
      target.addEventListener(type, handler, options);
      cleanups.push(() => target.removeEventListener(type, handler, options));
    };

    const later = (callback: () => void, delay: number) => {
      const timer = window.setTimeout(() => {
        timers.delete(timer);
        callback();
      }, delay);
      timers.add(timer);
      return timer;
    };

    const desktopSelector = document.querySelector<HTMLElement>(
      "[data-lang-selector]",
    );
    const desktopToggle = desktopSelector?.querySelector<HTMLButtonElement>(
      ".lang-selector-toggle",
    );
    const desktopOptions = Array.from(
      desktopSelector?.querySelectorAll<HTMLButtonElement>(".lang-option") ?? [],
    );
    const mobileLanguage = document.querySelector<HTMLElement>(
      "[data-mobile-lang]",
    );
    const mobileLanguageToggle =
      mobileLanguage?.querySelector<HTMLButtonElement>(".mobile-lang-toggle");
    const mobileLanguageOptions = Array.from(
      mobileLanguage?.querySelectorAll<HTMLButtonElement>(
        ".mobile-lang-option",
      ) ?? [],
    );
    const mobileLanguageCurrent =
      mobileLanguage?.querySelector<HTMLElement>(".mobile-lang-current");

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

      const localizedFaq =
        PRODUCT_FAQ_TRANSLATIONS[code] ?? PRODUCT_FAQ_TRANSLATIONS.en;
      document
        .querySelectorAll<HTMLElement>(".pm-faq-item")
        .forEach((item, index) => {
          const entry = localizedFaq[index];
          if (!entry) return;
          const qText = item.querySelector<HTMLElement>(".pm-faq-q > span:first-child");
          const aText = item.querySelector<HTMLElement>(".pm-faq-a > p");
          if (qText) qText.textContent = entry.question;
          if (aText) aText.textContent = entry.answer;
          if (item.classList.contains("is-open")) {
            const answer = item.querySelector<HTMLElement>(".pm-faq-a");
            if (answer) answer.style.maxHeight = `${answer.scrollHeight}px`;
          }
        });

      const localizedSpec = X9_SPEC_TRANSLATIONS[code] ?? X9_SPEC_TRANSLATIONS.en;
      const specEnergyLabel = document.querySelector<HTMLElement>("[data-spec-energy-label]");
      const specEnergyVal = document.querySelector<HTMLElement>("[data-spec-energy-val]");
      const specCoverageLabel = document.querySelector<HTMLElement>("[data-spec-coverage-label]");
      const specCoverageVal = document.querySelector<HTMLElement>("[data-spec-coverage-val]");
      const specCoverageFootnote = document.querySelector<HTMLElement>("[data-spec-coverage-footnote]");
      if (specEnergyLabel) specEnergyLabel.textContent = localizedSpec.dailyEnergyLabel;
      if (specEnergyVal) specEnergyVal.textContent = localizedSpec.dailyEnergyValue;
      if (specCoverageLabel) specCoverageLabel.textContent = localizedSpec.coverageLabel;
      if (specCoverageVal) specCoverageVal.textContent = localizedSpec.coverageValue;
      if (specCoverageFootnote) specCoverageFootnote.textContent = localizedSpec.coverageFootnote;

      const heroCta = document.querySelector<HTMLElement>("[data-pxh-cta]");
      if (heroCta) {
        heroCta.textContent =
          PRODUCT_HERO_CTA_TRANSLATIONS[code] ?? PRODUCT_HERO_CTA_TRANSLATIONS.en;
      }
    };

    const heroCtaLink = document.querySelector<HTMLAnchorElement>("[data-pxh-cta]");
    on(heroCtaLink, "click", (event) => {
      const target = document.getElementById("order-x9");
      if (!target) return;
      event.preventDefault();
      const headerHeight =
        document.querySelector(".site-header")?.getBoundingClientRect().height ?? 77;
      const top = Math.max(
        0,
        target.getBoundingClientRect().top + window.scrollY - headerHeight,
      );
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({
        top,
        behavior: reducedMotion ? "auto" : "smooth",
      });
      window.history.replaceState(null, "", "#order-x9");
    });

    on(desktopToggle ?? null, "click", (event) => {
      event.stopPropagation();
      setDesktopLanguageOpen(!desktopSelector?.classList.contains("is-open"));
    });
    desktopOptions.forEach((option) => {
      on(option, "click", (event) => {
        event.stopPropagation();
        if (option.dataset.lang) selectLanguage(option.dataset.lang);
        setDesktopLanguageOpen(false);
      });
    });
    on(mobileLanguageToggle ?? null, "click", (event) => {
      event.stopPropagation();
      setMobileLanguageOpen(!mobileLanguage?.classList.contains("is-open"));
    });
    mobileLanguageOptions.forEach((option) => {
      on(option, "click", (event) => {
        event.stopPropagation();
        const code = option.dataset.mobileLangOption;
        if (code) selectLanguage(code);
        setMobileLanguageOpen(false);
      });
    });

    const menuToggle = document.querySelector<HTMLButtonElement>(".menu-toggle");
    const drawer = document.getElementById("mobile-drawer");
    const setMenu = (open: boolean) => {
      document.body.classList.toggle("menu-open", open);
      menuToggle?.setAttribute("aria-expanded", String(open));
      menuToggle?.setAttribute(
        "aria-label",
        open ? "Close navigation menu" : "Open navigation menu",
      );
      if (!open) setMobileLanguageOpen(false);
    };

    on(menuToggle ?? null, "click", (event) => {
      event.stopPropagation();
      setMenu(!document.body.classList.contains("menu-open"));
    });
    drawer?.querySelectorAll("a").forEach((link) => {
      on(link, "click", () => setMenu(false));
    });

    on(document, "click", (event) => {
      const target = event.target as Node | null;
      if (target && desktopSelector && !desktopSelector.contains(target)) {
        setDesktopLanguageOpen(false);
      }
      if (target && mobileLanguage && !mobileLanguage.contains(target)) {
        setMobileLanguageOpen(false);
      }
      if (
        document.body.classList.contains("menu-open") &&
        target &&
        !(target as Element).closest?.(".site-header")
      ) {
        setMenu(false);
      }
    });

    const galleryImage = document.getElementById(
      "pm-gallery-img",
    ) as HTMLImageElement | null;
    const galleryMain = document.getElementById(
      "pm-gallery-main",
    ) as HTMLButtonElement | null;
    const galleryButtons = Array.from(
      document.querySelectorAll<HTMLButtonElement>(".pm-thumb"),
    );
    let galleryTimer: number | undefined;
    galleryButtons.forEach((button) => {
      button.setAttribute(
        "aria-pressed",
        String(button.classList.contains("is-active")),
      );
      on(button, "click", () => {
        galleryButtons.forEach((item) => {
          const active = item === button;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-pressed", String(active));
        });
        if (!galleryImage) return;
        galleryImage.style.opacity = "0";
        if (galleryTimer !== undefined) {
          window.clearTimeout(galleryTimer);
          timers.delete(galleryTimer);
        }
        galleryTimer = later(() => {
          if (button.dataset.src) galleryImage.src = button.dataset.src;
          if (button.dataset.view) {
            galleryImage.dataset.view = button.dataset.view;
          }
          galleryImage.alt = `THANOSQUITO X9 — ${button.dataset.name ?? "Front View"}`;
          galleryImage.style.opacity = "1";
        }, 250);
      });
    });

    let closeActiveLightbox: (() => void) | undefined;
    on(galleryMain, "click", () => {
      if (!galleryImage || closeActiveLightbox) return;
      const previousFocus = document.activeElement as HTMLElement | null;
      const previousOverflow = document.body.style.overflow;
      const lightbox = document.createElement("div");
      lightbox.className = "pm-lightbox";
      lightbox.setAttribute("role", "dialog");
      lightbox.setAttribute("aria-modal", "true");
      lightbox.setAttribute("aria-label", "Full-size product preview");

      const fullSizeImage = document.createElement("img");
      fullSizeImage.src = galleryImage.src;
      fullSizeImage.alt = galleryImage.alt;

      const closeButton = document.createElement("button");
      closeButton.type = "button";
      closeButton.className = "pm-lightbox-close";
      closeButton.setAttribute("aria-label", "Close preview");
      closeButton.textContent = "×";
      lightbox.append(fullSizeImage, closeButton);
      document.body.appendChild(lightbox);
      document.body.style.overflow = "hidden";
      closeButton.focus();

      let closed = false;
      const close = () => {
        if (closed) return;
        closed = true;
        lightbox.classList.remove("is-open");
        closeActiveLightbox = undefined;
        later(() => {
          lightbox.remove();
          document.body.style.overflow = previousOverflow;
          previousFocus?.focus();
        }, 240);
      };
      closeActiveLightbox = close;
      const onKeydown = (event: Event) => {
        if ((event as KeyboardEvent).key === "Escape") close();
      };
      on(document, "keydown", onKeydown);
      on(lightbox, "click", (event) => {
        if (event.target === lightbox || event.target === closeButton) close();
      });
      requestAnimationFrame(() => lightbox.classList.add("is-open"));
    });

    const faqItems = Array.from(
      document.querySelectorAll<HTMLElement>(".pm-faq-item"),
    );
    const setFaqOpen = (item: HTMLElement, open: boolean) => {
      const question = item.querySelector<HTMLButtonElement>(".pm-faq-q");
      const answer = item.querySelector<HTMLElement>(".pm-faq-a");
      if (!question || !answer) return;
      item.classList.toggle("is-open", open);
      question.setAttribute("aria-expanded", String(open));
      answer.style.maxHeight = open ? `${answer.scrollHeight}px` : "0px";
    };

    faqItems.forEach((item, index) => {
      const question = item.querySelector<HTMLButtonElement>(".pm-faq-q");
      const answer = item.querySelector<HTMLElement>(".pm-faq-a");
      if (!question || !answer) return;
      answer.id = `pm-faq-a-${index + 1}`;
      question.setAttribute("aria-controls", answer.id);
      on(question, "click", () => {
        const willOpen = !item.classList.contains("is-open");
        faqItems.forEach((other) => {
          if (other !== item) setFaqOpen(other, false);
        });
        setFaqOpen(item, willOpen);
      });
      setFaqOpen(item, index === 0);
    });

    on(window, "resize", () => {
      document
        .querySelectorAll<HTMLElement>(".pm-faq-item.is-open .pm-faq-a")
        .forEach((answer) => {
          answer.style.maxHeight = `${answer.scrollHeight}px`;
        });
    });

    on(document, "keydown", (event) => {
      if ((event as KeyboardEvent).key !== "Escape") return;
      setDesktopLanguageOpen(false);
      setMobileLanguageOpen(false);
      setMenu(false);
    });

    return () => {
      closeActiveLightbox?.();
      cleanups.reverse().forEach((cleanup) => cleanup());
      timers.forEach((timer) => window.clearTimeout(timer));
      timers.clear();
      document.body.classList.remove("menu-open");
    };
  }, []);

  return null;
}
