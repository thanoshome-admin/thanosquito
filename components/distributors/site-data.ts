export const navigation = [
  { label: "Home", href: "/" },
  { label: "Technology", href: "/technology/" },
  { label: "Products", href: "/products/" },
  { label: "About Us", href: "/about/" },
  { label: "Distributors", href: "/distributors/" },
] as const;

export const languages = ["en", "de", "fr", "es", "nl", "pl", "sv", "no", "da"] as const;
export type Language = (typeof languages)[number];

export const partnerTypes = [
  {
    title: "Regional Distributors",
    description: "Businesses with established regional distribution networks and local market knowledge.",
    image: "/images/regional-distributors.webp",
    position: "50% 50%",
  },
  {
    title: "Importers & Trading Companies",
    description: "Companies experienced in importing, introducing, and distributing products in their markets.",
    image: "/images/importers-trading.webp",
    position: "50% 0%",
  },
  {
    title: "Retail & Outdoor Living Channels",
    description: "Retailers and channel operators serving outdoor living, garden, and related product categories.",
    image: "/images/retail-outdoor.webp",
    position: "50% 10%",
  },
  {
    title: "Pest Control Industry Partners",
    description: "Businesses supplying products and solutions to the professional pest management sector.",
    image: "/images/pest-control-partners.webp",
    position: "50% 0%",
  },
] as const;
