import { UnifiedHeader } from "../i18n/UnifiedHeader";

export function Header() {
  return (
    <UnifiedHeader
      active="distributors"
      logoSrc="/images/thanosquito-logo.svg"
      showSkip
      skipTarget="#main-content"
    />
  );
}
