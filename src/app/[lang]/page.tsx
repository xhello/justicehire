import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Cpu,
  Flame,
  Flower2,
  Globe,
  Leaf,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Smartphone,
  Soup,
  Sparkles,
  Waves,
  type LucideIcon,
} from "lucide-react";
import { ExtLink } from "@/components/ext-link";
import { business } from "@/data/business";
import { equipmentPhotos, photos } from "@/data/photos";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { formatDate } from "@/lib/format";
import { mailHref, mobileTelHref, telHref, whatsappHref } from "@/lib/links";
import { getSiteUrl, pageAlternates, pageOpenGraph } from "@/lib/site";

type PageParams = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { meta } = getDictionary(lang);
  return {
    title: { absolute: meta.homeTitle },
    description: meta.homeDescription,
    alternates: pageAlternates(lang, ""),
    openGraph: pageOpenGraph(lang, "", meta.homeTitle, meta.homeDescription),
  };
}

// Icons are objects only: no people, faces or hands anywhere on the site.
const highlightIcons: Record<string, LucideIcon> = {
  therapy: Leaf,
  beauty: Flower2,
  diet: Soup,
  cabin: Sparkles,
};

const serviceIcons: Record<string, LucideIcon> = {
  tcm: Flame,
  cabin: Sparkles,
  robot: Cpu,
  rhythm: Waves,
  diet: Soup,
  remote: Globe,
};

// Equipment shown on the home page, in this order.
const featuredEquipment = ["micro-pressure", "soundproof-deluxe", "robot", "horizontal"];

