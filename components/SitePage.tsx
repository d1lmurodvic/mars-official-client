import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  Gamepad2,
  Globe,
  Laptop,
  LayoutDashboard,
  MapPin,
  MessagesSquare,
  Phone,
  Send,
  Server,
  Sparkles,
  Users,
} from "lucide-react";
import { IMAGES } from "../app/content";
import {
  DEFAULT_LANG,
  LANGUAGE_OPTIONS,
  type Lang,
  type SiteContent,
} from "../lib/translations";
import AboutShowcase from "./AboutShowcase";
import FillImage from "./FillImage";
import LeadForm from "./LeadForm";
import PlatformTabs from "./PlatformTabs";

const PHONE_LABEL = "+998 (78) 777-77-57";
const PHONE_HREF = "tel:+998787777757";
const TELEGRAM_URL = "https://t.me/mars_it_school";

const featureIconMap = {
  calendar: CalendarDays,
  check: CheckCircle2,
  dashboard: LayoutDashboard,
  gamepad: Gamepad2,
  laptop: Laptop,
  users: Users,
} as const;

const courseIconMap = {
  gamepad: Gamepad2,
  globe: Globe,
  server: Server,
  sparkles: Sparkles,
} as const;

function getLocalePath(lang: Lang) {
  return lang === DEFAULT_LANG ? "/" : `/${lang}`;
}

function buildHref(lang: Lang, hash?: string) {
  const basePath = getLocalePath(lang);
  return hash ? `${basePath}${hash}` : basePath;
}

function getCourseLine(content: SiteContent, lang: Lang) {
  if (content.footer.courseLine) {
    return content.footer.courseLine;
  }

  if (lang === "ru") {
    return "Современные курсы программирования для детей";
  }

  if (lang === "en") {
    return "Modern coding courses for children";
  }

  return "Bolalar uchun zamonaviy dasturlash kurslari";
}

