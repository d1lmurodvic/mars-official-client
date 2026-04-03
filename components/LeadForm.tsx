"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import { ArrowRight, LoaderCircle, Send } from "lucide-react";

type LeadFormProps = {
  lang: string;
  texts: {
    formEyebrow: string;
    formTitle: string;
    formDescription: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    submit: string;
    submitting: string;
    extraContact: string;
    telegramAsk: string;
    success: string;
    error: string;
    validation: {
      name: string;
      phoneMissing: string;
      phoneInvalid: string;
    };
  };
};

function normalizePhone(value: string) {
  const digits = value.replace(/\D/g, "");

  if (!digits) {
    return { display: "", raw: "" };
  }

  const normalized = digits.startsWith("998") ? digits.slice(0, 12) : `998${digits.slice(0, 9)}`;
  const trimmed = normalized.slice(0, 12);
  const parts = [
    trimmed.slice(0, 3),
    trimmed.slice(3, 5),
    trimmed.slice(5, 8),
    trimmed.slice(8, 10),
    trimmed.slice(10, 12),
  ].filter(Boolean);

  return {
    raw: trimmed,
    display: parts.length ? `+${parts[0]} ${parts.slice(1).join(" ")}`.trim() : "",
  };
}

function getFbp() {
  if (typeof document === "undefined") {
    return "";
  }

  const cookie = document.cookie
    .split("; ")
    .find((item) => item.startsWith("_fbp="));

  return cookie ? decodeURIComponent(cookie.split("=")[1] ?? "") : "";
}

export default function LeadForm({ lang, texts }: LeadFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [submitStatus, setSubmitStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );

  const validateForm = () => {
    const nextErrors: { name?: string; phone?: string } = {};
    const normalizedPhone = normalizePhone(phone).raw;

    if (!name.trim()) {
      nextErrors.name = texts.validation.name;
    }

    if (!normalizedPhone) {
      nextErrors.phone = texts.validation.phoneMissing;
    } else if (normalizedPhone.length !== 12 || !normalizedPhone.startsWith("998")) {
      nextErrors.phone = texts.validation.phoneInvalid;
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    setSubmitStatus("loading");

    try {
      const normalizedPhone = normalizePhone(phone);
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          phone: normalizedPhone.display || `+${normalizedPhone.raw}`,
          name: name.trim(),
          page: typeof window !== "undefined" ? window.location.pathname : `/${lang}`,
          referrer: typeof document !== "undefined" ? document.referrer : "",
          landingUrl:
            typeof window !== "undefined" ? window.location.href : `https://marsit.uz/${lang}#cta`,
          fbp: getFbp(),
        }),
      });

      if (!response.ok) {
        throw new Error("Lead submission failed");
      }

      setSubmitStatus("success");
      setName("");
      setPhone("");
      setErrors({});
    } catch {
      setSubmitStatus("error");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-[2rem] bg-[var(--page-bg-strong)] p-6 shadow-[var(--shadow-soft)] sm:p-8">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent-strong)]">{texts.formEyebrow}</p>
      <h3 className="mt-4 text-3xl font-black tracking-tight text-[var(--text-primary)]">{texts.formTitle}</h3>
      <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">{texts.formDescription}</p>

      <div className="mt-8 space-y-5">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-semibold text-[var(--text-primary)]">
            {texts.nameLabel}
          </label>
          <input
            id="name"
            name="name"
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              setErrors((current) => ({ ...current, name: undefined }));
              setSubmitStatus("idle");
            }}
            className={`w-full rounded-2xl border bg-[var(--surface-strong)] px-4 py-3.5 text-base text-[var(--text-primary)] outline-none transition focus:border-[var(--accent-strong)] focus:ring-4 focus:ring-[var(--accent-glow)] ${
              errors.name ? "border-[var(--error)]" : "border-[var(--border-soft)]"
            }`}
            placeholder={texts.namePlaceholder}
            autoComplete="name"
          />
          {errors.name ? <p className="mt-2 text-sm font-medium text-[var(--error)]">{errors.name}</p> : null}
        </div>

        <div>
          <label htmlFor="phone" className="mb-2 block text-sm font-semibold text-[var(--text-primary)]">
            {texts.phoneLabel}
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={phone}
            onChange={(event) => {
              setPhone(normalizePhone(event.target.value).display);
              setErrors((current) => ({ ...current, phone: undefined }));
              setSubmitStatus("idle");
            }}
            className={`w-full rounded-2xl border bg-[var(--surface-strong)] px-4 py-3.5 text-base text-[var(--text-primary)] outline-none transition focus:border-[var(--accent-strong)] focus:ring-4 focus:ring-[var(--accent-glow)] ${
              errors.phone ? "border-[var(--error)]" : "border-[var(--border-soft)]"
            }`}
            placeholder={texts.phonePlaceholder}
            autoComplete="tel"
            inputMode="tel"
          />
          {errors.phone ? <p className="mt-2 text-sm font-medium text-[var(--error)]">{errors.phone}</p> : null}
        </div>
      </div>

      <button
        type="submit"
        disabled={submitStatus === "loading"}
        className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--accent-strong)] px-5 py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-80"
      >
        {submitStatus === "loading" ? texts.submitting : texts.submit}
        {submitStatus === "loading" ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <ArrowRight className="h-4 w-4" />}
      </button>

      <div className="mt-4 min-h-6" aria-live="polite">
        {submitStatus === "success" ? (
          <p className="text-sm font-semibold text-[var(--success)]">{texts.success}</p>
        ) : null}
        {submitStatus === "error" ? (
          <p className="text-sm font-semibold text-[var(--error)]">{texts.error}</p>
        ) : null}
      </div>

      <div className="mt-6 rounded-2xl border border-[var(--border-soft)] bg-[var(--surface-strong)] px-4 py-4 text-sm leading-6 text-[var(--text-secondary)]">
        <p className="font-semibold text-[var(--text-primary)]">{texts.extraContact}</p>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href="https://t.me/mars_it_school"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 font-semibold text-[var(--accent-strong)] transition hover:text-[var(--text-primary)]"
          >
            <Send className="h-4 w-4" />
            {texts.telegramAsk}
          </a>
        </div>
      </div>
    </form>
  );
}
