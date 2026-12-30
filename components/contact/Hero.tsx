"use client";

import type { MouseEvent } from "react";
import { ArrowRightIcon } from "./Icons";
import { LocalizedTree } from "../i18n/LocalizedTree";

export function Hero() {
  const scrollToForm = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const target = document.getElementById("contact-form");
    if (!target) return;
    const header = document.querySelector<HTMLElement>(".site-header");
    const offset = (header?.offsetHeight ?? 76) + 12;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.history.replaceState(null, "", "#contact-form");
    window.scrollTo({ top, behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <LocalizedTree>
      <section className="ct-hero" aria-labelledby="ct-hero-title">
        <div className="ct-hero-inner">
          <p className="ct-eyebrow">Get in Touch</p>
          <h1 className="ct-hero-title" id="ct-hero-title">Let&rsquo;s Start a Conversation.</h1>
          <p className="ct-hero-desc">
            Whether you&rsquo;re exploring THANOSQUITO technology, evaluating our products, or discussing distribution in your market, our team is ready to connect.
          </p>
          <a className="ct-hero-cta" href="#contact-form" onClick={scrollToForm}>
            Send an Inquiry
            <ArrowRightIcon />
          </a>
        </div>
      </section>
    </LocalizedTree>
  );
}
