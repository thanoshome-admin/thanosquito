"use client";

import { useState, type ChangeEvent, type FormEvent, type FocusEvent } from "react";
import { ArrowRightIcon } from "./Icons";
import { countries } from "../../data/countries";
import { useLanguage } from "../i18n/LanguageProvider";
import { t } from "../../lib/i18n/translate";

type ValidatedField = "name" | "email" | "country" | "type" | "message";
type FieldName = ValidatedField | "company" | "consent";
type Status = { type: "error" | "demo"; message: string } | null;

type FormValues = {
  name: string;
  email: string;
  company: string;
  country: string;
  type: string;
  message: string;
  consent: boolean;
};

const initialValues: FormValues = {
  name: "",
  email: "",
  company: "",
  country: "",
  type: "",
  message: "",
  consent: false,
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const validators: Record<ValidatedField, (value: string) => string> = {
  name: (value) => value.trim().length >= 2 ? "" : "Please enter your full name.",
  email: (value) => emailPattern.test(value.trim()) ? "" : "Please enter a valid business email address.",
  country: (value) => value ? "" : "Please select your country / region.",
  type: (value) => value ? "" : "Please select an inquiry type.",
  message: (value) => value.trim().length >= 10 ? "" : "Please tell us a bit more (at least 10 characters).",
};

const validatedFields = Object.keys(validators) as ValidatedField[];

export function ContactForm() {
  const { lang, localizeHref } = useLanguage();
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [status, setStatus] = useState<Status>(null);

  const clearError = (name: FieldName) => {
    setErrors((current) => {
      if (!current[name]) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const name = event.target.name as FieldName;
    const value = event.target instanceof HTMLInputElement && event.target.type === "checkbox"
      ? event.target.checked
      : event.target.value;
    setValues((current) => ({ ...current, [name]: value }));
    clearError(name);
    if (status?.type === "error") setStatus(null);
  };

  const handleBlur = (event: FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const name = event.target.name as ValidatedField;
    if (!validatedFields.includes(name)) return;
    const value = event.target.value;
    const message = validators[name](value);
    if (message && value.trim() !== "") {
      setErrors((current) => ({ ...current, [name]: t(message, lang) }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus(null);
    const nextErrors: Partial<Record<FieldName, string>> = {};

    validatedFields.forEach((name) => {
      const message = validators[name](values[name]);
      if (message) nextErrors[name] = t(message, lang);
    });
    if (!values.consent) {
      nextErrors.consent = t("Please agree to the Privacy Policy before submitting.", lang);
    }

    setErrors(nextErrors);
    const firstInvalid = [...validatedFields, "consent" as const].find((name) => nextErrors[name]);
    if (firstInvalid) {
      setStatus({ type: "error", message: t("Please correct the highlighted fields and try again.", lang) });
      document.getElementById(`ct-${firstInvalid}`)?.focus();
      return;
    }

    setStatus({
      type: "demo",
      message: t(
        "Thank you. This is a front-end demo — your inquiry has been validated but not sent. Connect a form backend or email service before going live.",
        lang
      ),
    });
    setValues(initialValues);
  };

  const fieldClass = (name: FieldName) => `ct-field${errors[name] ? " ct-has-error" : ""}`;
  const errorProps = (name: FieldName) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": `ct-${name}-error`,
  });

  return (
    <form id="ct-inquiry-form" noValidate onSubmit={handleSubmit}>
      <div className={fieldClass("name")} data-field="name">
        <label className="ct-label" htmlFor="ct-name">{t("Full Name", lang)}<span className="ct-req" aria-hidden="true">*</span></label>
        <input className="ct-input" type="text" id="ct-name" name="name" placeholder={t("Your full name", lang)} autoComplete="name" required value={values.name} onChange={handleChange} onBlur={handleBlur} {...errorProps("name")} />
        <p className="ct-field-error" id="ct-name-error" role="alert">{errors.name}</p>
      </div>

      <div className="ct-field-row">
        <div className={fieldClass("email")} data-field="email">
          <label className="ct-label" htmlFor="ct-email">{t("Business Email", lang)}<span className="ct-req" aria-hidden="true">*</span></label>
          <input className="ct-input" type="email" dir="ltr" id="ct-email" name="email" placeholder="name@company.com" autoComplete="email" required value={values.email} onChange={handleChange} onBlur={handleBlur} {...errorProps("email")} />
          <p className="ct-field-error" id="ct-email-error" role="alert">{errors.email}</p>
        </div>
        <div className={fieldClass("company")} data-field="company">
          <label className="ct-label" htmlFor="ct-company">{t("Company Name", lang)} <span className="ct-optional">{t("(optional)", lang)}</span></label>
          <input className="ct-input" type="text" id="ct-company" name="company" placeholder={t("Your company", lang)} autoComplete="organization" value={values.company} onChange={handleChange} {...errorProps("company")} />
          <p className="ct-field-error" id="ct-company-error" role="alert">{errors.company}</p>
        </div>
      </div>

      <div className={fieldClass("country")} data-field="country">
        <label className="ct-label" htmlFor="ct-country">{t("Country / Region", lang)}<span className="ct-req" aria-hidden="true">*</span></label>
        <select className="ct-select" id="ct-country" name="country" required value={values.country} onChange={handleChange} onBlur={handleBlur} {...errorProps("country")}>
          <option value="" disabled>{t("Select your country / region", lang)}</option>
          {countries.map((country) => <option key={country} value={country}>{country}</option>)}
        </select>
        <p className="ct-field-error" id="ct-country-error" role="alert">{errors.country}</p>
      </div>

      <div className={fieldClass("type")} data-field="type">
        <label className="ct-label" htmlFor="ct-type">{t("Inquiry Type", lang)}<span className="ct-req" aria-hidden="true">*</span></label>
        <select className="ct-select" id="ct-type" name="type" required value={values.type} onChange={handleChange} onBlur={handleBlur} {...errorProps("type")}>
          <option value="" disabled>{t("Select an inquiry type", lang)}</option>
          <option value="general">{t("General Inquiry", lang)}</option>
          <option value="product">{t("Product Question", lang)}</option>
          <option value="distribution">{t("Distribution Partnership", lang)}</option>
        </select>
        <p className="ct-field-error" id="ct-type-error" role="alert">{errors.type}</p>
      </div>

      <div className={fieldClass("message")} data-field="message">
        <label className="ct-label" htmlFor="ct-message">{t("Message", lang)}<span className="ct-req" aria-hidden="true">*</span></label>
        <textarea className="ct-textarea" id="ct-message" name="message" placeholder={t("Tell us about your inquiry, market, or project…", lang)} required value={values.message} onChange={handleChange} onBlur={handleBlur} {...errorProps("message")} />
        <p className="ct-field-error" id="ct-message-error" role="alert">{errors.message}</p>
      </div>

      <div className={fieldClass("consent")} data-field="consent">
        <div className="ct-consent">
          <input type="checkbox" id="ct-consent" name="consent" required checked={values.consent} onChange={handleChange} {...errorProps("consent")} />
          <label className="ct-consent-label" htmlFor="ct-consent">
            {t("I agree to the processing of my personal data in accordance with the", lang)}{" "}
            <a href={localizeHref("/privacy-policy/")}>{t("Privacy Policy", lang)}</a>.
            <span className="ct-req" aria-hidden="true">*</span>
          </label>
        </div>
        <p className="ct-field-error" id="ct-consent-error" role="alert">{errors.consent}</p>
      </div>

      <button className="ct-submit" type="submit">
        {t("Submit Inquiry", lang)}
        <ArrowRightIcon />
      </button>
      <p className={`ct-form-status${status ? ` ct-status-${status.type}` : ""}`} id="ct-form-status" role="status" aria-live="polite">
        {status?.message}
      </p>
    </form>
  );
}
