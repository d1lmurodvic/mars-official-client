import type { Metadata } from "next";
import { IMAGES } from "../app/content";
import { DEFAULT_LANG, getSiteContent, type Lang } from "./translations";

const keywordExpansions: Record<Lang, string[]> = {
  uz: [
    "Mars IT Toshkent",
    "bolalar uchun dasturlash kurslari",
    "it maktab toshkent",
    "front end kurslari",
    "back end kurslari",
    "game dev kurslari",
    "mobil dasturlash kurslari",
    "9 17 yosh it kurslari",
    "proforientatsion test",
  ],
  ru: [
    "Mars IT Ташкент",
    "курсы программирования для детей",
    "it школа ташкент",
    "frontend курсы ташкент",
    "backend курсы ташкент",
    "game dev для детей",
    "мобильная разработка для детей",
    "профориентационный тест",
  ],
  en: [
    "Mars IT Tashkent",
    "coding courses for kids",
    "programming school in Tashkent",
    "frontend classes for teens",
    "backend classes for teens",
    "game development for kids",
    "mobile development classes",
    "career orientation test for kids",
  ],
};

function getLocalePath(lang: Lang) {
  return lang === DEFAULT_LANG ? "/" : `/${lang}`;
}

export function buildPageMetadata(lang: Lang): Metadata {
  const content = getSiteContent(lang);
  const pathname = getLocalePath(lang);

  return {
    title: content.seo.title,
    description: content.seo.description,
    keywords: Array.from(new Set([...content.seo.keywords, ...keywordExpansions[lang]])),
    alternates: {
      canonical: pathname,
      languages: {
        "uz-UZ": "/",
        "ru-RU": "/ru",
        "en-US": "/en",
      },
    },
    icons: {
      icon: "/icon.svg?v=2",
      shortcut: "/icon.svg?v=2",
      apple: "/icon.svg?v=2",
    },
    openGraph: {
      title: content.seo.title,
      description: content.seo.description,
      url: pathname,
      type: "website",
      siteName: "Mars IT School",
      locale: content.seo.locale,
      images: [
        {
          url: IMAGES.hero,
          width: 1200,
          height: 630,
          alt: content.hero.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: content.seo.title,
      description: content.seo.description,
      images: [IMAGES.hero],
    },
  };
}
