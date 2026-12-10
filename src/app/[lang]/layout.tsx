import "@fontsource-variable/dm-sans";
import "@fontsource-variable/manrope";
import "../globals.css";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { MobileActions } from "@/components/mobile-actions";
import { TopBar } from "@/components/top-bar";
import { business } from "@/data/business";
import { htmlLang, isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { telHref, whatsappHref } from "@/lib/links";
import { getSiteUrl } from "@/lib/site";

type LayoutParams = { params: Promise<{ lang: string }> };

// Only /es, /en and /zh exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  themeColor: "#4a0d0f",
};

export async function generateMetadata({ params }: LayoutParams): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return {
    metadataBase: new URL(getSiteUrl()),
    title: { default: "TCMSALUD", template: "%s · TCMSALUD" },
    applicationName: "TCMSALUD",
    icons: { icon: "/icon.png" },
  };
}

export default async function LangLayout({ children, params }: LayoutParams & { children: ReactNode }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <html lang={htmlLang[lang]}>
      <body>
        <a className="skip-link" href="#main">
          {dict.common.skip}
        </a>
        <TopBar lang={lang} dict={dict} />
        <Header
          lang={lang}
          common={dict.common}
          nav={dict.nav}
          bookHref={whatsappHref(dict.common.whatsappMessage)}
          telHref={telHref}
          phoneDisplay={business.phones.landline.display}
        />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer lang={lang} dict={dict} />
        <MobileActions common={dict.common} />
      </body>
    </html>
  );
}
