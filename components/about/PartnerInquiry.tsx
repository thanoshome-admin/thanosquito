"use client";

import { FormEvent, useRef, useState } from "react";
import { useLanguage } from "../i18n/LanguageProvider";
import { t } from "../../lib/i18n/translate";

export function PartnerInquiry() {
  const { lang } = useLanguage();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [feedback, setFeedback] = useState("");

  const openDialog = () => {
    setFeedback("");
    dialogRef.current?.showModal();
  };

  const copyInquiry = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const inquiry = [
      "THANOSQUITO — Partnership Inquiry",
      "",
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Company: ${data.get("company") || "Not provided"}`,
      `Market: ${data.get("market") || "Not provided"}`,
      "",
      "Message:",
      data.get("message"),
    ].join("\n");

    try {
      await navigator.clipboard.writeText(inquiry);
      setFeedback(
        t(
          "Inquiry copied. You can now paste it into your preferred email or messaging app.",
          lang
        )
      );
    } catch {
      setFeedback(
        t(
          "Clipboard access is unavailable in this browser. Please try again from a secure connection.",
          lang
        )
      );
    }
  };

  return (
    <>
      <button className="au-partner-cta" type="button" onClick={openDialog}>
        {t("Become a Partner", lang)}
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 12h14" /><path d="M13 6l6 6-6 6" />
        </svg>
      </button>

      <dialog
        ref={dialogRef}
        className="m-auto w-[min(92vw,560px)] rounded-2xl bg-white p-0 text-start text-[#0B1D21] shadow-2xl backdrop:bg-[#071F23]/80"
        aria-labelledby="partner-dialog-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="p-6 sm:p-8">
          <div className="mb-6 flex items-start justify-between gap-6">
            <div>
              <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.2em] text-[#0D7E88]">
                {t("Global partnership", lang)}
              </p>
              <h2 id="partner-dialog-title" className="text-2xl font-bold tracking-tight">
                {t("Prepare your inquiry", lang)}
              </h2>
            </div>
            <button
              type="button"
              className="flex size-11 shrink-0 items-center justify-center rounded-lg text-[#0B1D21] transition-colors hover:bg-[#EAF4F1] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D7E88]"
              aria-label={t("Close partnership inquiry", lang)}
              onClick={() => dialogRef.current?.close()}
            >
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          <p className="mb-6 text-sm leading-6 text-[#4F666A]">
            {t(
              "This static site does not transmit your details. Complete the form to copy a ready-to-share inquiry.",
              lang
            )}
          </p>

          <form className="grid gap-4" onSubmit={copyInquiry}>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-semibold">
                {t("Name", lang)}
                <input className="min-h-11 rounded-lg border border-[#D9E8E5] px-3 font-normal outline-none focus:border-[#0D7E88] focus:ring-2 focus:ring-[#34F1C7]/30" name="name" autoComplete="name" required />
              </label>
              <label className="grid gap-2 text-sm font-semibold">
                {t("Email", lang)}
                <input className="min-h-11 rounded-lg border border-[#D9E8E5] px-3 font-normal outline-none focus:border-[#0D7E88] focus:ring-2 focus:ring-[#34F1C7]/30" name="email" type="email" autoComplete="email" required dir="ltr" />
              </label>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-semibold">
                <span>
                  {t("Company", lang)}{" "}
                  <span className="font-normal text-[#72878A]">{t("(optional)", lang)}</span>
                </span>
                <input className="min-h-11 rounded-lg border border-[#D9E8E5] px-3 font-normal outline-none focus:border-[#0D7E88] focus:ring-2 focus:ring-[#34F1C7]/30" name="company" autoComplete="organization" />
              </label>
              <label className="grid gap-2 text-sm font-semibold">
                <span>
                  {t("Market", lang)}{" "}
                  <span className="font-normal text-[#72878A]">{t("(optional)", lang)}</span>
                </span>
                <input className="min-h-11 rounded-lg border border-[#D9E8E5] px-3 font-normal outline-none focus:border-[#0D7E88] focus:ring-2 focus:ring-[#34F1C7]/30" name="market" placeholder={t("Country or region", lang)} />
              </label>
            </div>
            <label className="grid gap-2 text-sm font-semibold">
              {t("Message", lang)}
              <textarea className="min-h-28 resize-y rounded-lg border border-[#D9E8E5] p-3 font-normal outline-none focus:border-[#0D7E88] focus:ring-2 focus:ring-[#34F1C7]/30" name="message" required />
            </label>
            <button className="mt-2 inline-flex min-h-12 items-center justify-center rounded-[10px] bg-[#0D7E88] px-5 text-sm font-bold text-white transition-colors hover:bg-[#0A666F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D7E88]" type="submit">
              {t("Copy inquiry", lang)}
            </button>
            <p className="min-h-5 text-sm leading-5 text-[#0A666F]" role="status" aria-live="polite">{feedback}</p>
          </form>
        </div>
      </dialog>
    </>
  );
}
