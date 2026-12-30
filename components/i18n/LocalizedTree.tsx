"use client";

import type { ReactNode } from "react";
import { useLanguage } from "./LanguageProvider";
import { localizeReactNode } from "../../lib/i18n/translate";

export function LocalizedTree({ children }: { children: ReactNode }) {
  const { lang } = useLanguage();
  return <>{localizeReactNode(children, lang)}</>;
}
