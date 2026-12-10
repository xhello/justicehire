import "@fontsource-variable/dm-sans";
import "@fontsource-variable/manrope";
import "./globals.css";
import type { Metadata } from "next";
import { BrandMark } from "@/components/brand";
import { htmlLang, locales } from "@/i18n/config";

export const metadata: Metadata = {
  title: "404 · TCMSALUD",
  robots: { index: false },
  icons: { icon: "/icon.png" },
};

// Shown for any address that does not exist, in all three languages.
const messages = {
  es: { title: "Página no encontrada", home: "Ir a la página de inicio" },
  en: { title: "Page not found", home: "Go to the home page" },
  zh: { title: "页面未找到", home: "返回首页" },
} as const;

export default function GlobalNotFound() {
  return (
    <html lang="es">
      <body>
        <main className="not-found">
          <a href="/" className="not-found__logo" aria-label="TCMSALUD">
            <BrandMark size={56} />
          </a>
          <h1 className="not-found__code">404</h1>
          <ul className="not-found__list">
            {locales.map((locale) => (
              <li key={locale} lang={htmlLang[locale]}>
                <h2 className="not-found__title">{messages[locale].title}</h2>
                <a className="button button--ghost" href={`/${locale}`} hrefLang={htmlLang[locale]}>
                  {messages[locale].home}
                </a>
              </li>
            ))}
          </ul>
        </main>
      </body>
    </html>
  );
}
