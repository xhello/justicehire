export const locales = ["es", "en", "zh"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "es";

/** Cookie that remembers the language a visitor picked in the switcher. */
export const LANG_COOKIE = "lang";

/** Each language is named in its own language so everyone can find theirs. */
export const localeNames: Record<Locale, string> = {
  es: "Español",
  en: "English",
  zh: "中文",
};

export const htmlLang: Record<Locale, string> = {
  es: "es",
  en: "en",
  zh: "zh-Hans",
};

export const intlLocale: Record<Locale, string> = {
  es: "es-ES",
  en: "en-GB",
  zh: "zh-CN",
};

export const ogLocale: Record<Locale, string> = {
  es: "es_ES",
  en: "en_GB",
  zh: "zh_CN",
};

export function isLocale(value: string | null | undefined): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}

/**
 * Picks the best supported language from an Accept-Language header.
 * Chinese and English browsers get their language; Spanish, Catalan and
 * everything else get Spanish, the shop's local language.
 */
export function negotiateLocale(acceptLanguage: string | null | undefined): Locale {
  if (!acceptLanguage) return defaultLocale;
  const ranked = acceptLanguage
    .split(",")
    .map((part, index) => {
      const [tag, ...params] = part.trim().toLowerCase().split(";");
      const qParam = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
      const q = qParam ? Number(qParam.slice(2)) : 1;
      return { tag: tag.trim(), q: Number.isFinite(q) ? q : 0, index };
    })
    .filter((entry) => entry.tag && entry.q > 0)
    .sort((a, b) => b.q - a.q || a.index - b.index);

  for (const { tag } of ranked) {
    const base = tag.split("-")[0];
    if (base === "zh") return "zh";
    if (base === "en") return "en";
    if (base === "es" || base === "ca" || base === "gl" || base === "eu") return "es";
  }
  return defaultLocale;
}
