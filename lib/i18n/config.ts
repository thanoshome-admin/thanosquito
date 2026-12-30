export const SUPPORTED_LANGS = [
  "en",
  "de",
  "fr",
  "es",
  "it",
  "pt",
  "nl",
  "pl",
  "el",
  "sv",
  "no",
  "da",
  "ar",
] as const;

export type LangCode = (typeof SUPPORTED_LANGS)[number];

export const NON_DEFAULT_LANGS: readonly Exclude<LangCode, "en">[] = [
  "de",
  "fr",
  "es",
  "it",
  "pt",
  "nl",
  "pl",
  "el",
  "sv",
  "no",
  "da",
  "ar",
] as const;

export const DEFAULT_LANG: LangCode = "en";

export interface LanguageMeta {
  code: LangCode;
  label: string;
  nativeName: string;
  dir: "ltr" | "rtl";
}

export const LANGUAGES: readonly LanguageMeta[] = [
  { code: "en", label: "EN", nativeName: "English", dir: "ltr" },
  { code: "de", label: "DE", nativeName: "Deutsch", dir: "ltr" },
  { code: "fr", label: "FR", nativeName: "Français", dir: "ltr" },
  { code: "es", label: "ES", nativeName: "Español", dir: "ltr" },
  { code: "it", label: "IT", nativeName: "Italiano", dir: "ltr" },
  { code: "pt", label: "PT", nativeName: "Português", dir: "ltr" },
  { code: "nl", label: "NL", nativeName: "Nederlands", dir: "ltr" },
  { code: "pl", label: "PL", nativeName: "Polski", dir: "ltr" },
  { code: "el", label: "EL", nativeName: "Ελληνικά", dir: "ltr" },
  { code: "sv", label: "SV", nativeName: "Svenska", dir: "ltr" },
  { code: "no", label: "NO", nativeName: "Norsk", dir: "ltr" },
  { code: "da", label: "DA", nativeName: "Dansk", dir: "ltr" },
  { code: "ar", label: "AR", nativeName: "العربية", dir: "rtl" },
] as const;

export const SITE_ORIGIN = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.thanosquito.com"
).replace(/\/+$/, "");

const LANG_SET = new Set<string>(SUPPORTED_LANGS);

export function isValidLang(code: string | undefined | null): code is LangCode {
  return typeof code === "string" && LANG_SET.has(code);
}

export function getLangDir(lang: LangCode): "ltr" | "rtl" {
  return lang === "ar" ? "rtl" : "ltr";
}

export function getLangFromPathname(pathname: string): LangCode {
  const seg = pathname.split("/").filter(Boolean)[0];
  return isValidLang(seg) ? seg : DEFAULT_LANG;
}

export function stripLangPrefix(pathname: string): string {
  const clean = pathname.split("?")[0].split("#")[0];
  const segments = clean.split("/").filter(Boolean);
  if (segments.length > 0 && isValidLang(segments[0])) {
    segments.shift();
  }
  if (segments.length === 0) return "/";
  return `/${segments.join("/")}/`;
}

export function localizePath(rawPath: string, lang: LangCode): string {
  if (!rawPath) return lang === "en" ? "/" : `/${lang}/`;
  if (
    rawPath.startsWith("#") ||
    rawPath.startsWith("mailto:") ||
    rawPath.startsWith("tel:") ||
    rawPath.startsWith("http://") ||
    rawPath.startsWith("https://") ||
    rawPath.startsWith("javascript:") ||
    rawPath.startsWith("data:") ||
    rawPath.startsWith("/api/") ||
    rawPath.startsWith("/images/") ||
    rawPath.startsWith("/assets/") ||
    rawPath.startsWith("/fonts/")
  ) {
    return rawPath;
  }

  let hash = "";
  let query = "";
  let pathPart = rawPath;

  const hashIdx = pathPart.indexOf("#");
  if (hashIdx >= 0) {
    hash = pathPart.slice(hashIdx);
    pathPart = pathPart.slice(0, hashIdx);
  }
  const queryIdx = pathPart.indexOf("?");
  if (queryIdx >= 0) {
    query = pathPart.slice(queryIdx);
    pathPart = pathPart.slice(0, queryIdx);
  }

  if (!pathPart.startsWith("/")) {
    return rawPath;
  }

  const basePath = stripLangPrefix(pathPart);
  const localized = lang === "en" ? basePath : `/${lang}${basePath}`;
  return `${localized}${query}${hash}`;
}
