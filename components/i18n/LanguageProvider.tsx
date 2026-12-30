"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  type ReactNode,
} from "react";
import {
  DEFAULT_LANG,
  getLangDir,
  isValidLang,
  localizePath,
  stripLangPrefix,
  type LangCode,
} from "../../lib/i18n/config";

interface LanguageContextValue {
  lang: LangCode;
  dir: "ltr" | "rtl";
  switchLanguage: (next: LangCode) => void;
  localizeHref: (href: string) => string;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: DEFAULT_LANG,
  dir: "ltr",
  switchLanguage: () => {},
  localizeHref: (href) => href,
});

const STORAGE_KEY = "tq_lang";
const COOKIE_NAME = "tq_lang";

function readCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

function persistLang(code: LangCode) {
  try {
    window.localStorage.setItem(STORAGE_KEY, code);
  } catch {
    // ignore storage quota / privacy mode errors
  }
  try {
    document.cookie = `${COOKIE_NAME}=${encodeURIComponent(code)}; path=/; max-age=31536000; SameSite=Lax`;
  } catch {
    // ignore cookie errors
  }
}

export function LanguageProvider({
  initialLang,
  children,
}: {
  initialLang: LangCode;
  children: ReactNode;
}) {
  const dir = getLangDir(initialLang);

  useEffect(() => {
    document.documentElement.lang = initialLang;
    document.documentElement.dir = dir;

    if (initialLang !== "en") {
      persistLang(initialLang);
      return;
    }

    // On default English route: preserve explicit English choice; otherwise redirect once
    // if the visitor previously chose a non-English language.
    try {
      const saved =
        window.localStorage.getItem(STORAGE_KEY) || readCookie(COOKIE_NAME);
      if (isValidLang(saved) && saved !== "en") {
        // Avoid redirecting bots or if user navigated with ?lang=en
        const params = new URLSearchParams(window.location.search);
        if (params.get("lang") === "en") {
          persistLang("en");
          return;
        }
        const target = `${localizePath(stripLangPrefix(window.location.pathname), saved)}${window.location.search}${window.location.hash}`;
        if (target !== `${window.location.pathname}${window.location.search}${window.location.hash}`) {
          window.location.replace(target);
        }
      }
    } catch {
      // ignore storage errors
    }
  }, [initialLang, dir]);

  const switchLanguage = useCallback((next: LangCode) => {
    persistLang(next);
    const base = stripLangPrefix(window.location.pathname);
    const nextUrl = `${localizePath(base, next)}${window.location.hash}`;
    const currentUrl = `${window.location.pathname}${window.location.hash}`;
    if (nextUrl === currentUrl) return;
    window.location.assign(nextUrl);
  }, []);

  const localizeHref = useCallback(
    (href: string) => localizePath(href, initialLang),
    [initialLang]
  );

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang: initialLang,
      dir,
      switchLanguage,
      localizeHref,
    }),
    [initialLang, dir, switchLanguage, localizeHref]
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}
