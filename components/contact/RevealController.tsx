"use client";

import { useEffect } from "react";

export function RevealController() {
  useEffect(() => {
    const root = document.documentElement;
    const targets = Array.from(document.querySelectorAll<HTMLElement>(".ct-reveal"));
    root.classList.add("js");

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      targets.forEach((element) => element.classList.add("is-in"));
      return () => root.classList.remove("js");
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // Also reveal content already passed during anchor jumps or fast scrolling.
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight * 0.94) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );

    const revealPassedTargets = () => {
      targets.forEach((element) => {
        if (element.classList.contains("is-in")) return;
        if (element.getBoundingClientRect().top < window.innerHeight * 0.94) {
          element.classList.add("is-in");
          observer.unobserve(element);
        }
      });
    };

    targets.forEach((element) => observer.observe(element));
    window.addEventListener("scroll", revealPassedTargets, { passive: true });
    window.addEventListener("resize", revealPassedTargets);
    revealPassedTargets();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", revealPassedTargets);
      window.removeEventListener("resize", revealPassedTargets);
      root.classList.remove("js");
    };
  }, []);

  return null;
}
