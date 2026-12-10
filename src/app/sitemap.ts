import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { getSiteUrl, pagePaths } from "@/lib/site";

// Every page except the privacy notice.
const paths = pagePaths.filter((path) => path !== "/privacy");

export default function sitemap(): MetadataRoute.Sitemap {
  const site = getSiteUrl();
  return paths.flatMap((path) =>
    locales.map((lang) => ({
      url: `${site}/${lang}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.6,
      alternates: {
        languages: {
          es: `${site}/es${path}`,
          en: `${site}/en${path}`,
          "zh-Hans": `${site}/zh${path}`,
        },
      },
    })),
  );
}
