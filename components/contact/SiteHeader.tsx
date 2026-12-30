import { UnifiedHeader } from "../i18n/UnifiedHeader";

export function SiteHeader({ current = "contact" }: { current?: string }) {
  const active =
    current === "home" ||
    current === "technology" ||
    current === "products" ||
    current === "about" ||
    current === "distributors"
      ? current
      : "contact";
  return <UnifiedHeader active={active} logoSrc="/assets/thanosquito-logo.svg" />;
}
