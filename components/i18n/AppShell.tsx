import type { ReactNode } from "react";
import { getLangDir, type LangCode } from "../../lib/i18n/config";
import { LanguageProvider } from "./LanguageProvider";
import { CartProvider } from "../commerce/CartProvider";
import { CommerceUI } from "../commerce/CommerceUI";
import { BackToTopButton } from "../commerce/BackToTopButton";

export function AppShell({
  lang,
  children,
}: {
  lang: LangCode;
  children: ReactNode;
}) {
  return (
    <html lang={lang} dir={getLangDir(lang)}>
      <body className="antialiased">
        <LanguageProvider initialLang={lang}>
          <CartProvider>
            {children}
            <CommerceUI />
            <BackToTopButton />
          </CartProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