export default async function HomePage({ params }: PageParams) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const { home, common, visit, about, articles, equipment, meta } = dict;
  const { address, phones } = business;
  const newTab = common.opensInNewTab;
  const bookHref = whatsappHref(common.whatsappMessage);
  const site = getSiteUrl();

  const centres = [
    { key: "barcelona", photo: photos.shopReception, ...about.centres.barcelona },
    { key: "termy", photo: photos.polandTermy, ...about.centres.termy },
    { key: "town", photo: photos.polandCentre, ...about.centres.town },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HealthAndBeautyBusiness",
    name: business.name,
    alternateName: business.nameZh,
    description: meta.homeDescription,
    url: `${site}/${lang}`,
    image: `${site}${photos.shopReception.src}`,
    telephone: phones.landline.tel,
    email: business.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${address.street}, ${address.unit}`,
      postalCode: address.postalCode,
      addressLocality: address.city,
      addressCountry: address.country,
    },
    hasMap: business.mapUrl,
  };

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero__grid">
          <div>
            <p className="eyebrow">{home.eyebrow}</p>
            <h1 id="hero-title" className="hero__title">
              {home.title}
            </h1>
            <p className="hero__lead">{home.lead}</p>
            <div className="hero__actions">
              <ExtLink href={bookHref} newTabLabel={newTab} className="button button--primary button--lg">
                <MessageCircle size={20} aria-hidden="true" />
                {common.book}
              </ExtLink>
              <a href={telHref} className="button button--ghost button--lg">
                <Phone size={20} aria-hidden="true" />
                {phones.landline.display}
              </a>
            </div>
            <ul className="hero__facts">
              <li>
                <MapPin size={18} aria-hidden="true" />
                {common.addressShort}
              </li>
              <li>
                <Smartphone size={18} aria-hidden="true" />
                <span>
                  {visit.mobileLabel}: {phones.mobile.display}
                </span>
              </li>
            </ul>
          </div>
          <div className="hero__visual">
            <Image
              src={photos.shopReception}
              alt={home.photoAlt}
              className="photo"
              priority
              placeholder="blur"
              sizes="(min-width: 960px) 46vw, (min-width: 560px) 500px, 100vw"
            />
          </div>
        </div>
      </section>

      <section className="section section--tight" aria-labelledby="highlights-title">
        <div className="container">
          <h2 id="highlights-title" className="section__kicker">
            {home.highlightsTitle}
          </h2>
          <ul className="pillars">
            {home.highlights.map((item) => {
              const Icon = highlightIcons[item.key] ?? Leaf;
              return (
                <li key={item.key} className="pillar">
                  <span className="pillar__icon">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="pillar__title">{item.title}</span>
                    <span className="pillar__text">{item.text}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="section section--sand" aria-labelledby="services-title">
        <div className="container">
          <div className="section__head">
            <p className="eyebrow">{home.servicesEyebrow}</p>
            <h2 id="services-title">{home.servicesTitle}</h2>
            <p className="section__intro">{home.servicesIntro}</p>
          </div>
          <ul className="cards">
            {home.services.map((service) => {
              const Icon = serviceIcons[service.key] ?? Leaf;
              return (
                <li key={service.key} className="card">
                  <span className="card__icon">
                    <Icon size={24} aria-hidden="true" />
                  </span>
                  <h3 className="card__title">{service.title}</h3>
                  <p>{service.text}</p>
                  <Link href={`/${lang}/services#${service.key}`} className="text-link card__link">
                    {home.servicesLink}
                    <ArrowRight size={18} aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="equipment-title">
        <div className="container">
          <div className="section__head">
            <p className="eyebrow">{home.equipmentEyebrow}</p>
            <h2 id="equipment-title">{home.equipmentTitle}</h2>
            <p className="section__intro">{home.equipmentIntro}</p>
          </div>
          <ul className="product-grid product-grid--compact">
            {featuredEquipment.map((key) => {
              const item = equipment.items.find((entry) => entry.key === key);
              const photo = equipmentPhotos[key];
              if (!item || !photo) return null;
              return (
                <li key={key} className="product">
                  <Link href={`/${lang}/equipment#${key}`} className="product__link">
                    <span className="product__media">
                      <Image src={photo} alt="" sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 90vw" />
                    </span>
                    <span className="product__name">{item.name}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link href={`/${lang}/equipment`} className="text-link">
            {home.equipmentLink}
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="about-title">
        <div className="container split">
          <div className="split__copy">
            <p className="eyebrow">{home.aboutEyebrow}</p>
            <h2 id="about-title">{home.aboutTitle}</h2>
            <p className="section__intro">{home.aboutText}</p>
            <Link href={`/${lang}/about`} className="text-link">
              {home.aboutLink}
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <Image
            src={photos.cabinsRow}
            alt={home.aboutPhotoAlt}
            className="photo split__media"
            placeholder="blur"
            sizes="(min-width: 900px) 45vw, 100vw"
          />
        </div>
      </section>

      <section className="section" aria-labelledby="centres-title">
        <div className="container">
          <div className="section__head">
            <p className="eyebrow">{home.centresEyebrow}</p>
            <h2 id="centres-title">{home.centresTitle}</h2>
          </div>
          <ul className="centres">
            {centres.map((centre) => (
              <li key={centre.key} className="centre">
                <Image
                  src={centre.photo}
                  alt={centre.photoAlt}
                  className="centre__photo"
                  placeholder="blur"
                  sizes="(min-width: 1024px) 380px, (min-width: 720px) 45vw, 90vw"
                />
                <div className="centre__body">
                  <p className="centre__place">{centre.place}</p>
                  <h3 className="centre__name">{centre.name}</h3>
                </div>
              </li>
            ))}
          </ul>
          <Link href={`/${lang}/about#centres`} className="text-link">
            {home.centresLink}
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="section section--sand" aria-labelledby="articles-title">
        <div className="container">
          <div className="section__head">
            <p className="eyebrow">{home.articlesEyebrow}</p>
            <h2 id="articles-title">{home.articlesTitle}</h2>
          </div>
          <ul className="link-list">
            {articles.items.map((article) => (
              <li key={article.id}>
                <Link href={`/${lang}/articles#${article.id}`} className="link-list__item">
                  <span className="link-list__title">{article.title}</span>
                  <time className="link-list__meta" dateTime={article.date}>
                    {formatDate(article.date, lang)}
                  </time>
                </Link>
              </li>
            ))}
          </ul>
          <Link href={`/${lang}/articles`} className="text-link">
            {home.articlesLink}
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section id="contact" className="section" aria-labelledby="contact-title">
        <div className="container">
          <div className="section__head">
            <p className="eyebrow">{visit.eyebrow}</p>
            <h2 id="contact-title">{visit.title}</h2>
            <p className="section__intro">{visit.intro}</p>
          </div>
          <div className="visit">
            <div className="visit__card">
              <h3 className="visit__label">
                <MapPin size={22} aria-hidden="true" />
                {visit.addressLabel}
              </h3>
              <address className="visit__address">
                {about.centres.barcelona.name}
                <br />
                {address.street}, {address.unit}
                <br />
                {address.postalCode} {address.city}
              </address>
              <div className="visit__buttons">
                <ExtLink href={business.mapUrl} newTabLabel={newTab} className="button button--ghost">
                  <MapPin size={18} aria-hidden="true" />
                  {visit.mapLink}
                </ExtLink>
              </div>
            </div>
            <div className="visit__card">
              <h3 className="visit__label">
                <Phone size={22} aria-hidden="true" />
                {visit.phoneLabel}
              </h3>
              <p className="visit__phone">
                <a href={telHref}>{phones.landline.display}</a>
              </p>
              <p className="visit__sub">{visit.mobileLabel}</p>
              <p className="visit__phone">
                <a href={mobileTelHref}>{phones.mobile.display}</a>
              </p>
              <div className="visit__buttons">
                <ExtLink href={bookHref} newTabLabel={newTab} className="button button--primary">
                  <MessageCircle size={18} aria-hidden="true" />
                  {common.whatsapp}
                </ExtLink>
              </div>
            </div>
            <div className="visit__card">
              <h3 className="visit__label">
                <Mail size={22} aria-hidden="true" />
                {visit.emailLabel}
              </h3>
              <p className="visit__email">
                <a href={mailHref}>{business.email}</a>
              </p>
            </div>
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
