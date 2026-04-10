"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import { ArrowRight, PhoneCall, Send, Sparkles, User } from "lucide-react";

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

const PHONE_PREFIX = "+998";

function normalizePhone(value: string) {
  const digits = value.replace(/\D/g, "");
  const localDigits = digits.startsWith("998") ? digits.slice(3) : digits;
  return localDigits.slice(0, 9);
}

function formatPhone(value: string) {
  const digits = normalizePhone(value);
  const chunks = [
    digits.slice(0, 2),
    digits.slice(2, 5),
    digits.slice(5, 7),
    digits.slice(7, 9),
  ].filter(Boolean);

  return chunks.join(" ");
}

export default function LeadForm({ lang, texts }: LeadFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [submitStatus, setSubmitStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );

  const phoneDigits = normalizePhone(phone);
  const phonePlaceholder = texts.phonePlaceholder.replace(/^\+998\s*/, "");

  const validateForm = () => {
    const nextErrors: { name?: string; phone?: string } = {};

    if (!name.trim()) {
      nextErrors.name = texts.validation.name;
    }

    if (!phoneDigits) {
      nextErrors.phone = texts.validation.phoneMissing;
    } else if (phoneDigits.length !== 9) {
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
          phone: `${PHONE_PREFIX}${phoneDigits}`,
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
    <form
      onSubmit={handleSubmit}
      className="relative overflow-hidden rounded-[2.15rem] border border-orange-200/70 bg-[linear-gradient(180deg,_#fffdf8_0%,_#ffffff_100%)] p-1 shadow-[0_32px_110px_-68px_rgba(249,115,22,0.32)]"
    >
      <div className="relative overflow-hidden rounded-[calc(2.15rem-4px)] bg-white p-6 sm:p-8">
        <div className="pointer-events-none absolute -right-10 top-0 h-36 w-36 rounded-full bg-orange-100/70 blur-3xl" />
        <div className="pointer-events-none absolute -left-8 bottom-0 h-28 w-28 rounded-full bg-blue-100/60 blur-3xl" />

        <div className="relative z-10">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-orange-600">
                <Sparkles className="h-3.5 w-3.5" />
                {texts.formEyebrow}
              </div>
              <h3 className="mt-4 text-3xl font-black tracking-tight text-slate-950">
                {texts.formTitle}
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-7 text-slate-600">
                {texts.formDescription}
              </p>
            </div>

            <div className="hidden h-12 w-12 items-center justify-center rounded-2xl border border-orange-200 bg-orange-50 text-orange-600 sm:inline-flex">
              <Sparkles className="h-5 w-5" />
            </div>
          </div>

          <div className="mt-8 space-y-5">
            <div
              className={`rounded-[1.7rem] border p-3 ${
                errors.name ? "border-red-300 bg-red-50/50" : "border-slate-200 bg-slate-50/80"
              }`}
            >
              <label htmlFor="name" className="px-1 text-sm font-semibold text-slate-700">
                {texts.nameLabel}
              </label>
              <div className="mt-3 flex items-center gap-3 rounded-[1.25rem] border border-white bg-white px-4 py-3.5 shadow-[0_14px_40px_-34px_rgba(15,23,42,0.25)]">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-orange-50 text-orange-600">
                  <User className="h-4 w-4" />
                </div>
                <input
                  id="name"
                  name="name"
                  value={name}
                  onChange={(event) => {
                    setName(event.target.value);
                    setErrors((current) => ({ ...current, name: undefined }));
                  }}
                  className="w-full bg-transparent text-base text-slate-950 outline-none placeholder:text-slate-400"
                  placeholder={texts.namePlaceholder}
                  autoComplete="name"
                />
              </div>
              {errors.name ? (
                <p className="mt-2 px-1 text-sm font-medium text-red-600">{errors.name}</p>
              ) : null}
            </div>

            <div
              className={`rounded-[1.7rem] border p-3 ${
                errors.phone ? "border-red-300 bg-red-50/50" : "border-slate-200 bg-slate-50/80"
              }`}
            >
              <label htmlFor="phone" className="px-1 text-sm font-semibold text-slate-700">
                {texts.phoneLabel}
              </label>
              <div className="mt-3 flex items-center gap-2 rounded-[1.25rem] border border-white bg-white p-2 shadow-[0_14px_40px_-34px_rgba(15,23,42,0.25)]">
                <span className="inline-flex shrink-0 rounded-[1rem] bg-slate-950 px-4 py-3 text-sm font-semibold text-white">
                  {PHONE_PREFIX}
                </span>
                <div className="flex min-w-0 flex-1 items-center gap-3 rounded-[1rem] bg-slate-50 px-3 py-3">
                  <PhoneCall className="h-4 w-4 shrink-0 text-orange-600" />
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={phone}
                    onChange={(event) => {
                      setPhone(formatPhone(event.target.value));
                      setErrors((current) => ({ ...current, phone: undefined }));
                    }}
                    className="w-full min-w-0 bg-transparent text-base text-slate-950 outline-none placeholder:text-slate-400"
                    placeholder={phonePlaceholder}
                    autoComplete="tel-national"
                    inputMode="numeric"
                  />
                </div>
              </div>
              {errors.phone ? (
                <p className="mt-2 px-1 text-sm font-medium text-red-600">{errors.phone}</p>
              ) : null}
            </div>
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
            <button
              type="submit"
              disabled={submitStatus === "loading"}
              className="inline-flex w-full items-center justify-center gap-2 rounded-[1.4rem] bg-[linear-gradient(135deg,_#0f172a_0%,_#1e293b_100%)] px-5 py-4 text-sm font-semibold text-white shadow-[0_24px_50px_-30px_rgba(15,23,42,0.45)] transition hover:-translate-y-0.5 hover:bg-[linear-gradient(135deg,_#f97316_0%,_#fb923c_100%)] disabled:cursor-not-allowed disabled:opacity-80"
            >
              {submitStatus === "loading" ? texts.submitting : texts.submit}
              {submitStatus === "loading" ? null : <ArrowRight className="h-4 w-4" />}
            </button>

            <div className="min-h-6 lg:min-w-[15rem]" aria-live="polite">
              {submitStatus === "success" ? (
                <p className="text-sm font-semibold text-emerald-600">{texts.success}</p>
              ) : null}
              {submitStatus === "error" ? (
                <p className="text-sm font-semibold text-red-600">{texts.error}</p>
              ) : null}
            </div>
          </div>

          <div className="mt-6 rounded-[1.7rem] border border-orange-100 bg-[linear-gradient(135deg,_#fff7ed_0%,_#ffffff_100%)] px-4 py-4 text-sm leading-6 text-slate-600">
            <p className="font-semibold text-slate-900">{texts.extraContact}</p>
            <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href="https://t.me/mars_it_school"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 font-semibold text-orange-600 transition hover:text-orange-700"
              >
                <Send className="h-4 w-4" />
                {texts.telegramAsk}
              </a>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
