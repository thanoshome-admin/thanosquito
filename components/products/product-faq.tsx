"use client";

import { PRODUCT_FAQ_TRANSLATIONS } from "./faq-translations";
import { useLanguage } from "../i18n/LanguageProvider";
import { t } from "../../lib/i18n/translate";

export function ProductFaq() {
  const { lang } = useLanguage();
  const items = PRODUCT_FAQ_TRANSLATIONS[lang] ?? PRODUCT_FAQ_TRANSLATIONS.en;

  return (
    <section aria-labelledby="pm-faq-title" className="pm pm-faq" id="faq">
      <div className="pm-inner pm-inner-narrow container">
        <div className="pm-head">
          <p className="pm-eyebrow">{t("Product FAQ", lang)}</p>
          <h2 className="pm-title" id="pm-faq-title">
            {t("Questions, Answered.", lang)}
          </h2>
        </div>
        <div className="pm-faq-list">
          {items.map((item) => (
            <div className="pm-faq-item" key={item.question}>
              <button aria-expanded="false" className="pm-faq-q" type="button">
                <span>{item.question}</span>
                <span aria-hidden="true" className="pm-faq-icon" />
              </button>
              <div className="pm-faq-a">
                <p>{item.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
