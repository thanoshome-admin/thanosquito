"use client";

import { useEffect, useRef, useState } from "react";
import { LANGUAGES, type LangCode } from "../../lib/i18n/config";
import { t } from "../../lib/i18n/translate";
import { useLanguage } from "./LanguageProvider";

function GlobeIcon() {
  return (
    <svg
      aria-hidden="true"
      className="tq-lang-globe"
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="9.5" />
      <path d="M2.5 12h19" />
      <path d="M12 2.5a14.5 14.5 0 0 1 0 19" />
      <path d="M12 2.5a14.5 14.5 0 0 0 0 19" />
    </svg>
  );
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className={`tq-lang-chevron${open ? " is-open" : ""}`}
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      className="tq-lang-check"
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

export function DesktopLanguageSelector() {
  const { lang, switchLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const handleSelect = (code: LangCode) => {
    setOpen(false);
    switchLanguage(code);
  };

  return (
    <div
      className={`tq-lang${open ? " is-open" : ""}`}
      data-tq-lang-selector=""
      ref={rootRef}
    >
      <button
        ref={triggerRef}
        type="button"
        className="tq-lang-trigger"
        aria-label={t("Select language", lang)}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
      >
        <GlobeIcon />
        <span className="tq-lang-code-current">{lang.toUpperCase()}</span>
        <ChevronIcon open={open} />
      </button>

      <div
        className="tq-lang-panel"
        role="listbox"
        aria-label={t("Select language", lang)}
        aria-hidden={!open}
      >
        {LANGUAGES.map((item) => {
          const active = item.code === lang;
          return (
            <button
              key={item.code}
              type="button"
              role="option"
              aria-selected={active}
              tabIndex={open ? 0 : -1}
              data-lang={item.code}
              className={`tq-lang-option${active ? " is-active" : ""}`}
              onClick={() => handleSelect(item.code)}
            >
              <span className="tq-lang-opt-text">
                <span className="tq-lang-opt-code">{item.label}</span>
                <span className="tq-lang-opt-sep" aria-hidden="true">
                  —
                </span>
                <span
                  className="tq-lang-opt-name"
                  lang={item.code}
                  dir={item.dir}
                >
                  {item.nativeName}
                </span>
              </span>
              {active && <CheckIcon />}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function MobileLanguageSelector({
  tabbable = true,
}: {
  tabbable?: boolean;
}) {
  const { lang, switchLanguage } = useLanguage();
  const [open, setOpen] = useState(false);

  const handleSelect = (code: LangCode) => {
    setOpen(false);
    switchLanguage(code);
  };

  return (
    <div
      className={`tq-mlang${open ? " is-open" : ""}`}
      data-tq-mobile-lang=""
    >
      <button
        type="button"
        className="tq-mlang-trigger"
        aria-expanded={open}
        aria-controls="tq-mlang-panel"
        tabIndex={tabbable ? 0 : -1}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className="tq-mlang-left">
          <GlobeIcon />
          <span className="tq-mlang-label">{t("Language", lang)}</span>
        </span>
        <span className="tq-mlang-right">
          <span className="tq-mlang-current">{lang.toUpperCase()}</span>
          <ChevronIcon open={open} />
        </span>
      </button>

      <div
        className="tq-mlang-panel"
        id="tq-mlang-panel"
        role="listbox"
        aria-label={t("Select language", lang)}
        aria-hidden={!open}
      >
        {LANGUAGES.map((item) => {
          const active = item.code === lang;
          return (
            <button
              key={item.code}
              type="button"
              role="option"
              aria-selected={active}
              tabIndex={tabbable && open ? 0 : -1}
              data-mobile-lang-option={item.code}
              className={`tq-mlang-option${active ? " is-active" : ""}`}
              onClick={() => handleSelect(item.code)}
            >
              <span className="tq-lang-opt-text">
                <span className="tq-lang-opt-code">{item.label}</span>
                <span
                  className="tq-lang-opt-name"
                  lang={item.code}
                  dir={item.dir}
                >
                  {item.nativeName}
                </span>
              </span>
              {active && <CheckIcon />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
