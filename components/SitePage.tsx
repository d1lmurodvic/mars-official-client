import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  Gamepad2,
  Globe,
  Laptop,
  LayoutDashboard,
  MapPinned,
  MapPin,
  MessagesSquare,
  Phone,
  Rocket,
  Send,
  Server,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { IMAGES } from "../app/content";
import {
  getLocalePath,
  LANGUAGE_OPTIONS,
  type Lang,
  type SiteContent,
} from "../lib/translations";
import AboutShowcase from "./AboutShowcase";
import FillImage from "./FillImage";
import LeadForm from "./LeadForm";
import PlatformTabs from "./PlatformTabs";
import ThemeToggle from "./ThemeToggle";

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

function buildHref(lang: Lang, hash?: string) {
  const basePath = getLocalePath(lang);
  return hash ? `${basePath}${hash}` : basePath;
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
      <span className="inline-flex rounded-full border border-[var(--border-strong)] bg-[var(--accent-soft)] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-strong)]">
        {eyebrow}
      </span>
      <h2 className="mt-5 text-3xl font-black tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-7 text-[var(--text-secondary)] sm:text-lg">{description}</p>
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
  const pageUrl = `https://marsit.uz${getLocalePath(lang)}`;

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "Mars IT School",
    description: content.seo.description,
    url: pageUrl,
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
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute left-[-6rem] top-16 h-56 w-56 rounded-full bg-[var(--accent-glow)] blur-3xl" />
          <div className="absolute right-[-4rem] top-40 h-72 w-72 rounded-full bg-[var(--accent-glow)] blur-3xl" />
          <div className="absolute left-1/2 top-[36rem] h-64 w-64 -translate-x-1/2 rounded-full bg-[var(--accent-glow)] blur-3xl" />
        </div>

        <header className="sticky top-0 z-50 border-b border-[var(--border-soft)] bg-[var(--surface)]/90 backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
            <Link href={buildHref(lang)} className="shrink-0">
              <p className="font-display text-lg font-black uppercase tracking-[0.3em] text-[var(--text-primary)] sm:text-xl">
                Mars IT
              </p>
            </Link>

            <nav className="hidden items-center gap-6 lg:flex">
              {content.navItems.map((item) => (
                <Link
                  key={item.href}
                  href={buildHref(lang, item.href)}
                  className="text-sm font-semibold text-[var(--text-secondary)] transition hover:text-[var(--accent-strong)]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="hidden items-center gap-3 lg:flex">
              <ThemeToggle
                label={content.navbar.theme}
                lightLabel={content.navbar.lightMode}
                darkLabel={content.navbar.darkMode}
              />
              <div
                className="flex items-center gap-1 rounded-full border border-[var(--border-soft)] bg-[var(--surface-strong)] p-1"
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
                          ? "bg-[var(--text-primary)] text-[var(--text-inverse)]"
                          : "text-[var(--text-secondary)] hover:bg-[var(--surface-muted)] hover:text-[var(--text-primary)]"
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
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-soft)] bg-[var(--surface-strong)] px-4 py-2 text-sm font-semibold text-[var(--text-primary)] transition hover:-translate-y-0.5"
              >
                <Phone className="h-4 w-4 text-[var(--accent-strong)]" />
                {PHONE_LABEL}
              </a>
              <Link
                href={buildHref(lang, "#cta")}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-strong)] px-5 py-3 text-sm font-semibold text-white shadow-[var(--shadow-soft)] transition hover:-translate-y-0.5"
              >
                {content.navbar.register}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <details className="relative lg:hidden">
              <summary className="flex cursor-pointer list-none items-center gap-2 rounded-full border border-[var(--border-soft)] bg-[var(--surface-strong)] px-4 py-3 text-sm font-semibold text-[var(--text-primary)]">
                {content.navbar.menuOpen}
                <ChevronDown className="h-4 w-4" />
              </summary>
              <div className="absolute right-0 top-[calc(100%+12px)] w-[min(86vw,22rem)] rounded-[1.8rem] border border-[var(--border-soft)] bg-[var(--surface-strong)] p-5 shadow-[var(--shadow-strong)] backdrop-blur-xl">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    {LANGUAGE_OPTIONS.map((option) => {
                      const isActive = option.code === lang;

                      return (
                        <Link
                          key={option.code}
                          href={buildHref(option.code)}
                          className={`rounded-full px-3 py-2 text-xs font-bold uppercase tracking-[0.2em] ${
                            isActive
                              ? "bg-[var(--text-primary)] text-[var(--text-inverse)]"
                              : "border border-[var(--border-soft)] bg-[var(--surface)] text-[var(--text-secondary)]"
                          }`}
                          aria-current={isActive ? "page" : undefined}
                        >
                          {option.shortLabel}
                        </Link>
                      );
                    })}
                  </div>
                  <ThemeToggle
                    label={content.navbar.theme}
                    lightLabel={content.navbar.lightMode}
                    darkLabel={content.navbar.darkMode}
                  />
                </div>

                <div className="mt-5 space-y-2">
                  {content.navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={buildHref(lang, item.href)}
                      className="block rounded-2xl px-3 py-3 text-sm font-semibold text-[var(--text-primary)] transition hover:bg-[var(--surface-muted)]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>

                <div className="mt-5 flex flex-col gap-3">
                  <a
                    href={PHONE_HREF}
                    className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[var(--border-soft)] px-4 py-3 text-sm font-semibold text-[var(--text-primary)]"
                  >
                    <Phone className="h-4 w-4 text-[var(--accent-strong)]" />
                    {PHONE_LABEL}
                  </a>
                  <Link
                    href={buildHref(lang, "#cta")}
                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[var(--accent-strong)] px-4 py-3 text-sm font-semibold text-white"
                  >
                    {content.navbar.register}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </details>
          </div>
        </header>

        <main className="relative">
          <section className="px-4 pb-16 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:px-8 lg:pt-18">
            <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
              <div>
                <span className="inline-flex rounded-full border border-[var(--border-strong)] bg-[var(--surface-strong)] px-4 py-2 text-sm font-semibold text-[var(--accent-strong)] shadow-[var(--shadow-soft)]">
                  {content.hero.badge}
                </span>
                <h1 className="mt-7 max-w-3xl text-4xl font-black tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
                  {content.hero.title}{" "}
                  <span className="text-[var(--accent-strong)]">{content.hero.accent}</span>
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--text-secondary)] sm:text-lg">
                  {content.hero.description}
                </p>

                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                  <Link
                    href={buildHref(lang, "#cta")}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent-strong)] px-6 py-4 text-sm font-semibold text-white shadow-[var(--shadow-soft)] transition hover:-translate-y-0.5"
                  >
                    {content.hero.primaryCta}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={PHONE_HREF}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border-soft)] bg-[var(--surface-strong)] px-6 py-4 text-sm font-semibold text-[var(--text-primary)] transition hover:-translate-y-0.5"
                  >
                    <Phone className="h-4 w-4 text-[var(--accent-strong)]" />
                    {content.hero.secondaryCta}
                  </a>
                </div>

                <div className="mt-8 grid gap-3 sm:grid-cols-3">
                  {content.hero.trustItems.map((item) => (
                    <div
                      key={item}
                      className="glass-panel rounded-[1.6rem] px-4 py-4 text-sm leading-6 text-[var(--text-secondary)]"
                    >
                      <div className="mb-2 inline-flex rounded-full bg-[var(--accent-soft)] p-2 text-[var(--accent-strong)]">
                        <BadgeCheck className="h-4 w-4" />
                      </div>
                      {item}
                    </div>
                  ))}
                </div>

                <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  {content.hero.metrics.map((stat) => (
                    <article key={stat.label} className="glass-panel rounded-[1.8rem] px-4 py-5">
                      <p className="font-display text-3xl font-black text-[var(--text-primary)]">{stat.value}</p>
                      <p className="mt-1 text-sm text-[var(--text-secondary)]">{stat.label}</p>
                    </article>
                  ))}
                </div>
              </div>

              <div className="relative lg:pl-6">
                <div className="glass-panel grain-overlay animate-float-slow rounded-[2.4rem] p-4 sm:p-5">
                  <div className="mars-grid relative aspect-[4/4.6] overflow-hidden rounded-[2rem] bg-[var(--page-bg-strong)]">
                    <div className="absolute left-6 top-6 rounded-full border border-[var(--border-strong)] bg-[var(--surface-strong)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-strong)]">
                      {content.hero.orbitLabel}
                    </div>
                    <div className="absolute inset-0">
                      <FillImage
                        src={IMAGES.illustrationHero}
                        alt={content.hero.imageAlt}
                        priority
                        sizes="(max-width: 1024px) 100vw, 48vw"
                        className="object-contain p-4 sm:p-8"
                      />
                    </div>
                    <div className="absolute bottom-5 left-5 right-5 grid gap-3 sm:grid-cols-3">
                      {content.hero.orbitItems.map((item) => (
                        <div
                          key={item}
                          className="rounded-[1.2rem] border border-white/40 bg-white/70 px-3 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#7a3b1d] backdrop-blur"
                        >
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="absolute -bottom-8 left-4 hidden w-48 rounded-[1.6rem] border border-[var(--border-soft)] bg-[var(--surface-strong)] p-3 shadow-[var(--shadow-soft)] sm:block">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[1.2rem] bg-[var(--page-bg-strong)]">
                    <FillImage
                      src={IMAGES.hero}
                      alt={content.hero.imageAlt}
                      sizes="220px"
                      className="object-cover object-center"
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
                    <div key={item} className="glass-panel rounded-[1.6rem] p-4">
                      <div className="flex items-start gap-3">
                        <ShieldCheck className="mt-0.5 h-5 w-5 flex-none text-[var(--accent-strong)]" />
                        <p className="text-sm leading-7 text-[var(--text-secondary)] sm:text-base">{item}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 grid gap-4 sm:grid-cols-3">
                  {content.about.facts.map((fact) => (
                    <article key={fact.label} className="glass-panel rounded-[1.6rem] px-4 py-5">
                      <p className="font-display text-2xl font-black text-[var(--text-primary)]">{fact.value}</p>
                      <p className="mt-1 text-sm text-[var(--text-secondary)]">{fact.label}</p>
                    </article>
                  ))}
                </div>

                <Link
                  href={buildHref(lang, "#cta")}
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--text-primary)] px-5 py-3 text-sm font-semibold text-[var(--text-inverse)] transition hover:-translate-y-0.5"
                >
                  {content.about.cta}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </SectionShell>

          <SectionShell className="bg-[var(--surface)]/50">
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
                  <article key={item.title} className="glass-panel rounded-[2rem] p-6 transition hover:-translate-y-1.5">
                    <div className="inline-flex rounded-2xl bg-[var(--accent-soft)] p-3 text-[var(--accent-strong)]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-5 text-xl font-black text-[var(--text-primary)]">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">{item.description}</p>
                  </article>
                );
              })}
            </div>
          </SectionShell>

          <SectionShell id="courses">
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
                      <article key={course.title} className="glass-panel overflow-hidden rounded-[2rem] transition hover:-translate-y-1.5">
                        <div className={`h-2 bg-gradient-to-r ${course.accent}`} />
                        <div className="p-6">
                          <div className="flex items-start justify-between gap-4">
                            <div className="inline-flex rounded-2xl bg-[var(--text-primary)] p-3 text-[var(--text-inverse)]">
                              <Icon className="h-6 w-6" />
                            </div>
                            <span className={`rounded-full px-3 py-1 text-xs font-semibold ring-1 ${course.badge}`}>
                              {course.level}
                            </span>
                          </div>
                          <h3 className="mt-5 text-2xl font-black text-[var(--text-primary)]">{course.title}</h3>
                          <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">{course.description}</p>
                          <p className="mt-4 text-sm font-semibold text-[var(--text-secondary)]">{course.age}</p>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-[2.2rem] border border-[var(--border-soft)] bg-[var(--surface-dark)] p-6 text-[var(--text-inverse)] shadow-[var(--shadow-strong)] sm:p-8">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#ffd2a4]">{content.courses.priceNote}</p>
                <h3 className="mt-4 text-4xl font-black">{content.courses.price}</h3>
                <p className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-[#ffddb9]/70">
                  {content.courses.includedTitle}
                </p>
                <div className="mt-6 space-y-3">
                  {content.courses.includedItems.map((item) => (
                    <div key={item} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                      <CheckCircle2 className="h-5 w-5 text-[#ffb66d]" />
                      <span className="text-sm text-[#fff1e3]">{item}</span>
                    </div>
                  ))}
                </div>
                <Link
                  href={buildHref(lang, "#cta")}
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#1d0f07] transition hover:-translate-y-0.5"
                >
                  {content.courses.register}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </SectionShell>

          <SectionShell id="roadmap" className="bg-[var(--surface)]/50">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
              <SectionHeader
                eyebrow={content.roadmap.eyebrow}
                title={content.roadmap.title}
                description={content.roadmap.description}
              />

              <div className="space-y-4">
                {content.roadmap.steps.map((step) => (
                  <article key={step.stage} className="glass-panel rounded-[1.9rem] p-5">
                    <div className="flex items-start gap-4">
                      <div className="inline-flex h-14 w-14 flex-none items-center justify-center rounded-2xl bg-[var(--accent-soft)] font-display text-lg font-black text-[var(--accent-strong)]">
                        {step.stage}
                      </div>
                      <div>
                        <h3 className="text-xl font-black text-[var(--text-primary)]">{step.title}</h3>
                        <p className="mt-2 text-sm leading-7 text-[var(--text-secondary)]">{step.description}</p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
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

          <SectionShell className="bg-[var(--surface)]/50">
            <div className="grid gap-10 lg:grid-cols-[0.96fr_1.04fr] lg:items-center">
              <div>
                <SectionHeader
                  eyebrow={content.projects.eyebrow}
                  title={content.projects.title}
                  description={content.projects.description}
                />
                <div className="mt-8 space-y-4">
                  {content.projects.items.map((project) => (
                    <article key={project.title} className="glass-panel rounded-[1.8rem] p-5">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="inline-flex rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-strong)]">
                          {project.track}
                        </span>
                        <span className="text-sm font-semibold text-[var(--text-secondary)]">{project.age}</span>
                      </div>
                      <h3 className="mt-4 text-xl font-black text-[var(--text-primary)]">{project.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-[var(--text-secondary)]">{project.description}</p>
                    </article>
                  ))}
                </div>
                <Link
                  href={buildHref(lang, "#cta")}
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--accent-strong)] px-5 py-3 text-sm font-semibold text-white shadow-[var(--shadow-soft)] transition hover:-translate-y-0.5"
                >
                  {content.projects.cta}
                  <Rocket className="h-4 w-4" />
                </Link>
              </div>

              <div className="glass-panel rounded-[2.3rem] p-4 sm:p-5">
                <div className="relative aspect-[4/3.5] overflow-hidden rounded-[1.9rem] bg-[var(--page-bg-strong)]">
                  <FillImage
                    src={IMAGES.illustrationProjects}
                    alt={content.projects.illustrationAlt}
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-contain p-4 sm:p-7"
                  />
                </div>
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
                <article key={person.name} className="glass-panel overflow-hidden rounded-[2rem] transition hover:-translate-y-1.5">
                  <div className="relative aspect-[4/4.8] bg-[var(--page-bg-strong)]">
                    <FillImage src={person.image} alt={person.name} sizes="(max-width: 1280px) 50vw, 33vw" className={person.imageClassName} />
                  </div>
                  <div className="p-6">
                    <h3 className="text-2xl font-black text-[var(--text-primary)]">{person.name}</h3>
                    <p className="mt-2 inline-flex rounded-full bg-[var(--accent-soft)] px-3 py-1 text-sm font-semibold text-[var(--accent-strong)] ring-1 ring-[var(--border-soft)]">
                      {person.role}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-16 text-center">
              <span className="inline-flex rounded-full border border-[var(--border-strong)] bg-[var(--accent-soft)] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-strong)]">
                {content.team.teachersEyebrow}
              </span>
              <h3 className="mt-5 text-3xl font-black tracking-tight text-[var(--text-primary)] sm:text-4xl">
                {content.team.teachersTitle}
              </h3>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {content.team.teachers.map((person) => (
                <article key={person.name} className="glass-panel overflow-hidden rounded-[2rem] transition hover:-translate-y-1.5">
                  <div className="relative aspect-[4/4.7] bg-[var(--page-bg-strong)]">
                    <FillImage src={person.image} alt={person.name} sizes="(max-width: 1280px) 50vw, 25vw" className={person.imageClassName} />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-black text-[var(--text-primary)]">{person.name}</h3>
                    <p className="mt-2 text-sm font-semibold text-[var(--text-secondary)]">{person.role}</p>
                  </div>
                </article>
              ))}
            </div>
          </SectionShell>

          <SectionShell id="branches" className="bg-[var(--surface)]/50">
            <div className="grid gap-10 lg:grid-cols-[0.96fr_1.04fr] lg:items-center">
              <div>
                <SectionHeader
                  eyebrow={content.campus.eyebrow}
                  title={content.campus.title}
                  description={content.campus.description}
                />
                <div className="mt-8 rounded-[2rem] border border-[var(--border-soft)] bg-[var(--surface-dark)] p-6 text-[var(--text-inverse)] shadow-[var(--shadow-strong)]">
                  <div className="flex items-center gap-3 text-[#ffcc98]">
                    <MapPinned className="h-5 w-5" />
                    <span className="text-xs font-semibold uppercase tracking-[0.2em]">{content.campus.tourBadge}</span>
                  </div>
                  <h3 className="mt-4 text-2xl font-black">{content.campus.tourTitle}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#ffdcbf]">{content.campus.tourDescription}</p>
                  <div className="mt-6 grid gap-3 sm:grid-cols-3">
                    {content.campus.stats.map((stat) => (
                      <div key={stat.label} className="rounded-[1.3rem] border border-white/10 bg-white/5 px-4 py-4">
                        <p className="font-display text-2xl font-black text-white">{stat.value}</p>
                        <p className="mt-1 text-sm text-[#ffdcc0]">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 space-y-3">
                    {content.campus.highlights.map((item) => (
                      <div key={item} className="flex items-start gap-3 rounded-[1.2rem] border border-white/10 bg-white/5 px-4 py-3">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-[#ffb56f]" />
                        <p className="text-sm text-[#fff1e2]">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="glass-panel rounded-[2.3rem] p-4 sm:p-5">
                <div className="relative aspect-[4/3.2] overflow-hidden rounded-[1.9rem] bg-[var(--page-bg-strong)]">
                  <FillImage
                    src={IMAGES.illustrationCampus}
                    alt={content.campus.illustrationAlt}
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-contain p-4 sm:p-7"
                  />
                </div>
              </div>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {content.campus.branches.map((branch, index) => (
                <article key={branch.id} className="glass-panel overflow-hidden rounded-[2rem] transition hover:-translate-y-1.5">
                  <div className="relative aspect-[16/10] bg-[var(--page-bg-strong)]">
                    <FillImage
                      src={branch.image}
                      alt={branch.name}
                      priority={index < 2}
                      sizes="(max-width: 1280px) 50vw, 33vw"
                      className={branch.imageClassName}
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent-strong)]">{branch.id}</p>
                    <h3 className="mt-3 text-2xl font-black text-[var(--text-primary)]">{branch.name}</h3>
                    <p className="mt-4 flex items-start gap-3 text-sm leading-7 text-[var(--text-secondary)]">
                      <MapPin className="mt-1 h-4 w-4 flex-none text-[var(--accent-strong)]" />
                      <span>{branch.address}</span>
                    </p>
                    <Link
                      href={buildHref(lang, "#cta")}
                      className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-strong)] transition hover:text-[var(--text-primary)]"
                    >
                      {content.campus.register}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </SectionShell>

          <SectionShell>
            <SectionHeader
              eyebrow={content.testimonials.eyebrow}
              title={content.testimonials.title}
              description={content.testimonials.description}
              centered
            />
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {content.testimonials.stats.map((stat) => (
                <article key={stat.label} className="glass-panel rounded-[1.8rem] px-5 py-6 text-center">
                  <p className="font-display text-3xl font-black text-[var(--text-primary)]">{stat.value}</p>
                  <p className="mt-2 text-sm text-[var(--text-secondary)]">{stat.label}</p>
                </article>
              ))}
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {content.testimonials.items.map((item) => (
                <article key={`${item.name}-${item.quote}`} className="glass-panel rounded-[2rem] p-6 transition hover:-translate-y-1.5">
                  <div className="flex items-center gap-2 text-[var(--accent-strong)]">
                    <Sparkles className="h-5 w-5" />
                    <Sparkles className="h-5 w-5" />
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <p className="mt-5 text-base leading-8 text-[var(--text-secondary)]">&ldquo;{item.quote}&rdquo;</p>
                  <p className="mt-5 inline-flex rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-strong)]">
                    {item.result}
                  </p>
                  <div className="mt-6 flex items-center gap-3">
                    <div className="inline-flex rounded-2xl bg-[var(--surface-muted)] p-3 text-[var(--accent-strong)]">
                      <MessagesSquare className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-black text-[var(--text-primary)]">{item.name}</p>
                      <p className="text-sm text-[var(--text-secondary)]">{content.testimonials.roleLabel}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </SectionShell>

          <SectionShell id="faq" className="bg-[var(--surface)]/50">
            <SectionHeader eyebrow={content.faq.eyebrow} title={content.faq.title} description={content.faq.description} centered />
            <div className="mx-auto mt-12 max-w-4xl space-y-4">
              {content.faq.items.map((item) => (
                <details key={item.question} className="glass-panel group rounded-[1.8rem] p-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left">
                    <span className="text-lg font-black text-[var(--text-primary)]">{item.question}</span>
                    <ChevronDown className="h-5 w-5 flex-none text-[var(--text-secondary)] transition group-open:rotate-180" />
                  </summary>
                  <p className="mt-4 max-w-3xl text-sm leading-7 text-[var(--text-secondary)] sm:text-base">{item.answer}</p>
                </details>
              ))}
            </div>
          </SectionShell>

          <SectionShell id="cta">
            <div className="grid gap-8 rounded-[2.25rem] border border-[var(--border-soft)] bg-[var(--surface-strong)] p-6 shadow-[var(--shadow-strong)] sm:p-8 lg:grid-cols-[0.92fr_1.08fr] lg:p-10">
              <div className="rounded-[2rem] bg-[var(--surface-dark)] p-6 text-[var(--text-inverse)] sm:p-8">
                <span className="inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#ffcf9f]">
                  {content.cta.eyebrow}
                </span>
                <h2 className="mt-5 text-3xl font-black tracking-tight sm:text-4xl">{content.cta.title}</h2>
                <p className="mt-4 text-base leading-8 text-[#ffdcbf]">{content.cta.description}</p>
                <div className="mt-8 space-y-4">
                  {content.cta.benefits.map((item) => (
                    <div key={item} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-4">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-[#ffb56d]" />
                      <p className="text-sm leading-6 text-[#fff1e2]">{item}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={PHONE_HREF}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:border-[#ffb56d]"
                  >
                    <Phone className="h-4 w-4" />
                    {PHONE_LABEL}
                  </a>
                  <a
                    href={TELEGRAM_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#1d0f07] transition hover:-translate-y-0.5"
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

        <footer className="border-t border-[var(--border-soft)] bg-[var(--surface)]/80 px-4 py-12 backdrop-blur sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.05fr_0.95fr_0.9fr]">
            <div>
              <p className="font-display text-lg font-black uppercase tracking-[0.3em] text-[var(--text-primary)]">Mars IT</p>
              <p className="mt-2 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--text-secondary)]">
                {content.footer.courseLine}
              </p>
              <p className="mt-5 max-w-md text-sm leading-7 text-[var(--text-secondary)]">{content.footer.description}</p>
              <div className="mt-6 flex gap-3">
                <a
                  href={TELEGRAM_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--border-soft)] bg-[var(--surface-strong)] text-[var(--accent-strong)] transition hover:-translate-y-0.5"
                  aria-label="Telegram"
                >
                  <Send className="h-4 w-4" />
                </a>
                <a
                  href={PHONE_HREF}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--border-soft)] bg-[var(--surface-strong)] text-[var(--accent-strong)] transition hover:-translate-y-0.5"
                  aria-label="Phone"
                >
                  <Phone className="h-4 w-4" />
                </a>
              </div>
            </div>
            <div>
              <p className="text-sm font-black uppercase tracking-[0.2em] text-[var(--text-primary)]">{content.footer.linksTitle}</p>
              <div className="mt-5 space-y-3 text-sm text-[var(--text-secondary)]">
                {content.navItems.map((item) => (
                  <Link key={item.href} href={buildHref(lang, item.href)} className="block transition hover:text-[var(--accent-strong)]">
                    {item.label}
                  </Link>
                ))}
                <Link href={buildHref(lang, "#cta")} className="block font-semibold text-[var(--accent-strong)]">
                  {content.footer.quickCta}
                </Link>
              </div>
            </div>
            <div>
              <p className="text-sm font-black uppercase tracking-[0.2em] text-[var(--text-primary)]">{content.footer.contactTitle}</p>
              <div className="mt-5 space-y-3 text-sm text-[var(--text-secondary)]">
                <p className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-[var(--accent-strong)]" />
                  {content.footer.location}
                </p>
                <a href={PHONE_HREF} className="block transition hover:text-[var(--accent-strong)]">
                  {PHONE_LABEL}
                </a>
                <a href={TELEGRAM_URL} target="_blank" rel="noreferrer" className="block transition hover:text-[var(--accent-strong)]">
                  {content.cta.telegramAsk}
                </a>
              </div>
              <p className="mt-8 text-sm font-black uppercase tracking-[0.2em] text-[var(--text-primary)]">{content.footer.trustTitle}</p>
              <div className="mt-5 space-y-3">
                {content.footer.trustItems.map((item) => (
                  <div key={item} className="flex items-start gap-3 text-sm leading-6 text-[var(--text-secondary)]">
                    <BookOpen className="mt-0.5 h-4 w-4 flex-none text-[var(--accent-strong)]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-3 border-t border-[var(--border-soft)] pt-6 text-sm text-[var(--text-secondary)] sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Mars IT School. {content.footer.copyright}</p>
            <p>{PHONE_LABEL}</p>
          </div>
        </footer>
      </div>
    </>
  );
}
