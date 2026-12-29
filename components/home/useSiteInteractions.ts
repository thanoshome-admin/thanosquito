"use client";

import { useEffect } from "react";
import { HOME_HERO_TRANSLATIONS } from "./hero-translations";
import { HOME_PRODUCT_INTRO_TRANSLATIONS } from "./product-intro-translations";
import { HOME_BIOMIMETIC_TRANSLATIONS } from "./biomimetic-translations";
import { HOME_EXPLORER_TRANSLATIONS } from "./explorer-translations";
import { HOME_APPLICATIONS_TRANSLATIONS, type AppMode } from "./applications-translations";
import { HOME_EARLY_EXPERIENCES_TRANSLATIONS } from "./early-experiences-translations";
import { HOME_SHOP_CTA_TRANSLATIONS } from "./shop-cta-translations";
import { HOME_PARTNERSHIPS_TRANSLATIONS } from "./partnerships-translations";

type Cleanup = () => void;

export default function useSiteInteractions() {
  useEffect(() => {
    const cleanups: Cleanup[] = [];
    const observers: IntersectionObserver[] = [];

    const listen = (
      target: EventTarget | null | undefined,
      type: string,
      handler: EventListener,
      options?: AddEventListenerOptions
    ) => {
      if (!target) return;
      target.addEventListener(type, handler, options);
      cleanups.push(() => target.removeEventListener(type, handler, options));
    };

    const body = document.body;
    const menuButton = document.querySelector<HTMLButtonElement>(".menu-toggle");
    const drawer = document.getElementById("mobile-drawer");

    const setMenu = (open: boolean) => {
      body.classList.toggle("menu-open", open);
      menuButton?.setAttribute("aria-expanded", String(open));
      menuButton?.setAttribute(
        "aria-label",
        open ? "Close navigation menu" : "Open navigation menu"
      );
    };

    listen(menuButton, "click", () => {
      setMenu(!body.classList.contains("menu-open"));
    });

    drawer?.querySelectorAll("a").forEach((link) => {
      listen(link, "click", () => setMenu(false));
    });

    listen(document, "click", (event) => {
      const target = event.target;
      if (
        target instanceof Element &&
        !target.closest(".site-header") &&
        body.classList.contains("menu-open")
      ) {
        setMenu(false);
      }
    });

    const revealElements = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (revealElements.length > 0) {
      if (!("IntersectionObserver" in window) || reduceMotion) {
        revealElements.forEach((element) => element.classList.add("is-visible"));
      } else {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.18 }
        );
        revealElements.forEach((element) => observer.observe(element));
        observers.push(observer);
      }
    }

    const aboutRoot = document.getElementById("thanosquito-module-09");
    const aboutReveals = aboutRoot?.querySelectorAll<HTMLElement>(".tx9-m09-reveal");
    if (aboutRoot && aboutReveals?.length && "IntersectionObserver" in window && !reduceMotion) {
      aboutRoot.classList.add("tx9-m09-anim");
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("tx9-m09-in");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15 }
      );
      aboutReveals.forEach((element) => observer.observe(element));
      observers.push(observer);
    }

    const selector = document.querySelector<HTMLElement>("[data-lang-selector]");
    const languageToggle = selector?.querySelector<HTMLButtonElement>(".lang-selector-toggle");
    const desktopOptions = Array.from(
      selector?.querySelectorAll<HTMLButtonElement>(".lang-option") ?? []
    );
    const mobileLanguage = document.querySelector<HTMLElement>("[data-mobile-lang]");
    const mobileLanguageToggle = mobileLanguage?.querySelector<HTMLButtonElement>(
      ".mobile-lang-toggle"
    );
    const mobileOptions = Array.from(
      mobileLanguage?.querySelectorAll<HTMLButtonElement>(".mobile-lang-option") ?? []
    );
    const mobileLanguageCurrent =
      mobileLanguage?.querySelector<HTMLElement>(".mobile-lang-current");

    let currentLang = "en";
    let currentFeatureId: "1" | "2" | "3" = "1";
    let syncExplorerFeature: (id: "1" | "2" | "3") => void = () => {};
    let currentAppMode: AppMode = "residential";
    let currentAppSceneIndex = 0;
    let renderApplications: () => void = () => {};

    const closeLanguage = () => {
      selector?.classList.remove("is-open");
      languageToggle?.setAttribute("aria-expanded", "false");
    };

    const setMobileLanguage = (open: boolean) => {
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
      mobileOptions.forEach((option) => {
        const current = option.dataset.mobileLangOption === code;
        option.classList.toggle("is-current", current);
        if (current) option.setAttribute("aria-current", "true");
        else option.removeAttribute("aria-current");
      });
      if (languageToggle?.firstChild) {
        languageToggle.firstChild.textContent = `${label} `;
      }
      if (mobileLanguageCurrent) mobileLanguageCurrent.textContent = label;

      const heroCopy = HOME_HERO_TRANSLATIONS[code] ?? HOME_HERO_TRANSLATIONS.en;
      const heroSubtitle = document.querySelector<HTMLElement>(".hero .hero-subtitle");
      const heroDescription = document.querySelector<HTMLElement>(".hero .hero-description");
      const heroPrimary = document.querySelector<HTMLElement>(".hero .hero-ctas .btn-primary");
      const heroSecondary = document.querySelector<HTMLElement>(".hero .hero-ctas .tq-wc-hero-order");
      if (heroSubtitle) heroSubtitle.textContent = heroCopy.subtitle;
      if (heroDescription) heroDescription.textContent = heroCopy.description;
      if (heroPrimary) heroPrimary.textContent = heroCopy.primaryCta;
      if (heroSecondary) heroSecondary.textContent = heroCopy.secondaryCta;

      const introCopy =
        HOME_PRODUCT_INTRO_TRANSLATIONS[code] ?? HOME_PRODUCT_INTRO_TRANSLATIONS.en;
      const introEyebrow = document.querySelector<HTMLElement>(".product-intro .eyebrow");
      const introTitle = document.querySelector<HTMLElement>(".product-intro-title");
      const introKicker = document.querySelector<HTMLElement>(".product-intro-kicker");
      const introDescriptions = document.querySelectorAll<HTMLElement>(
        ".product-intro-description"
      );
      if (introEyebrow) introEyebrow.textContent = introCopy.eyebrow;
      if (introTitle) introTitle.textContent = introCopy.title;
      if (introKicker) introKicker.textContent = introCopy.kicker;
      if (introDescriptions[0]) introDescriptions[0].textContent = introCopy.desc1;
      if (introDescriptions[1]) introDescriptions[1].textContent = introCopy.desc2;

      const bioCopy =
        HOME_BIOMIMETIC_TRANSLATIONS[code] ?? HOME_BIOMIMETIC_TRANSLATIONS.en;
      const bioAttractionEyebrow = document.querySelector<HTMLElement>(
        "[data-bio-attraction-eyebrow]"
      );
      const bioTitleLine1 = document.querySelector<HTMLElement>("[data-bio-title-line1]");
      const bioTitleLine2 = document.querySelector<HTMLElement>("[data-bio-title-line2]");
      const bioAttractionDesc = document.querySelector<HTMLElement>(
        "[data-bio-attraction-desc]"
      );
      if (bioAttractionEyebrow) bioAttractionEyebrow.textContent = bioCopy.attractionEyebrow;
      if (bioTitleLine1) bioTitleLine1.textContent = bioCopy.attractionTitleLine1;
      if (bioTitleLine2) bioTitleLine2.textContent = bioCopy.attractionTitleLine2;
      if (bioAttractionDesc) bioAttractionDesc.textContent = bioCopy.attractionDesc;
      bioCopy.cues.forEach((cueLabel, index) => {
        const cueEl = document.querySelector<HTMLElement>(`[data-bio-cue="${index}"]`);
        if (cueEl) cueEl.textContent = cueLabel;
      });
      const bioStep1Eyebrow = document.querySelector<HTMLElement>(
        "[data-bio-step1-eyebrow]"
      );
      const bioStep1Title = document.querySelector<HTMLElement>("[data-bio-step1-title]");
      const bioStep1Desc = document.querySelector<HTMLElement>("[data-bio-step1-desc]");
      const bioStep2Eyebrow = document.querySelector<HTMLElement>(
        "[data-bio-step2-eyebrow]"
      );
      const bioStep2Title = document.querySelector<HTMLElement>("[data-bio-step2-title]");
      const bioStep2Desc = document.querySelector<HTMLElement>("[data-bio-step2-desc]");
      const bioCaptureEmphasis = document.querySelector<HTMLElement>(
        "[data-bio-capture-emphasis]"
      );
      if (bioStep1Eyebrow) bioStep1Eyebrow.textContent = bioCopy.step1Eyebrow;
      if (bioStep1Title) bioStep1Title.textContent = bioCopy.step1Title;
      if (bioStep1Desc) bioStep1Desc.textContent = bioCopy.step1Desc;
      if (bioStep2Eyebrow) bioStep2Eyebrow.textContent = bioCopy.step2Eyebrow;
      if (bioStep2Title) bioStep2Title.textContent = bioCopy.step2Title;
      if (bioStep2Desc) bioStep2Desc.textContent = bioCopy.step2Desc;
      if (bioCaptureEmphasis) bioCaptureEmphasis.textContent = bioCopy.captureEmphasis;

      currentLang = code;
      const explorerCopy =
        HOME_EXPLORER_TRANSLATIONS[code] ?? HOME_EXPLORER_TRANSLATIONS.en;
      const explorerRoot = document.querySelector<HTMLElement>(".x9-v7");
      if (explorerRoot) {
        const expEyebrow = explorerRoot.querySelector<HTMLElement>(".x9-v7-eyebrow");
        const expTitle = explorerRoot.querySelector<HTMLElement>("#x9-v7-title");
        const expSub = explorerRoot.querySelector<HTMLElement>(".x9-v7-sub");
        if (expEyebrow) expEyebrow.textContent = explorerCopy.eyebrow;
        if (expTitle) expTitle.textContent = explorerCopy.title;
        if (expSub) expSub.textContent = explorerCopy.sub;
        (["1", "2", "3"] as const).forEach((fid) => {
          const btn = explorerRoot.querySelector<HTMLElement>(
            `.x9-v7-nav-item[data-feature="${fid}"]`
          );
          if (!btn) return;
          const nameEl = btn.querySelector<HTMLElement>(".x9-v7-nav-name");
          const descEl = btn.querySelector<HTMLElement>(".x9-v7-nav-desc");
          if (nameEl) nameEl.textContent = explorerCopy.features[fid].navName;
          if (descEl) descEl.textContent = explorerCopy.features[fid].navDesc;
        });
        syncExplorerFeature(currentFeatureId);
      }

      const expCopy =
        HOME_EARLY_EXPERIENCES_TRANSLATIONS[code] ?? HOME_EARLY_EXPERIENCES_TRANSLATIONS.en;
      const expEyebrow = document.querySelector<HTMLElement>("[data-exp-eyebrow]");
      const expTitle = document.querySelector<HTMLElement>("[data-exp-title]");
      const expDesc = document.querySelector<HTMLElement>("[data-exp-desc]");
      if (expEyebrow) expEyebrow.textContent = expCopy.eyebrow;
      if (expTitle) expTitle.textContent = expCopy.title;
      if (expDesc) expDesc.textContent = expCopy.description;
      expCopy.items.forEach((item, index) => {
        const titleEl = document.querySelector<HTMLElement>(`[data-exp-card-title="${index}"]`);
        const bodyEl = document.querySelector<HTMLElement>(`[data-exp-card-body="${index}"]`);
        if (titleEl) titleEl.textContent = item.title;
        if (bodyEl) bodyEl.textContent = item.body;
      });

      const shopCopy =
        HOME_SHOP_CTA_TRANSLATIONS[code] ?? HOME_SHOP_CTA_TRANSLATIONS.en;
      const shopEyebrow = document.querySelector<HTMLElement>("[data-shop-eyebrow]");
      const shopTitle = document.querySelector<HTMLElement>("[data-shop-title]");
      const shopDesc = document.querySelector<HTMLElement>("[data-shop-desc]");
      const shopCta = document.querySelector<HTMLElement>("[data-shop-cta]");
      if (shopEyebrow) shopEyebrow.textContent = shopCopy.eyebrow;
      if (shopTitle) shopTitle.textContent = shopCopy.title;
      if (shopDesc) shopDesc.textContent = shopCopy.description;
      shopCopy.highlights.forEach((label, index) => {
        const el = document.querySelector<HTMLElement>(`[data-shop-highlight="${index}"]`);
        if (el) el.textContent = label;
      });
      if (shopCta) shopCta.textContent = shopCopy.cta;

      const m10Copy =
        HOME_PARTNERSHIPS_TRANSLATIONS[code] ?? HOME_PARTNERSHIPS_TRANSLATIONS.en;
      const m10Eyebrow = document.querySelector<HTMLElement>("[data-m10-eyebrow]");
      const m10Title = document.querySelector<HTMLElement>("[data-m10-title]");
      const m10Desc = document.querySelector<HTMLElement>("[data-m10-desc]");
      const m10Cta = document.querySelector<HTMLElement>("[data-m10-cta]");
      if (m10Eyebrow) m10Eyebrow.textContent = m10Copy.eyebrow;
      if (m10Title) m10Title.textContent = m10Copy.title;
      if (m10Desc) m10Desc.textContent = m10Copy.description;
      if (m10Cta) m10Cta.textContent = m10Copy.cta;

      renderApplications();
    };

    listen(languageToggle, "click", (event) => {
      event.stopPropagation();
      const isOpen = selector?.classList.toggle("is-open") ?? false;
      languageToggle?.setAttribute("aria-expanded", String(isOpen));
    });

    desktopOptions.forEach((option) => {
      listen(option, "click", (event) => {
        event.stopPropagation();
        if (option.dataset.lang) selectLanguage(option.dataset.lang);
        closeLanguage();
      });
    });

    listen(document, "click", (event) => {
      if (event.target instanceof Node && selector && !selector.contains(event.target)) {
        closeLanguage();
      }
    });

    listen(mobileLanguageToggle, "click", (event) => {
      event.stopPropagation();
      setMobileLanguage(!mobileLanguage?.classList.contains("is-open"));
    });

    mobileOptions.forEach((option) => {
      listen(option, "click", (event) => {
        event.stopPropagation();
        if (option.dataset.mobileLangOption) selectLanguage(option.dataset.mobileLangOption);
        setMobileLanguage(false);
      });
    });

    listen(document, "click", (event) => {
      if (
        event.target instanceof Node &&
        mobileLanguage &&
        !mobileLanguage.contains(event.target)
      ) {
        setMobileLanguage(false);
      }
    });

    listen(document, "keydown", (event) => {
      if ((event as KeyboardEvent).key === "Escape") {
        setMenu(false);
        closeLanguage();
        setMobileLanguage(false);
      }
    });

    const explorer = document.querySelector<HTMLElement>(".x9-v7");
    if (explorer) {
      const navItems = explorer.querySelectorAll<HTMLButtonElement>(".x9-v7-nav-item");
      const hotspots = explorer.querySelectorAll<HTMLButtonElement>(".x9-v7-hotspot");
      const shots = explorer.querySelectorAll<HTMLImageElement>(".x9-v7-detail-media img");
      const caption = explorer.querySelector<HTMLElement>(".x9-v7-detail-cap");
      const processElement = explorer.querySelector<HTMLElement>(".x9-v7-detail-process");
      const numberElement = explorer.querySelector<HTMLElement>(".x9-v7-detail-num");
      const titleElement = explorer.querySelector<HTMLElement>(".x9-v7-detail-title");
      const descriptionElement = explorer.querySelector<HTMLElement>(".x9-v7-detail-desc");

      const setFeature = (id: string | null) => {
        if (id !== "1" && id !== "2" && id !== "3") return;
        currentFeatureId = id;
        const explorerCopy =
          HOME_EXPLORER_TRANSLATIONS[currentLang] ?? HOME_EXPLORER_TRANSLATIONS.en;
        const feature = explorerCopy.features[id];

        [...navItems, ...hotspots].forEach((button) => {
          const active = button.dataset.feature === id;
          button.classList.toggle("is-active", active);
          button.setAttribute("aria-pressed", String(active));
        });

        shots.forEach((image) => {
          image.classList.toggle("is-active", image.dataset.shot === feature.shot);
        });

        const number = id === "1" ? "01" : id === "2" ? "02" : "03";
        if (numberElement) numberElement.textContent = `${number} — ${feature.navName}`;
        if (titleElement) titleElement.textContent = feature.detailTitle;
        if (descriptionElement) {
          descriptionElement.hidden = !feature.detailDesc;
          descriptionElement.textContent = feature.detailDesc;
        }
        if (caption) {
          caption.hidden = !feature.caption;
          if (feature.caption) caption.textContent = feature.caption;
        }
        if (processElement) {
          processElement.hidden = !feature.energy;
          processElement.textContent = feature.energy ?? "";
        }
      };

      syncExplorerFeature = setFeature;

      [...navItems, ...hotspots].forEach((button) => {
        listen(button, "click", () => setFeature(button.dataset.feature ?? null));
      });
    }

    const appsRoot = document.querySelector<HTMLElement>(".x9-applications");
    if (appsRoot) {
      const appEyebrow = appsRoot.querySelector<HTMLElement>(".x9-app-eyebrow");
      const appTitle = appsRoot.querySelector<HTMLElement>("#x9-app-title");
      const appShowcase = appsRoot.querySelector<HTMLElement>(".x9-app-showcase");
      const appHeading = appsRoot.querySelector<HTMLElement>("[data-app-heading]");
      const appCopy = appsRoot.querySelector<HTMLElement>("[data-app-copy]");
      const appModeButtons = Array.from(
        appsRoot.querySelectorAll<HTMLButtonElement>("[data-app-mode]")
      );
      const appSceneButtons = Array.from(
        appsRoot.querySelectorAll<HTMLButtonElement>("[data-app-scene]")
      );
      const appShots = Array.from(
        appsRoot.querySelectorAll<HTMLImageElement>(".x9-app-visual img[data-app-shot]")
      );
      const appCoverage = appsRoot.querySelector<HTMLElement>("[data-app-coverage]");
      const appCoverageVal = appsRoot.querySelector<HTMLElement>("[data-app-coverage-val]");
      const appCoverageLabel = appsRoot.querySelector<HTMLElement>("[data-app-coverage-label]");
      const appCta = appsRoot.querySelector<HTMLAnchorElement>("[data-app-cta]");

      renderApplications = () => {
        const copy =
          HOME_APPLICATIONS_TRANSLATIONS[currentLang] ?? HOME_APPLICATIONS_TRANSLATIONS.en;
        const modeData = copy.modes[currentAppMode];
        const scene = modeData.scenes[currentAppSceneIndex] ?? modeData.scenes[0];

        if (appEyebrow) appEyebrow.textContent = copy.eyebrow;
        if (appTitle) appTitle.textContent = copy.title;
        if (appShowcase) appShowcase.dataset.activeMode = currentAppMode;

        appModeButtons.forEach((btn) => {
          const mode = btn.dataset.appMode as AppMode;
          const active = mode === currentAppMode;
          btn.classList.toggle("is-active", active);
          btn.setAttribute("aria-selected", String(active));
          if (copy.modes[mode]) btn.textContent = copy.modes[mode].tabLabel;
        });

        if (appHeading) appHeading.textContent = modeData.heading;
        if (appCopy) {
          const nodes = modeData.paragraphs.map((text) => {
            const p = document.createElement("p");
            p.textContent = text;
            return p;
          });
          appCopy.replaceChildren(...nodes);
        }

        appSceneButtons.forEach((btn, idx) => {
          const item = modeData.scenes[idx];
          const active = idx === currentAppSceneIndex;
          btn.classList.toggle("is-active", active);
          btn.setAttribute("aria-selected", String(active));
          const numEl = btn.querySelector<HTMLElement>(".x9-app-scene-num");
          const labelEl = btn.querySelector<HTMLElement>(".x9-app-scene-label");
          if (item && numEl) numEl.textContent = item.num;
          if (item && labelEl) labelEl.textContent = item.label;
        });

        appShots.forEach((img) => {
          const active = img.dataset.appShot === scene.image;
          img.classList.toggle("is-active", active);
          if (active) img.alt = scene.alt;
        });

        if (appCoverage) appCoverage.hidden = false;
        if (appCoverageVal) appCoverageVal.textContent = modeData.footTitle;
        if (appCoverageLabel) appCoverageLabel.textContent = modeData.footSub;

        if (appCta) {
          appCta.textContent = modeData.ctaLabel;
          appCta.href = modeData.ctaHref;
        }
      };

      appModeButtons.forEach((btn) => {
        listen(btn, "click", () => {
          const mode = btn.dataset.appMode;
          if (mode !== "residential" && mode !== "commercial") return;
          if (mode === currentAppMode) return;
          currentAppMode = mode;
          currentAppSceneIndex = 0;
          renderApplications();
        });
      });

      appSceneButtons.forEach((btn) => {
        listen(btn, "click", () => {
          const idx = Number(btn.dataset.appScene);
          if (!Number.isInteger(idx) || idx < 0 || idx > 3) return;
          if (idx === currentAppSceneIndex) return;
          currentAppSceneIndex = idx;
          renderApplications();
        });
      });
    }

    return () => {
      cleanups.forEach((cleanup) => cleanup());
      observers.forEach((observer) => observer.disconnect());
      body.classList.remove("menu-open");
    };
  }, []);
}
