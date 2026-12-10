import { MapPin, Phone } from "lucide-react";
import { business } from "@/data/business";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { telHref } from "@/lib/links";
import { LanguageSwitcher } from "./language-switcher";

export function TopBar({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <div className="topbar">
      <div className="container topbar__inner">
        <p className="topbar__info">
          <a className="topbar__item" href={telHref}>
            <Phone size={15} aria-hidden="true" />
            {business.phones.landline.display}
          </a>
          <span className="topbar__item topbar__address">
            <MapPin size={15} aria-hidden="true" />
            {dict.common.addressShort}
          </span>
        </p>
        <LanguageSwitcher current={lang} label={dict.common.languageLabel} className="lang-switch--bar" />
      </div>
    </div>
  );
}
