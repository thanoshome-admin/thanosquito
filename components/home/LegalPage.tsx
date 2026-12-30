"use client";

import type { ReactNode } from "react";
import { LocalizedTree } from "../i18n/LocalizedTree";
import { useLanguage } from "../i18n/LanguageProvider";
import { t } from "../../lib/i18n/translate";

type LegalPageProps = {
  title: string;
  children: ReactNode;
};

export default function LegalPage({ title, children }: LegalPageProps) {
  const { lang, localizeHref } = useLanguage();

  return (
    <div className="legal-page">
      <header className="legal-header">
        <div className="legal-header-inner">
          <a href={localizeHref("/")} aria-label={t("THANOSQUITO home", lang)}>
            <img
              className="legal-header-logo"
              src="/images/thanosquito-logo.svg"
              alt="THANOSQUITO official logo"
              width="610"
              height="120"
            />
          </a>
          <a className="legal-back" href={localizeHref("/")}>
            {t("Back to home", lang)}
          </a>
        </div>
      </header>
      <LocalizedTree>
        <main className="legal-main">
          <p className="legal-eyebrow">THANOSQUITO · Legal</p>
          <h1 className="legal-title">{title}</h1>
          <p className="legal-updated">Static website edition · December 2026</p>
          <div className="legal-content">{children}</div>
        </main>
        <footer className="legal-footer">© 2026 THANOSQUITO. All rights reserved.</footer>
      </LocalizedTree>
    </div>
  );
}
