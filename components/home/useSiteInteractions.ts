"use client";

import { useEffect } from "react";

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
    const closeLanguage = () => {
      selector?.classList.remove("is-open");
      languageToggle?.setAttribute("aria-expanded", "false");
    };

    listen(languageToggle, "click", (event) => {
      event.stopPropagation();
      const isOpen = selector?.classList.toggle("is-open") ?? false;
      languageToggle?.setAttribute("aria-expanded", String(isOpen));
    });

    selector?.querySelectorAll(".lang-option").forEach((option) => {
      listen(option, "click", (event) => {
        event.stopPropagation();
        closeLanguage();
      });
    });

    listen(document, "click", (event) => {
      if (event.target instanceof Node && selector && !selector.contains(event.target)) {
        closeLanguage();
      }
    });

    const mobileLanguage = document.querySelector<HTMLElement>("[data-mobile-lang]");
    const mobileLanguageToggle = mobileLanguage?.querySelector<HTMLButtonElement>(
      ".mobile-lang-toggle"
    );
    const setMobileLanguage = (open: boolean) => {
      mobileLanguage?.classList.toggle("is-open", open);
      mobileLanguageToggle?.setAttribute("aria-expanded", String(open));
    };

    listen(mobileLanguageToggle, "click", (event) => {
      event.stopPropagation();
      setMobileLanguage(!mobileLanguage?.classList.contains("is-open"));
    });

    mobileLanguage?.querySelectorAll(".mobile-lang-option").forEach((option) => {
      listen(option, "click", (event) => {
        event.stopPropagation();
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
      const features: Record<
        string,
        { title: string; description: string; shot: string; process?: string }
      > = {
        "1": {
          title: "Intuitive Control",
          description:
            "Explore the integrated display and four-button control interface, designed to make everyday operation clear and accessible.",
          shot: "1"
        },
        "2": {
          title: "Integrated CO₂ Supply System",
          description:
            "THANOSQUITO X9 integrates a three-stage CO₂ supply process into its system architecture, supporting mosquito attraction without relying on an external gas cylinder.",
          shot: "2",
          process: "Capture. Regenerate. Release."
        },
        "3": {
          title: "Illuminated Capture Chamber",
          description:
            "Explore the illuminated capture zone, where X9's mosquito-attraction and capture design come together.",
          shot: "3"
        }
      };

      const navItems = explorer.querySelectorAll<HTMLButtonElement>(".x9-v7-nav-item");
      const hotspots = explorer.querySelectorAll<HTMLButtonElement>(".x9-v7-hotspot");
      const shots = explorer.querySelectorAll<HTMLImageElement>(".x9-v7-detail-media img");
      const caption = explorer.querySelector<HTMLElement>(".x9-v7-detail-cap");
      const processElement = explorer.querySelector<HTMLElement>(".x9-v7-detail-process");
      const numberElement = explorer.querySelector<HTMLElement>(".x9-v7-detail-num");
      const titleElement = explorer.querySelector<HTMLElement>(".x9-v7-detail-title");
      const descriptionElement = explorer.querySelector<HTMLElement>(".x9-v7-detail-desc");

      const setFeature = (id: string | null) => {
        if (!id || !features[id]) return;
        const feature = features[id];

        [...navItems, ...hotspots].forEach((button) => {
          const active = button.dataset.feature === id;
          button.classList.toggle("is-active", active);
          button.setAttribute("aria-pressed", String(active));
        });

        shots.forEach((image) => {
          image.classList.toggle("is-active", image.dataset.shot === feature.shot);
        });

        const number = id === "1" ? "01" : id === "2" ? "02" : "03";
        if (numberElement) numberElement.textContent = `${number} — ${feature.title}`;
        if (titleElement) titleElement.textContent = feature.title;
        if (descriptionElement) {
          descriptionElement.hidden = !feature.description;
          descriptionElement.textContent = feature.description;
        }
        if (caption) caption.hidden = id !== "2";
        if (processElement) {
          processElement.hidden = !feature.process;
          processElement.textContent = feature.process ?? "";
        }
      };

      [...navItems, ...hotspots].forEach((button) => {
        listen(button, "click", () => setFeature(button.dataset.feature ?? null));
      });
    }

    return () => {
      cleanups.forEach((cleanup) => cleanup());
      observers.forEach((observer) => observer.disconnect());
      body.classList.remove("menu-open");
    };
  }, []);
}
