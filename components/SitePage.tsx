import type { ReactNode } from "react";
import Link from "next/link";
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
  Rocket,
  Send,
  Server,
  Sparkles,
  Users,
} from "lucide-react";
import {
  IMAGES,
  parentStoryCards,
  platformGalleryBanner,
  platformGalleryCards,
} from "../app/content";
import {
  DEFAULT_LANG,
  LANGUAGE_OPTIONS,
  type Lang,
  type SiteContent,
} from "../lib/translations";
import AboutShowcase from "./AboutShowcase";
import FillImage from "./FillImage";
import LeadForm from "./LeadForm";
import ParentsGallery from "./ParentsGallery";
import PlatformGallery from "./PlatformGallery";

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

const SECTION_COPY = {
  uz: {
    parentsEyebrow: "Ota-onalar uchun",
    parentsTitle: "Ota-onaga ko'proq aniqlik, farzandga ko'proq motivatsiya",
    parentsDescription:
      "Telefon orqali ham qulay ko'rinadigan ushbu bloklar ota-onaga farzandining yo'li va natijasini aniq tushunishga yordam beradi.",
    platformEyebrow: "Platforma",
    platformTitle: "Ilovamiz qanday ishlaydi",
    platformDescription:
      "Darajaga mos topshiriqlardan boshlab, mentor yordami, kunlik vazifalar, ichki ballar va do'kongacha bo'lgan jarayon bitta ekotizimda jamlangan.",
    platformBanner: "Maslahat olish uchun tezkor yo'l",
    teamEyebrow: "Ustozlar",
    teamTitle: "Farzandingiz bilan ishlaydigan mentorlar jamoasi",
    teamDescription:
      "Farzandlar bilan amaliy tajribaga ega mentorlar ishlaydi, savollarga tez javob beradi va o'sishni muntazam kuzatib boradi.",
    ctaImageAlt: "Mars IT bepul proforientatsion test banneri.",
  },
  ru: {
    parentsEyebrow: "Для родителей",
    parentsTitle: "Больше ясности для родителей, больше мотивации для ребенка",
    parentsDescription:
      "Эти блоки помогают родителям быстро понять путь ребенка и видеть прогресс даже с телефона.",
    platformEyebrow: "Платформа",
    platformTitle: "Как работает наша платформа",
    platformDescription:
      "От подбора уровня до ежедневных задач, поддержки наставника, баллов и внутреннего магазина все собрано в одной системе.",
    platformBanner: "Быстрая консультация для родителей",
    teamEyebrow: "Преподаватели",
    teamTitle: "Наставники, которые ведут ребенка к результату",
    teamDescription:
      "С ребенком работают практикующие менторы, которые объясняют понятно и помогают сохранить стабильный темп роста.",
    ctaImageAlt: "Промо-баннер бесплатного профориентационного теста Mars IT.",
  },
  en: {
    parentsEyebrow: "For Parents",
    parentsTitle: "More clarity for parents, more momentum for the child",
    parentsDescription:
      "These visual blocks make the journey easier to understand on phones and give parents a clearer view of progress.",
    platformEyebrow: "Platform",
    platformTitle: "How our platform works",
    platformDescription:
      "From level-based tasks to mentor support, daily work, points, and the internal shop, everything lives in one ecosystem.",
    platformBanner: "Quick consultation for parents",
    teamEyebrow: "Teachers",
    teamTitle: "The mentor team guiding your child",
    teamDescription:
      "Your child learns with practical mentors who explain clearly, stay available for help, and keep progress moving.",
    ctaImageAlt: "Mars IT free career test promotional visual.",
  },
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
      className={`${id ? "scroll-mt-28 lg:scroll-mt-32" : ""} relative px-4 py-16 sm:px-6 sm:py-20 lg:px-8 ${className}`}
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
      <span className="inline-flex rounded-full border border-orange-200 bg-orange-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-orange-600">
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

function RocketLayer({ items }: { items: readonly string[] }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden md:block">
      {items.map((item, index) => (
        <Rocket key={`${item}-${index}`} className={`absolute text-orange-400/10 ${item}`} strokeWidth={1.8} />
      ))}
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
  const copy = SECTION_COPY[lang];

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
    <div className="relative isolate overflow-hidden bg-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[30rem] bg-[radial-gradient(circle_at_top,_rgba(249,115,22,0.16),_transparent_50%),radial-gradient(circle_at_85%_10%,_rgba(37,99,235,0.11),_transparent_28%)]"
      />
      <JsonLd id="organization-schema" data={organizationJsonLd} />
      <JsonLd id="courses-schema" data={courseJsonLd} />
      <JsonLd id="faq-schema" data={faqJsonLd} />

      <header className="sticky top-0 z-50 w-full rounded-b-2xl border-b border-slate-200/80 bg-white/88 shadow-[0_12px_40px_-32px_rgba(15,23,42,0.35)] backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <Link href={buildHref(lang)} className="shrink-0">
            <p className="text-lg font-black uppercase tracking-[0.28em] text-slate-950 sm:text-xl">Mars IT</p>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex">
            {content.navItems.map((item) => (
              <Link
                key={item.href}
                href={buildHref(lang, item.href)}
                className="text-sm font-semibold text-slate-600 transition hover:text-orange-600"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <div className="flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 p-1" aria-label={content.navbar.languages}>
              {LANGUAGE_OPTIONS.map((option) => {
                const isActive = option.code === lang;

                return (
                  <Link
                    key={option.code}
                    href={buildHref(option.code)}
                    className={`rounded-full px-3 py-2 text-xs font-bold uppercase tracking-[0.2em] transition ${
                      isActive ? "bg-slate-950 text-white" : "text-slate-500 hover:bg-white hover:text-slate-950"
                    }`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {option.shortLabel}
                  </Link>
                );
              })}
            </div>

            <a href={PHONE_HREF} className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-orange-200 hover:text-orange-600">
              <Phone className="h-4 w-4" />
              {PHONE_LABEL}
            </a>

            <Link href={buildHref(lang, "#cta")} className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-500">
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
                        isActive ? "bg-slate-950 text-white" : "border border-slate-200 bg-slate-50 text-slate-600"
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
                    className="block rounded-2xl px-3 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-orange-600"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              <div className="mt-5 flex flex-col gap-3">
                <a href={PHONE_HREF} className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700">
                  <Phone className="h-4 w-4" />
                  {PHONE_LABEL}
                </a>
                <Link href={buildHref(lang, "#cta")} className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white">
                  {content.navbar.register}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </details>
        </div>
      </header>

      <main className="relative">
        <section className="relative overflow-hidden px-4 pb-16 pt-8 sm:px-6 sm:pb-20 sm:pt-12 lg:px-8">
          <RocketLayer
            items={[
              "left-[4%] top-20 h-6 w-6 animate-drift-slow",
              "right-[8%] top-24 h-5 w-5 animate-drift-slow [animation-delay:1200ms]",
              "right-[14%] bottom-16 h-7 w-7 animate-drift-slow [animation-delay:2400ms]",
            ]}
          />
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.98fr_1.02fr] lg:items-center">
            <div className="relative z-10 flex min-h-[30rem] flex-col justify-center pt-4 sm:min-h-[32rem] lg:min-h-[34rem] lg:pt-0">
              <span className="inline-flex animate-rise rounded-full border border-orange-200 bg-white px-4 py-2 text-sm font-semibold text-orange-600 shadow-sm shadow-orange-100/70">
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

              <p className="mt-6 max-w-2xl animate-rise text-base leading-8 text-slate-600 sm:text-lg" style={{ animationDelay: "460ms" }}>
                {content.hero.description}
              </p>

              <div className="mt-8 flex animate-rise flex-col gap-4 sm:flex-row" style={{ animationDelay: "560ms" }}>
                <Link href={buildHref(lang, "#cta")} className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-6 py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-orange-500">
                  {content.hero.primaryCta}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a href={PHONE_HREF} className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-4 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:border-orange-200 hover:text-orange-600">
                  <Phone className="h-4 w-4" />
                  {content.hero.freeTest}
                </a>
              </div>

              <div className="mt-10 grid animate-rise gap-3 sm:grid-cols-2 xl:grid-cols-4" style={{ animationDelay: "680ms" }}>
                {content.hero.stats.map((item) => (
                  <div key={`${item.value}-${item.label}`} className="rounded-[1.6rem] border border-slate-200 bg-white px-4 py-4 shadow-[0_18px_50px_-38px_rgba(15,23,42,0.28)]">
                    <p className="text-2xl font-black text-slate-950">{item.value}</p>
                    <p className="mt-1 text-sm font-medium text-slate-500">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative z-10 lg:pl-4">
              <div className="absolute inset-x-10 top-8 h-36 rounded-full bg-orange-200/55 blur-3xl" />
              <div className="absolute -left-6 bottom-8 h-28 w-28 rounded-full bg-blue-200/35 blur-3xl" />
              <div className="absolute -right-2 top-6 hidden rounded-[1.6rem] border border-slate-200 bg-white/92 px-4 py-4 shadow-[0_24px_80px_-50px_rgba(15,23,42,0.22)] backdrop-blur lg:block">
                <div className="inline-flex rounded-2xl bg-orange-50 p-2 text-orange-600">
                  <Rocket className="h-5 w-5" />
                </div>
                <p className="mt-3 text-sm font-bold text-slate-950">{content.hero.freeTest}</p>
              </div>

              <div className="relative rounded-[2.4rem] border border-slate-200 bg-white p-4 shadow-[0_40px_120px_-70px_rgba(249,115,22,0.24)] sm:p-5">
                <div className="relative aspect-[4/4.5] overflow-hidden rounded-[2rem] bg-[linear-gradient(180deg,_#fff7ed_0%,_#ffffff_42%,_#eff6ff_100%)]">
                  <FillImage
                    src={IMAGES.hero}
                    alt={content.hero.imageAlt}
                    preload
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="animate-float-slow object-contain object-center p-4 sm:p-8"
                  />
                </div>
                <div className="mt-4 rounded-[1.9rem] border border-slate-200 bg-white/94 p-5 shadow-[0_28px_95px_-62px_rgba(15,23,42,0.24)] backdrop-blur lg:absolute lg:-left-10 lg:bottom-8 lg:w-[19rem]">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-600">{content.hero.cardEyebrow}</p>
                  <h2 className="mt-3 text-2xl font-black text-slate-950">{content.hero.cardTitle}</h2>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{content.hero.cardDescription}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <SectionShell className="pt-6 sm:pt-10">
          <SectionHeader eyebrow={copy.parentsEyebrow} title={copy.parentsTitle} description={copy.parentsDescription} centered />
          <div className="mt-12">
            <ParentsGallery items={parentStoryCards} />
          </div>
        </SectionShell>

        <SectionShell id="about">
          <div className="grid gap-10 lg:grid-cols-[0.96fr_1.04fr] lg:items-center">
            <AboutShowcase items={content.about.showcaseItems} label={content.about.showcaseLabel} />

            <div>
              <SectionHeader eyebrow={content.about.eyebrow} title={content.about.title} description={content.about.description} />
              <div className="mt-8 space-y-4">
                {content.about.bullets.map((item) => (
                  <div key={item} className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_20px_60px_-52px_rgba(15,23,42,0.24)]">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-orange-500" />
                    <p className="text-sm leading-7 text-slate-600 sm:text-base">{item}</p>
                  </div>
                ))}
              </div>
              <Link href={buildHref(lang, "#cta")} className="mt-8 inline-flex items-center gap-2 rounded-full bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600">
                {content.about.cta}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </SectionShell>

        <SectionShell className="bg-[linear-gradient(180deg,_rgba(255,247,237,0.65)_0%,_rgba(255,255,255,1)_100%)]">
          <SectionHeader eyebrow={content.features.eyebrow} title={content.features.title} description={content.features.description} centered />
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {content.features.items.map((item) => {
              const Icon = featureIconMap[item.icon];

              return (
                <article key={item.title} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_28px_80px_-60px_rgba(15,23,42,0.22)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_38px_95px_-58px_rgba(249,115,22,0.22)]">
                  <div className="inline-flex rounded-2xl bg-orange-50 p-3 text-orange-600">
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
          <RocketLayer
            items={[
              "left-[3%] top-8 h-5 w-5 animate-drift-slow",
              "right-[10%] top-1/2 h-6 w-6 animate-drift-slow [animation-delay:1600ms]",
            ]}
          />
          <SectionHeader eyebrow={copy.platformEyebrow} title={copy.platformTitle} description={copy.platformDescription} centered />
          <div className="mt-12">
            <PlatformGallery
              items={platformGalleryCards}
              banner={platformGalleryBanner}
              ctaHref={buildHref(lang, "#cta")}
              bannerLabel={copy.platformBanner}
              buttonLabel={content.navbar.register}
            />
          </div>
        </SectionShell>

        <SectionShell id="courses" className="bg-[linear-gradient(180deg,_rgba(239,246,255,0.55)_0%,_rgba(255,255,255,1)_100%)]">
          <div className="grid gap-10 lg:grid-cols-[1.04fr_0.96fr]">
            <div>
              <SectionHeader eyebrow={content.courses.eyebrow} title={content.courses.title} description={content.courses.description} />
              <div className="mt-10 grid gap-5 md:grid-cols-2">
                {content.courses.items.map((course) => {
                  const Icon = courseIconMap[course.icon];

                  return (
                    <article key={course.title} className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_28px_80px_-60px_rgba(15,23,42,0.24)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_36px_95px_-56px_rgba(15,23,42,0.3)]">
                      <div className={`h-2 bg-gradient-to-r ${course.accent}`} />
                      <div className="p-6">
                        <div className="flex items-start justify-between gap-4">
                          <div className="inline-flex rounded-2xl bg-slate-950 p-3 text-white">
                            <Icon className="h-6 w-6" />
                          </div>
                          <span className={`rounded-full px-3 py-1 text-xs font-semibold ring-1 ${course.badge}`}>{course.level}</span>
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
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-200">{content.courses.priceNote}</p>
              <h3 className="mt-4 text-4xl font-black">{content.courses.price}</h3>
              <p className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">{content.courses.includedTitle}</p>
              <div className="mt-6 space-y-3">
                {content.courses.includedItems.map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                    <CheckCircle2 className="h-5 w-5 text-orange-300" />
                    <span className="text-sm text-slate-200">{item}</span>
                  </div>
                ))}
              </div>
              <Link href={buildHref(lang, "#cta")} className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-orange-50">
                {content.courses.register}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </SectionShell>

        <SectionShell id="team">
          <RocketLayer
            items={[
              "left-[12%] top-8 h-5 w-5 animate-drift-slow",
              "right-[6%] bottom-12 h-6 w-6 animate-drift-slow [animation-delay:1500ms]",
            ]}
          />
          <SectionHeader eyebrow={copy.teamEyebrow} title={copy.teamTitle} description={copy.teamDescription} centered />
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {content.team.teachers.map((person) => (
              <article key={person.name} className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_28px_80px_-60px_rgba(37,99,235,0.18)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_36px_100px_-56px_rgba(249,115,22,0.22)]">
                <div className="relative aspect-[4/4.7] bg-[linear-gradient(180deg,_#fff7ed_0%,_#ffffff_42%,_#ecfeff_100%)]">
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

        <SectionShell className="bg-[linear-gradient(180deg,_rgba(255,247,237,0.5)_0%,_rgba(255,255,255,1)_100%)]">
          <SectionHeader eyebrow={content.testimonials.eyebrow} title={content.testimonials.title} description={content.testimonials.description} centered />
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {content.testimonials.items.map((item) => (
              <article key={`${item.name}-${item.quote}`} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_28px_80px_-60px_rgba(15,23,42,0.2)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_34px_95px_-56px_rgba(15,23,42,0.24)]">
                <div className="flex items-center gap-2 text-orange-400">
                  <Sparkles className="h-5 w-5" />
                  <Sparkles className="h-5 w-5" />
                  <Sparkles className="h-5 w-5" />
                </div>
                <p className="mt-5 text-base leading-8 text-slate-700">&ldquo;{item.quote}&rdquo;</p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="inline-flex rounded-2xl bg-orange-50 p-3 text-orange-600">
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
          <SectionHeader eyebrow={content.branches.eyebrow} title={content.branches.title} description={content.branches.description} centered />
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {content.branches.items.map((branch, index) => (
              <article key={branch.id} className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_28px_80px_-60px_rgba(15,23,42,0.22)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_36px_95px_-58px_rgba(15,23,42,0.28)]">
                <div className="relative aspect-[16/10] bg-slate-100">
                  <FillImage
                    src={branch.image}
                    alt={branch.name}
                    preload={index < 2}
                    sizes="(max-width: 1280px) 50vw, 33vw"
                    className={branch.imageClassName}
                  />
                </div>
                <div className="p-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-orange-600">{branch.id}</p>
                  <h3 className="mt-3 text-2xl font-black text-slate-950">{branch.name}</h3>
                  <p className="mt-4 flex items-start gap-3 text-sm leading-7 text-slate-600">
                    <MapPin className="mt-1 h-4 w-4 flex-none text-orange-500" />
                    <span>{branch.address}</span>
                  </p>
                  <Link href={buildHref(lang, "#cta")} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-orange-600 transition hover:text-orange-700">
                    {content.branches.register}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </SectionShell>

        <SectionShell id="faq" className="bg-[linear-gradient(180deg,_rgba(239,246,255,0.45)_0%,_rgba(255,255,255,1)_100%)]">
          <SectionHeader eyebrow={content.faq.eyebrow} title={content.faq.title} description={content.faq.description} centered />
          <div className="mx-auto mt-12 max-w-4xl space-y-4">
            {content.faq.items.map((item) => (
              <details key={item.question} className="group rounded-[1.8rem] border border-slate-200 bg-white p-6 shadow-[0_24px_70px_-60px_rgba(15,23,42,0.28)]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left">
                  <span className="text-lg font-black text-slate-950">{item.question}</span>
                  <ChevronDown className="h-5 w-5 flex-none text-slate-400 transition group-open:rotate-180" />
                </summary>
                <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-600 sm:text-base">{item.answer}</p>
              </details>
            ))}
          </div>
        </SectionShell>

        <SectionShell id="cta">
          <RocketLayer
            items={[
              "left-[4%] top-12 h-5 w-5 animate-drift-slow",
              "right-[8%] top-8 h-6 w-6 animate-drift-slow [animation-delay:1200ms]",
              "right-[16%] bottom-10 h-4 w-4 animate-drift-slow [animation-delay:2400ms]",
            ]}
          />
          <div className="grid gap-8 rounded-[2.25rem] border border-slate-200 bg-white p-6 shadow-[0_35px_120px_-70px_rgba(249,115,22,0.22)] sm:p-8 lg:grid-cols-[0.82fr_1.18fr] lg:p-10">
            <div className="rounded-[2rem] bg-slate-950 p-6 text-white sm:p-8">
              <span className="inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-orange-200">{content.cta.eyebrow}</span>
              <h2 className="mt-5 text-3xl font-black tracking-tight sm:text-4xl">{content.cta.title}</h2>
              <p className="mt-4 text-base leading-8 text-slate-300">{content.cta.description}</p>
              <div className="mt-8 space-y-4">
                {content.cta.benefits.map((item) => (
                  <div key={item} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-4">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-orange-300" />
                    <p className="text-sm leading-6 text-slate-200">{item}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={PHONE_HREF} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:border-orange-300 hover:text-orange-200">
                  <Phone className="h-4 w-4" />
                  {PHONE_LABEL}
                </a>
                <a href={TELEGRAM_URL} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-orange-50">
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
            <p className="text-lg font-black uppercase tracking-[0.28em] text-slate-950">Mars IT</p>
            <p className="mt-2 text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">{getCourseLine(content, lang)}</p>
            <p className="mt-5 max-w-md text-sm leading-7 text-slate-600">{content.footer.description}</p>
            <div className="mt-6 flex gap-3">
              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 text-slate-700 transition hover:border-orange-200 hover:bg-orange-50 hover:text-orange-600"
                aria-label="Telegram"
              >
                <Send className="h-4 w-4" />
              </a>
              <a
                href={PHONE_HREF}
                className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 text-slate-700 transition hover:border-orange-200 hover:bg-orange-50 hover:text-orange-600"
                aria-label="Phone"
              >
                <Phone className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <p className="text-sm font-black uppercase tracking-[0.2em] text-slate-950">{content.footer.linksTitle}</p>
            <div className="mt-5 space-y-3 text-sm text-slate-600">
              {content.navItems.map((item) => (
                <Link key={item.href} href={buildHref(lang, item.href)} className="block transition hover:text-orange-600">
                  {item.label}
                </Link>
              ))}
              <Link href={buildHref(lang, "#cta")} className="block font-semibold text-orange-600">
                {content.footer.quickCta}
              </Link>
            </div>
          </div>

          <div>
            <p className="text-sm font-black uppercase tracking-[0.2em] text-slate-950">{content.footer.contactTitle}</p>
            <div className="mt-5 space-y-3 text-sm text-slate-600">
              <p className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-orange-500" />
                {content.footer.location}
              </p>
              <a href={PHONE_HREF} className="block transition hover:text-orange-600">
                {PHONE_LABEL}
              </a>
              <a href={TELEGRAM_URL} target="_blank" rel="noreferrer" className="block transition hover:text-orange-600">
                {content.cta.telegramAsk}
              </a>
            </div>

            <p className="mt-8 text-sm font-black uppercase tracking-[0.2em] text-slate-950">{content.footer.trustTitle}</p>
            <div className="mt-5 space-y-3">
              {content.footer.trustItems.map((item) => (
                <div key={item} className="flex items-start gap-3 text-sm leading-6 text-slate-600">
                  <BookOpen className="mt-0.5 h-4 w-4 flex-none text-orange-500" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-3 border-t border-slate-200 pt-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 Mars IT School. {content.footer.copyright}</p>
          <p>{PHONE_LABEL}</p>
        </div>
      </footer>
    </div>
  );
}