function JsonLd({ id, data }: { id: string; data: object }) {
  return (
    <script
      id={id}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

function SectionShell({
  id,
  className = "",
  children,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={`${id ? "scroll-mt-28 lg:scroll-mt-32" : ""} px-4 py-16 sm:px-6 sm:py-20 lg:px-8 ${className}`}
    >
      <div className="mx-auto max-w-7xl">{children}</div>
    </section>
  );
}

function SectionHeader({
  eyebrow,
  title,
  description,
  centered = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  centered?: boolean;
}) {
  return (
    <div className={centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-blue-700">
        {eyebrow}
      </span>
      <h2 className="mt-5 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">{description}</p>
      ) : null}
    </div>
  );
}

export default function SitePage({
  content,
  lang,
}: {
  content: SiteContent;
  lang: Lang;
}) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "Mars IT School",
    description: content.seo.description,
    url: `https://marsit.uz${getLocalePath(lang)}`,
    image: IMAGES.hero,
    telephone: PHONE_LABEL,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Tashkent",
      addressCountry: "UZ",
    },
    sameAs: [TELEGRAM_URL],
  };

  const courseJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: content.courses.items.map((course, index) => ({
      "@type": "Course",
      position: index + 1,
      name: course.title,
      description: course.description,
      provider: {
        "@type": "EducationalOrganization",
        name: "Mars IT School",
      },
    })),
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: content.faq.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <JsonLd id="organization-schema" data={organizationJsonLd} />
      <JsonLd id="courses-schema" data={courseJsonLd} />
      <JsonLd id="faq-schema" data={faqJsonLd} />
      <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/88 shadow-[0_12px_40px_-32px_rgba(15,23,42,0.4)] backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <Link href={buildHref(lang)} className="shrink-0">
            <p className="text-lg font-black uppercase tracking-[0.28em] text-slate-950 sm:text-xl">
              Mars IT
            </p>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
              {getCourseLine(content, lang)}
            </p>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex">
            {content.navItems.map((item) => (
              <Link
                key={item.href}
                href={buildHref(lang, item.href)}
                className="text-sm font-semibold text-slate-600 transition hover:text-blue-700"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <div
              className="flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 p-1"
              aria-label={content.navbar.languages}
            >
              {LANGUAGE_OPTIONS.map((option) => {
                const isActive = option.code === lang;

                return (
                  <Link
                    key={option.code}
                    href={buildHref(option.code)}
                    className={`rounded-full px-3 py-2 text-xs font-bold uppercase tracking-[0.2em] transition ${
                      isActive
                        ? "bg-slate-950 text-white"
                        : "text-slate-500 hover:bg-white hover:text-slate-950"
                    }`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {option.shortLabel}
                  </Link>
                );
              })}
            </div>

            <a
              href={PHONE_HREF}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:text-blue-700"
            >
              <Phone className="h-4 w-4" />
              {PHONE_LABEL}
            </a>

            <Link
              href={buildHref(lang, "#cta")}
              className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              {content.navbar.register}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <details className="relative lg:hidden">
            <summary className="flex cursor-pointer list-none items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700">
              {content.navbar.menuOpen}
              <ChevronDown className="h-4 w-4" />
            </summary>

            <div className="absolute right-0 top-[calc(100%+12px)] w-[min(86vw,22rem)] rounded-[1.8rem] border border-slate-200 bg-white p-5 shadow-[0_30px_90px_-50px_rgba(15,23,42,0.3)]">
              <div className="flex flex-wrap gap-2">
                {LANGUAGE_OPTIONS.map((option) => {
                  const isActive = option.code === lang;

                  return (
                    <Link
                      key={option.code}
                      href={buildHref(option.code)}
                      className={`rounded-full px-3 py-2 text-xs font-bold uppercase tracking-[0.2em] ${
                        isActive
                          ? "bg-slate-950 text-white"
                          : "border border-slate-200 bg-slate-50 text-slate-600"
                      }`}
                      aria-current={isActive ? "page" : undefined}
                    >
                      {option.shortLabel}
                    </Link>
                  );
                })}
              </div>

              <div className="mt-5 space-y-2">
                {content.navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={buildHref(lang, item.href)}
                    className="block rounded-2xl px-3 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-blue-700"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              <div className="mt-5 flex flex-col gap-3">
                <a
                  href={PHONE_HREF}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700"
                >
                  <Phone className="h-4 w-4" />
                  {PHONE_LABEL}
                </a>
                <Link
                  href={buildHref(lang, "#cta")}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white"
                >
                  {content.navbar.register}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </details>
        </div>
      </header>

      <main>
        <section className="overflow-hidden px-4 pb-16 sm:px-6 sm:pb-20 sm:pt-14 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:items-start">
            <div className="flex min-h-[30rem] flex-col justify-center pt-4 sm:min-h-[32rem] lg:min-h-[34rem] lg:pt-0">
              <span className="inline-flex animate-rise rounded-full border border-blue-200 bg-white px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm shadow-blue-100/60">
                {content.hero.ageBadge}
              </span>

              <div className="mt-6 space-y-2">
                {content.hero.titleLines.map((line, index) => (
                  <h1
                    key={`${line}-${index}`}
                    className="animate-rise text-4xl font-black tracking-tight text-slate-950 sm:text-5xl lg:text-6xl"
                    style={{ animationDelay: `${120 + index * 120}ms` }}
                  >
                    {line}
                  </h1>
                ))}
              </div>

              <p
                className="mt-6 max-w-2xl animate-rise text-base leading-8 text-slate-600 sm:text-lg"
                style={{ animationDelay: "460ms" }}
              >
                {content.hero.description}
              </p>

              <div className="mt-8 flex animate-rise flex-col gap-4 sm:flex-row" style={{ animationDelay: "560ms" }}>
                <Link
                  href={buildHref(lang, "#cta")}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-6 py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-blue-700"
                >
                  {content.hero.primaryCta}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={PHONE_HREF}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-4 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:border-blue-200 hover:text-blue-700"
                >
                  <Phone className="h-4 w-4" />
                  {content.hero.freeTest}
                </a>
              </div>
            </div>

            <div className="relative lg:self-start lg:pl-6">
              <div className="absolute inset-x-10 top-6 h-32 rounded-full bg-blue-200/60 blur-3xl" />
              <div className="relative animate-float-slow rounded-[2.4rem] border border-slate-200 bg-white p-4 shadow-[0_40px_120px_-70px_rgba(37,99,235,0.45)] sm:p-5">
                <div className="relative aspect-[4/4.5] overflow-hidden rounded-[2rem] bg-[linear-gradient(180deg,_#f8fbff_0%,_#dbeafe_100%)]">
                  <FillImage
                    src={IMAGES.hero}
                    alt={content.hero.imageAlt}
                    priority
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-contain object-center p-4 sm:p-8"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <SectionShell id="about">
          <div className="grid gap-10 lg:grid-cols-[0.96fr_1.04fr] lg:items-center">
            <AboutShowcase items={content.about.showcaseItems} label={content.about.showcaseLabel} />

            <div>
              <SectionHeader
                eyebrow={content.about.eyebrow}
                title={content.about.title}
                description={content.about.description}
              />

              <div className="mt-8 space-y-4">
                {content.about.bullets.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm shadow-slate-200/60"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-blue-600" />
                    <p className="text-sm leading-7 text-slate-600 sm:text-base">{item}</p>
                  </div>
                ))}
              </div>

              <Link
                href={buildHref(lang, "#cta")}
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                {content.about.cta}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </SectionShell>

        <SectionShell className="bg-white/70">
          <SectionHeader
            eyebrow={content.features.eyebrow}
            title={content.features.title}
            description={content.features.description}
            centered
          />

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {content.features.items.map((item) => {
              const Icon = featureIconMap[item.icon];

              return (
                <article
                  key={item.title}
                  className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_28px_80px_-60px_rgba(15,23,42,0.25)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_32px_90px_-58px_rgba(37,99,235,0.28)]"
                >
                  <div className="inline-flex rounded-2xl bg-blue-50 p-3 text-blue-700">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-xl font-black text-slate-950">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
                </article>
              );
            })}
          </div>
        </SectionShell>

        <SectionShell>
          <SectionHeader
            eyebrow={content.platform.eyebrow}
            title={content.platform.title}
            description={content.platform.description}
          />
          <div className="mt-12">
            <PlatformTabs items={content.platform.items} helper={content.platform.helper} />
          </div>
        </SectionShell>

        <SectionShell id="courses" className="bg-white/70">
          <div className="grid gap-10 lg:grid-cols-[1.04fr_0.96fr]">
            <div>
              <SectionHeader
                eyebrow={content.courses.eyebrow}
                title={content.courses.title}
                description={content.courses.description}
              />

              <div className="mt-10 grid gap-5 md:grid-cols-2">
                {content.courses.items.map((course) => {
                  const Icon = courseIconMap[course.icon];

                  return (
                    <article
                      key={course.title}
                      className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_28px_80px_-60px_rgba(15,23,42,0.3)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_36px_95px_-56px_rgba(15,23,42,0.34)]"
                    >
                      <div className={`h-2 bg-gradient-to-r ${course.accent}`} />
                      <div className="p-6">
                        <div className="flex items-start justify-between gap-4">
                          <div className="inline-flex rounded-2xl bg-slate-950 p-3 text-white">
                            <Icon className="h-6 w-6" />
                          </div>
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ring-1 ${course.badge}`}
                          >
                            {course.level}
                          </span>
                        </div>
                        <h3 className="mt-5 text-2xl font-black text-slate-950">{course.title}</h3>
                        <p className="mt-3 text-sm leading-7 text-slate-600">{course.description}</p>
                        <p className="mt-4 text-sm font-semibold text-slate-500">{course.age}</p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>

            <div className="rounded-[2.2rem] border border-slate-200 bg-slate-950 p-6 text-white shadow-[0_40px_120px_-70px_rgba(15,23,42,0.65)] sm:p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-200">
                {content.courses.priceNote}
              </p>
              <h3 className="mt-4 text-4xl font-black">{content.courses.price}</h3>
              <p className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
                {content.courses.includedTitle}
              </p>

              <div className="mt-6 space-y-3">
                {content.courses.includedItems.map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                    <CheckCircle2 className="h-5 w-5 text-blue-300" />
                    <span className="text-sm text-slate-200">{item}</span>
                  </div>
                ))}
              </div>

              <Link
                href={buildHref(lang, "#cta")}
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-blue-50"
              >
                {content.courses.register}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </SectionShell>

        <SectionShell id="team">
          <SectionHeader
            eyebrow={content.team.eyebrow}
            title={content.team.title}
            description={content.team.description}
            centered
          />

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {content.team.founders.map((person) => (
              <article
                key={person.name}
                className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_28px_80px_-60px_rgba(15,23,42,0.3)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_34px_95px_-58px_rgba(15,23,42,0.34)]"
              >
                <div className="relative aspect-[4/4.8] bg-[linear-gradient(180deg,_#f8fbff_0%,_#dbeafe_100%)]">
                  <FillImage
                    src={person.image}
                    alt={person.name}
                    sizes="(max-width: 1280px) 50vw, 33vw"
                    className={person.imageClassName}
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-black text-slate-950">{person.name}</h3>
                  <p className="mt-2 inline-flex rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-700 ring-1 ring-blue-200">
                    {person.role}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-16 text-center">
            <span className="inline-flex rounded-full border border-blue-200 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-blue-700">
              {content.team.teachersEyebrow}
            </span>
            <h3 className="mt-5 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
              {content.team.teacherTitles[lang]}
            </h3>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {content.team.teachers.map((person) => (
              <article
                key={person.name}
                className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_28px_80px_-60px_rgba(37,99,235,0.28)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_34px_95px_-58px_rgba(37,99,235,0.34)]"
              >
                <div className="relative aspect-[4/4.7] bg-[linear-gradient(180deg,_#f8fbff_0%,_#ecfeff_100%)]">
                  <FillImage
                    src={person.image}
                    alt={person.name}
                    sizes="(max-width: 1280px) 50vw, 25vw"
                    className={person.imageClassName}
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-black text-slate-950">{person.name}</h3>
                  <p className="mt-2 text-sm font-semibold text-slate-500">{person.role}</p>
                </div>
              </article>
            ))}
          </div>
        </SectionShell>

        <SectionShell className="bg-white/70">
          <SectionHeader
            eyebrow={content.testimonials.eyebrow}
            title={content.testimonials.title}
            description={content.testimonials.description}
            centered
          />

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {content.testimonials.items.map((item) => (
              <article
                key={`${item.name}-${item.quote}`}
                className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_28px_80px_-60px_rgba(15,23,42,0.22)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_32px_90px_-56px_rgba(15,23,42,0.28)]"
              >
                <div className="flex items-center gap-2 text-amber-400">
                  <Sparkles className="h-5 w-5" />
                  <Sparkles className="h-5 w-5" />
                  <Sparkles className="h-5 w-5" />
                </div>
                <p className="mt-5 text-base leading-8 text-slate-700">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="inline-flex rounded-2xl bg-blue-50 p-3 text-blue-700">
                    <MessagesSquare className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-black text-slate-950">{item.name}</p>
                    <p className="text-sm text-slate-500">{content.testimonials.roleLabel}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </SectionShell>

        <SectionShell id="branches">
          <SectionHeader
            eyebrow={content.branches.eyebrow}
            title={content.branches.title}
            description={content.branches.description}
            centered
          />

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {content.branches.items.map((branch, index) => (
              <article
                key={branch.id}
                className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_28px_80px_-60px_rgba(15,23,42,0.28)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_36px_95px_-58px_rgba(15,23,42,0.32)]"
              >
                <div className="relative aspect-[16/10] bg-slate-100">
                  <FillImage
                    src={branch.image}
                    alt={branch.name}
                    priority={index < 2}
                    sizes="(max-width: 1280px) 50vw, 33vw"
                    className={branch.imageClassName}
                  />
                </div>
                <div className="p-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-700">
                    {branch.id}
                  </p>
                  <h3 className="mt-3 text-2xl font-black text-slate-950">{branch.name}</h3>
                  <p className="mt-4 flex items-start gap-3 text-sm leading-7 text-slate-600">
                    <MapPin className="mt-1 h-4 w-4 flex-none text-blue-600" />
                    <span>{branch.address}</span>
                  </p>
                  <Link
                    href={buildHref(lang, "#cta")}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 transition hover:text-blue-900"
                  >
                    {content.branches.register}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </SectionShell>

        <SectionShell id="faq" className="bg-white/70">
          <SectionHeader
            eyebrow={content.faq.eyebrow}
            title={content.faq.title}
            description={content.faq.description}
            centered
          />

          <div className="mx-auto mt-12 max-w-4xl space-y-4">
            {content.faq.items.map((item) => (
              <details
                key={item.question}
                className="group rounded-[1.8rem] border border-slate-200 bg-white p-6 shadow-[0_24px_70px_-60px_rgba(15,23,42,0.45)]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left">
                  <span className="text-lg font-black text-slate-950">{item.question}</span>
                  <ChevronDown className="h-5 w-5 flex-none text-slate-400 transition group-open:rotate-180" />
                </summary>
                <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-600 sm:text-base">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </SectionShell>

        <SectionShell id="cta">
          <div className="grid gap-8 rounded-[2.25rem] border border-slate-200 bg-white p-6 shadow-[0_35px_120px_-70px_rgba(37,99,235,0.4)] sm:p-8 lg:grid-cols-[0.92fr_1.08fr] lg:p-10">
            <div className="rounded-[2rem] bg-slate-950 p-6 text-white sm:p-8">
              <span className="inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-blue-200">
                {content.cta.eyebrow}
              </span>
              <h2 className="mt-5 text-3xl font-black tracking-tight sm:text-4xl">
                {content.cta.title}
              </h2>
              <p className="mt-4 text-base leading-8 text-slate-300">{content.cta.description}</p>

              <div className="mt-8 space-y-4">
                {content.cta.benefits.map((item) => (
                  <div key={item} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-4">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-blue-300" />
                    <p className="text-sm leading-6 text-slate-200">{item}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={PHONE_HREF}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:border-blue-300 hover:text-blue-200"
                >
                  <Phone className="h-4 w-4" />
                  {PHONE_LABEL}
                </a>
                <a
                  href={TELEGRAM_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-blue-50"
                >
                  <Send className="h-4 w-4" />
                  Telegram
                </a>
              </div>
            </div>

            <LeadForm lang={lang} texts={content.cta} />
          </div>
        </SectionShell>
      </main>

      <footer className="border-t border-slate-200 bg-white px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.1fr_0.9fr_0.9fr]">
          <div>
            <div className="flex items-center gap-3">
              <div className="relative h-12 w-12 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm shadow-slate-200/60">
                <Image
                  src={IMAGES.logo}
                  alt="Mars IT logo"
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="text-lg font-black uppercase tracking-[0.28em] text-slate-950">Mars IT</p>
                <p className="mt-1 text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
                  {getCourseLine(content, lang)}
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-7 text-slate-600">
              {content.footer.description}
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                aria-label="Telegram"
              >
                <Send className="h-4 w-4" />
              </a>
              <a
                href={PHONE_HREF}
                className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                aria-label="Phone"
              >
                <Phone className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <p className="text-sm font-black uppercase tracking-[0.2em] text-slate-950">
              {content.footer.linksTitle}
            </p>
            <div className="mt-5 space-y-3 text-sm text-slate-600">
              {content.navItems.map((item) => (
                <Link
                  key={item.href}
                  href={buildHref(lang, item.href)}
                  className="block transition hover:text-blue-700"
                >
                  {item.label}
                </Link>
              ))}
              <Link href={buildHref(lang, "#cta")} className="block font-semibold text-blue-700">
                {content.footer.quickCta}
              </Link>
            </div>
          </div>

          <div>
            <p className="text-sm font-black uppercase tracking-[0.2em] text-slate-950">
              {content.footer.contactTitle}
            </p>
            <div className="mt-5 space-y-3 text-sm text-slate-600">
              <p className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-blue-600" />
                {content.footer.location}
              </p>
              <a href={PHONE_HREF} className="block transition hover:text-blue-700">
                {PHONE_LABEL}
              </a>
              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="block transition hover:text-blue-700"
              >
                {content.cta.telegramAsk}
              </a>
            </div>

            <p className="mt-8 text-sm font-black uppercase tracking-[0.2em] text-slate-950">
              {content.footer.trustTitle}
            </p>
            <div className="mt-5 space-y-3">
              {content.footer.trustItems.map((item) => (
                <div key={item} className="flex items-start gap-3 text-sm leading-6 text-slate-600">
                  <BookOpen className="mt-0.5 h-4 w-4 flex-none text-blue-600" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-3 border-t border-slate-200 pt-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Mars IT School. {content.footer.copyright}</p>
          <p>{PHONE_LABEL}</p>
        </div>
      </footer>
    </>
  );
}
