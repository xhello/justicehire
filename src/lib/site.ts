import type { Metadata } from "next";
import { locales, ogLocale, type Locale } from "@/i18n/config";

/**
 * The public address of the site, used for canonical links, the sitemap and
 * structured data. Set NEXT_PUBLIC_SITE_URL once the shop's domain points
 * here; until then Vercel's production address is used.
 */
export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercel) return `https://${vercel}`;
  return "http://127.0.0.1:3000";
}

export const pagePaths = ["", "/services", "/equipment", "/about", "/articles", "/partnership", "/privacy"] as const;
export type PagePath = (typeof pagePaths)[number];

/** Canonical link plus one alternate per language, so search engines show each visitor their language. */
export function pageAlternates(lang: Locale, path: PagePath): Metadata["alternates"] {
  return {
    canonical: `/${lang}${path}`,
    languages: {
      es: `/es${path}`,
      en: `/en${path}`,
      "zh-Hans": `/zh${path}`,
      "x-default": path || "/",
    },
  };
}

export function pageOpenGraph(lang: Locale, path: PagePath, title: string, description: string): Metadata["openGraph"] {
  return {
    type: "website",
    siteName: "TCMSALUD",
    title,
    description,
    url: `/${lang}${path}`,
    locale: ogLocale[lang],
    alternateLocale: locales.filter((l) => l !== lang).map((l) => ogLocale[l]),
  };
}
