import Link from "next/link";
import { Info } from "lucide-react";
import { business } from "@/data/business";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { mailHref, mobileTelHref, telHref } from "@/lib/links";
import { BrandMark } from "./brand";
import { LanguageSwitcher } from "./language-switcher";

export function Footer({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const { address, phones, email } = business;
  const explore = [
    { href: `/${lang}/services`, label: dict.nav.services },
    { href: `/${lang}/equipment`, label: dict.nav.equipment },
    { href: `/${lang}/about`, label: dict.nav.about },
    { href: `/${lang}/articles`, label: dict.nav.articles },
    { href: `/${lang}/partnership`, label: dict.nav.partnership },
    { href: `/${lang}/privacy`, label: dict.footer.privacy },
  ];

  return (
    <footer className="footer">
      <div className="container">
        <p className="footer__disclaimer">
          <Info size={18} aria-hidden="true" />
          <span>{dict.disclaimer}</span>
        </p>
        <div className="footer__grid">
          <div className="footer__brand">
            <p className="footer__logo">
              <BrandMark size={36} />
              <span>TCMSALUD</span>
            </p>
            <p>{dict.footer.tagline}</p>
            <p className="footer__muted">{dict.footer.operator}</p>
          </div>
          <nav aria-label={dict.footer.explore}>
            <h2 className="footer__title">{dict.footer.explore}</h2>
            <ul className="footer__links">
              {explore.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="footer__title">{dict.footer.contact}</h2>
            <address className="footer__address">
              {address.street}, {address.unit}
              <br />
              {address.postalCode} {address.city}
              <br />
              {dict.visit.phoneLabel}: <a href={telHref}>{phones.landline.display}</a>
              <br />
              {dict.visit.mobileLabel}: <a href={mobileTelHref}>{phones.mobile.display}</a>
              <br />
              <a href={mailHref}>{email}</a>
            </address>
          </div>
          <div>
            <h2 className="footer__title">{dict.common.languageLabel}</h2>
            <LanguageSwitcher current={lang} label={dict.common.languageLabel} className="lang-switch--footer" />
          </div>
        </div>
        <p className="footer__bottom">
          © {new Date().getFullYear()} TCMSALUD. {dict.footer.rights}
        </p>
      </div>
    </footer>
  );
}
