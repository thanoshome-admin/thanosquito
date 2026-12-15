export const navigation = [
  { key: "home", label: "Home", href: "/" },
  { key: "technology", label: "Technology", href: "/technology/" },
  { key: "products", label: "Products", href: "/products/" },
  { key: "about", label: "About Us", href: "/about/" },
  { key: "distributors", label: "Distributors", href: "/distributors/" },
] as const;

export const languages = [
  { code: "en", label: "EN" },
  { code: "de", label: "DE" },
  { code: "fr", label: "FR" },
  { code: "es", label: "ES" },
  { code: "nl", label: "NL" },
  { code: "pl", label: "PL" },
  { code: "sv", label: "SV" },
  { code: "no", label: "NO" },
  { code: "da", label: "DA" },
] as const;

export type LanguageCode = (typeof languages)[number]["code"];
