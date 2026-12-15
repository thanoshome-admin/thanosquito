"use client";

import { FormEvent, useMemo, useState } from "react";

const initialFields = { name: "", company: "", email: "", market: "", message: "" };

export function ContactForm() {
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
    setFeedback("Your inquiry is ready. No information has been uploaded or sent.");
  };

  const copyInquiry = async () => {
    try {
      await navigator.clipboard.writeText(inquiry);
      setFeedback("Inquiry copied to your clipboard.");
    } catch {
      setFeedback("Clipboard access is unavailable. Use Download Inquiry instead.");
    }
  };

  const downloadInquiry = () => {
    const url = URL.createObjectURL(new Blob([inquiry], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "thanosquito-distribution-inquiry.txt";
    link.click();
    URL.revokeObjectURL(url);
    setFeedback("Inquiry downloaded.");
  };

  const openEmail = () => {
    const subject = encodeURIComponent("THANOSQUITO distribution inquiry");
    const body = encodeURIComponent(inquiry);
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  };

  return (
    <form className="contact-form" onSubmit={prepare}>
      <div className="form-grid">
        <label>Name<input required autoComplete="name" value={fields.name} onChange={(event) => update("name", event.target.value)} /></label>
        <label>Company<input required autoComplete="organization" value={fields.company} onChange={(event) => update("company", event.target.value)} /></label>
        <label>Email<input required type="email" autoComplete="email" value={fields.email} onChange={(event) => update("email", event.target.value)} /></label>
        <label>Country / Market<input required autoComplete="country-name" value={fields.market} onChange={(event) => update("market", event.target.value)} /></label>
      </div>
      <label>Tell us about your business<textarea required rows={6} value={fields.message} onChange={(event) => update("message", event.target.value)} /></label>
      <p className="form-note">This is a static website. Preparing an inquiry keeps all entered information in your browser; it does not send data to a server.</p>
      <button className="btn btn-primary" type="submit">Prepare Inquiry</button>
      {prepared && (
        <div className="inquiry-result" aria-live="polite">
          <h2>Your inquiry is ready</h2>
          <pre>{inquiry}</pre>
          <div className="inquiry-actions">
            <button className="btn btn-primary" type="button" onClick={openEmail}>Open Email App</button>
            <button className="btn btn-secondary" type="button" onClick={copyInquiry}>Copy Inquiry</button>
            <button className="btn btn-secondary" type="button" onClick={downloadInquiry}>Download Inquiry</button>
          </div>
        </div>
      )}
      {feedback && <p className="form-feedback" role="status">{feedback}</p>}
    </form>
  );
}
