"use client";

import { FormEvent, useMemo, useState } from "react";
import { useLanguage } from "../i18n/LanguageProvider";
import { t } from "../../lib/i18n/translate";

const initialFields = { name: "", company: "", email: "", market: "", message: "" };

export function ContactForm() {
  const { lang } = useLanguage();
  const [fields, setFields] = useState(initialFields);
  const [prepared, setPrepared] = useState(false);
  const [feedback, setFeedback] = useState("");

  const inquiry = useMemo(() => [
    "THANOSQUITO distribution inquiry",
    "",
    `Name: ${fields.name}`,
    `Company: ${fields.company}`,
    `Email: ${fields.email}`,
    `Market: ${fields.market}`,
    "",
    fields.message,
  ].join("\n"), [fields]);

  const update = (key: keyof typeof fields, value: string) => {
    setFields((current) => ({ ...current, [key]: value }));
    setPrepared(false);
    setFeedback("");
  };

  const prepare = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPrepared(true);
    setFeedback(t("Your inquiry is ready. No information has been uploaded or sent.", lang));
  };

  const copyInquiry = async () => {
    try {
      await navigator.clipboard.writeText(inquiry);
      setFeedback(t("Inquiry copied to your clipboard.", lang));
    } catch {
      setFeedback(t("Clipboard access is unavailable. Use Download Inquiry instead.", lang));
    }
  };

  const downloadInquiry = () => {
    const url = URL.createObjectURL(new Blob([inquiry], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "thanosquito-distribution-inquiry.txt";
    link.click();
    URL.revokeObjectURL(url);
    setFeedback(t("Inquiry downloaded.", lang));
  };

  const openEmail = () => {
    const subject = encodeURIComponent("THANOSQUITO distribution inquiry");
    const body = encodeURIComponent(inquiry);
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  };

  return (
    <form className="contact-form" onSubmit={prepare}>
      <div className="form-grid">
        <label>{t("Name", lang)}<input required autoComplete="name" value={fields.name} onChange={(event) => update("name", event.target.value)} /></label>
        <label>{t("Company", lang)}<input required autoComplete="organization" value={fields.company} onChange={(event) => update("company", event.target.value)} /></label>
        <label>{t("Email", lang)}<input required type="email" dir="ltr" autoComplete="email" value={fields.email} onChange={(event) => update("email", event.target.value)} /></label>
        <label>{t("Country / Market", lang)}<input required autoComplete="country-name" value={fields.market} onChange={(event) => update("market", event.target.value)} /></label>
      </div>
      <label>{t("Tell us about your business", lang)}<textarea required rows={6} value={fields.message} onChange={(event) => update("message", event.target.value)} /></label>
      <p className="form-note">{t("This is a static website. Preparing an inquiry keeps all entered information in your browser; it does not send data to a server.", lang)}</p>
      <button className="btn btn-primary" type="submit">{t("Prepare Inquiry", lang)}</button>
      {prepared && (
        <div className="inquiry-result" aria-live="polite">
          <h2>{t("Your inquiry is ready", lang)}</h2>
          <pre dir="ltr">{inquiry}</pre>
          <div className="inquiry-actions">
            <button className="btn btn-primary" type="button" onClick={openEmail}>{t("Open Email App", lang)}</button>
            <button className="btn btn-secondary" type="button" onClick={copyInquiry}>{t("Copy Inquiry", lang)}</button>
            <button className="btn btn-secondary" type="button" onClick={downloadInquiry}>{t("Download Inquiry", lang)}</button>
          </div>
        </div>
      )}
      {feedback && <p className="form-feedback" role="status">{feedback}</p>}
    </form>
  );
}
