"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Menu, MessageCircle, Phone, X } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { Brand } from "./brand";
import { LanguageSwitcher } from "./language-switcher";

type HeaderProps = {
  lang: Locale;
  common: Dictionary["common"];
  nav: Dictionary["nav"];
  bookHref: string;
  telHref: string;
  phoneDisplay: string;
};

export function Header({ lang, common, nav, bookHref, telHref, phoneDisplay }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  const items = [
    { href: `/${lang}/services`, label: nav.services },
    { href: `/${lang}/equipment`, label: nav.equipment },
    { href: `/${lang}/about`, label: nav.about },
    { href: `/${lang}/articles`, label: nav.articles },
    { href: `/${lang}/partnership`, label: nav.partnership },
    { href: `/${lang}#contact`, label: nav.contact },
  ];

  useEffect(() => {
    if (!open) return;
    // The menu has its own WhatsApp and phone buttons, so the phone bar steps aside (see globals.css).
    document.body.setAttribute("data-menu-open", "");
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.removeAttribute("data-menu-open");
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Any link in the menu (a section, another page or another language) closes it.
  const closeOnLink = (event: MouseEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest("a")) setOpen(false);
  };

  const links = items.map((item) => (
    <li key={item.href}>
      <Link href={item.href} aria-current={pathname === item.href ? "page" : undefined}>
        {item.label}
      </Link>
    </li>
  ));

  return (
    <header className="header">
      <div className="container header__bar">
        <Brand lang={lang} label={common.homeLabel} sub={common.brandSub} />
        <nav className="header__nav" aria-label={common.mainNav}>
          <ul>{links}</ul>
        </nav>
        <div className="header__actions">
          <a className="button button--primary button--sm header__book" href={bookHref} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={18} aria-hidden="true" />
            {common.book}
            <span className="sr-only"> {common.opensInNewTab}</span>
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="header__toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? common.menuClose : common.menuOpen}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>
      </div>
      <div id="mobile-menu" className="mobile-menu" hidden={!open} onClick={closeOnLink}>
        <div className="container mobile-menu__inner">
          <nav aria-label={common.mainNav}>
            <ul className="mobile-menu__list">{links}</ul>
          </nav>
          <LanguageSwitcher current={lang} label={common.languageLabel} className="lang-switch--menu" />
          <div className="mobile-menu__contact">
            <a className="button button--primary" href={bookHref} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={18} aria-hidden="true" />
              {common.whatsapp}
              <span className="sr-only"> {common.opensInNewTab}</span>
            </a>
            <a className="button button--ghost" href={telHref}>
              <Phone size={18} aria-hidden="true" />
              {phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
