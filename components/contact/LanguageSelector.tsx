"use client";

import { useEffect, useRef, useState } from "react";
import { FlagIcon } from "./Icons";
import { languages, type LanguageCode } from "../../data/navigation";

type LanguageProps = {
  language: LanguageCode;
  onChange: (language: LanguageCode) => void;
  tabbable?: boolean;
};

export function DesktopLanguageSelector({ language, onChange }: LanguageProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const optionsRef = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    if (!open) return;
    const handleClick = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("click", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("click", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  const focusCurrentOption = () => {
    const index = languages.findIndex((item) => item.code === language);
    requestAnimationFrame(() => optionsRef.current[index]?.focus());
  };

  return (
    <div className={`lang-selector${open ? " is-open" : ""}`} ref={rootRef} data-lang-selector>
      <button
        ref={toggleRef}
        className="lang-selector-toggle"
        type="button"
        aria-label="Select language"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown") {
            event.preventDefault();
            setOpen(true);
            focusCurrentOption();
          }
        }}
      >
        {language.toUpperCase()} <span className="lang-caret" aria-hidden="true">▾</span>
      </button>
      <div className="lang-selector-panel" role="menu" aria-label="Language selector" aria-hidden={!open}>
        {languages.map((item, index) => (
          <button
            key={item.code}
            ref={(node) => { optionsRef.current[index] = node; }}
            className={`lang-option${language === item.code ? " is-current" : ""}`}
            type="button"
            role="menuitemradio"
            aria-checked={language === item.code}
            aria-current={language === item.code ? "true" : undefined}
            tabIndex={open ? 0 : -1}
            onClick={() => {
              onChange(item.code);
              setOpen(false);
              toggleRef.current?.focus();
            }}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight" || event.key === "ArrowDown") {
                event.preventDefault();
                optionsRef.current[(index + 1) % languages.length]?.focus();
              }
              if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
                event.preventDefault();
                optionsRef.current[(index - 1 + languages.length) % languages.length]?.focus();
              }
            }}
          >
            <span className="lang-flag"><FlagIcon code={item.code} /></span>
            <span>{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export function MobileLanguageSelector({ language, onChange, tabbable = true }: LanguageProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`mobile-lang${open ? " is-open" : ""}`} data-mobile-lang>
      <button
        className="mobile-lang-toggle"
        type="button"
        aria-expanded={open}
        aria-controls="mobile-lang-panel"
        tabIndex={tabbable ? 0 : -1}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="mobile-lang-label">Language</span>
        <span className="mobile-lang-current">{language.toUpperCase()}</span>
        <span className="mobile-lang-arrow" aria-hidden="true">▾</span>
      </button>
      <div className="mobile-lang-panel" id="mobile-lang-panel">
        {languages.map((item) => (
          <button
            key={item.code}
            className={`mobile-lang-option${language === item.code ? " is-current" : ""}`}
            type="button"
            aria-current={language === item.code ? "true" : undefined}
            tabIndex={tabbable && open ? 0 : -1}
            onClick={() => onChange(item.code)}
          >
            <span className="lang-flag"><FlagIcon code={item.code} /></span>
            <span>{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
