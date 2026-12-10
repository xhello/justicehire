"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Languages } from "lucide-react";
import { LANG_COOKIE, htmlLang, localeNames, locales, type Locale } from "@/i18n/config";

const localePrefix = new RegExp(`^/(${locales.join("|")})(?=/|$)`);

/** Remembers the choice, so the bare address (for example tcmsalud.com/) opens in this language next time. */
function remember(locale: Locale) {
  const secure = window.location.protocol === "https:" ? "; secure" : "";
  document.cookie = `${LANG_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax${secure}`;
}

/** Each language is written in its own language, and the same page opens in the language picked. */
export function LanguageSwitcher({
  current,
  label,
  className,
}: {
  current: Locale;
  label: string;
  className?: string;
}) {
  const pathname = usePathname() ?? `/${current}`;
  const rest = pathname.replace(localePrefix, "");

  return (
    <nav className={className ? `lang-switch ${className}` : "lang-switch"} aria-label={label}>
      <Languages className="lang-switch__icon" size={18} aria-hidden="true" />
      <ul className="lang-switch__list">
        {locales.map((locale) => (
          <li key={locale}>
            <Link
              href={`/${locale}${rest}`}
              hrefLang={htmlLang[locale]}
              lang={htmlLang[locale]}
              aria-current={locale === current ? "true" : undefined}
              className="lang-switch__link"
              onClick={() => remember(locale)}
            >
              {localeNames[locale]}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
