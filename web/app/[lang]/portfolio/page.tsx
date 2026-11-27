import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Portfolio } from "../../components/Portfolio";
import { portfolio } from "../../lib/portfolio-content";
import { pageMetadata } from "../../lib/seo";
import { isLang } from "../../lib/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const t = portfolio[lang];
  const base = pageMetadata(lang, "/portfolio", { title: t.title });
  // Своя картинка для превью ссылки: кадры из работ вместо общей обложки сайта.
  const image = { url: "/portfolio/og.jpg", width: 1200, height: 630, alt: "Horsteppe" };
  return {
    ...base,
    description: t.lead,
    openGraph: { ...base.openGraph, description: t.lead, images: [image] },
    twitter: { ...base.twitter, description: t.lead, images: [image.url] },
  };
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return <Portfolio lang={lang} />;
}
