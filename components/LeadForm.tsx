"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import { ArrowRight, Send } from "lucide-react";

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

export default function LeadForm({ lang, texts }: LeadFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [submitStatus, setSubmitStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );

  const validateForm = () => {
    const nextErrors: { name?: string; phone?: string } = {};
    const digits = phone.replace(/\D/g, "");

    if (!name.trim()) {
      nextErrors.name = texts.validation.name;
    }

    if (!digits) {
      nextErrors.phone = texts.validation.phoneMissing;
    } else if (digits.length < 9 || digits.length > 12) {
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
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          phone: phone.trim(),
          name: name.trim(),
          page: lang,
          referrer: typeof document !== "undefined" ? document.referrer : "",
          landingUrl:
            typeof window !== "undefined" ? window.location.href : `https://marsit.uz/?lang=${lang}#cta`,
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
    <form onSubmit={handleSubmit} className="rounded-[2rem] bg-[#f6f9ff] p-6 shadow-[0_24px_70px_-60px_rgba(37,99,235,0.28)] sm:p-8">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-700">{texts.formEyebrow}</p>
      <h3 className="mt-4 text-3xl font-black tracking-tight text-slate-950">{texts.formTitle}</h3>
      <p className="mt-3 text-sm leading-7 text-slate-600">{texts.formDescription}</p>

      <div className="mt-8 space-y-5">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-semibold text-slate-700">
            {texts.nameLabel}
          </label>
          <input
            id="name"
            name="name"
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              setErrors((current) => ({ ...current, name: undefined }));
            }}
            className={`w-full rounded-2xl border bg-white px-4 py-3.5 text-base text-slate-950 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100 ${
              errors.name ? "border-red-300" : "border-slate-200"
            }`}
            placeholder={texts.namePlaceholder}
            autoComplete="name"
          />
          {errors.name ? <p className="mt-2 text-sm font-medium text-red-600">{errors.name}</p> : null}
        </div>

        <div>
          <label htmlFor="phone" className="mb-2 block text-sm font-semibold text-slate-700">
            {texts.phoneLabel}
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={phone}
            onChange={(event) => {
              setPhone(event.target.value);
              setErrors((current) => ({ ...current, phone: undefined }));
            }}
            className={`w-full rounded-2xl border bg-white px-4 py-3.5 text-base text-slate-950 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100 ${
              errors.phone ? "border-red-300" : "border-slate-200"
            }`}
            placeholder={texts.phonePlaceholder}
            autoComplete="tel"
            inputMode="tel"
          />
          {errors.phone ? <p className="mt-2 text-sm font-medium text-red-600">{errors.phone}</p> : null}
        </div>
      </div>

      <button
        type="submit"
        disabled={submitStatus === "loading"}
        className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 px-5 py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-80"
      >
        {submitStatus === "loading" ? texts.submitting : texts.submit}
        {submitStatus === "loading" ? null : <ArrowRight className="h-4 w-4" />}
      </button>

      <div className="mt-4 min-h-6" aria-live="polite">
        {submitStatus === "success" ? (
          <p className="text-sm font-semibold text-emerald-600">{texts.success}</p>
        ) : null}
        {submitStatus === "error" ? (
          <p className="text-sm font-semibold text-red-600">{texts.error}</p>
        ) : null}
      </div>

      <div className="mt-6 rounded-2xl border border-blue-100 bg-white px-4 py-4 text-sm leading-6 text-slate-600">
        <p className="font-semibold text-slate-900">{texts.extraContact}</p>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href="https://t.me/mars_it_school"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 font-semibold text-blue-700 transition hover:text-blue-900"
          >
            <Send className="h-4 w-4" />
            {texts.telegramAsk}
          </a>
        </div>
      </div>
    </form>
  );
}
