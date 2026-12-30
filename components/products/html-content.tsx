"use client";

import parse from "html-react-parser";
import { useLanguage } from "../i18n/LanguageProvider";
import { translateHtml } from "../../lib/i18n/translate";

type HtmlContentProps = {
  html: string;
};

export function HtmlContent({ html }: HtmlContentProps) {
  const { lang } = useLanguage();
  return <>{parse(translateHtml(html, lang))}</>;
}
