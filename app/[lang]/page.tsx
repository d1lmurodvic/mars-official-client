import { notFound, redirect } from "next/navigation";
import SitePage from "../../components/SitePage";
import { buildPageMetadata } from "../../lib/seo";
import { getSiteContent, type Lang } from "../../lib/translations";

type PageProps = {
  params: Promise<{ lang: string }>;
};

function resolveLocale(value: string): Lang | null {
  if (value === "ru" || value === "en") {
    return value;
  }

  return null;
}

export function generateStaticParams() {
  return [{ lang: "ru" }, { lang: "en" }];
}

export async function generateMetadata({ params }: PageProps) {
  const { lang } = await params;

  if (lang === "uz") {
    return buildPageMetadata("uz");
  }

  const locale = resolveLocale(lang);
  return buildPageMetadata(locale ?? "uz");
}

export default async function LocalePage({ params }: PageProps) {
  const { lang } = await params;

  if (lang === "uz") {
    redirect("/");
  }

  const locale = resolveLocale(lang);

  if (!locale) {
    notFound();
  }

  return <SitePage lang={locale} content={getSiteContent(locale)} />;
}
