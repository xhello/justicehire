import { intlLocale, type Locale } from "@/i18n/config";

/** An ISO date ("2025-03-04") in the visitor's language. */
export function formatDate(iso: string, locale: Locale): string {
  return new Intl.DateTimeFormat(intlLocale[locale], { dateStyle: "long", timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));
}
