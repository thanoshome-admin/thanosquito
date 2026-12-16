"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useCart } from "./CartProvider";

const ENABLED_PATHS = new Set([
  "/",
  "/technology",
  "/products",
  "/about",
  "/distributors",
  "/contact",
]);

function normalizePath(pathname: string | null): string {
  if (!pathname || pathname === "/") return "/";
  return pathname.replace(/\/+$/, "") || "/";
}

export function BackToTopButton() {
  const pathname = usePathname();
  const { isCartOpen } = useCart();
  const [pastFirstScreen, setPastFirstScreen] = useState(false);

  const isEnabled = ENABLED_PATHS.has(normalizePath(pathname));

  useEffect(() => {
    if (!isEnabled) {
      setPastFirstScreen(false);
      return;
    }

    const updateVisibility = () => {
      setPastFirstScreen(window.scrollY > window.innerHeight);
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, [isEnabled, pathname]);

  if (!isEnabled) return null;

  const visible = pastFirstScreen && !isCartOpen;

  function handleScrollTop() {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  }

  return (
    <button
      type="button"
      className={visible ? "tq-back-to-top is-visible" : "tq-back-to-top"}
      aria-label="Back to top"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      onClick={handleScrollTop}
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 19V5" />
        <path d="m6 11 6-6 6 6" />
      </svg>
    </button>
  );
}
