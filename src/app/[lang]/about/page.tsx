import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CircleCheck, Mail, MapPin, Phone } from "lucide-react";
import { ExtLink } from "@/components/ext-link";
import { business } from "@/data/business";
import { photos } from "@/data/photos";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { mailHref } from "@/lib/links";
import { pageAlternates, pageOpenGraph } from "@/lib/site";

type PageParams = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { meta } = getDictionary(lang);
  return {
    title: meta.aboutTitle,
    description: meta.aboutDescription,
    alternates: pageAlternates(lang, "/about"),
    openGraph: pageOpenGraph(lang, "/about", meta.aboutTitle, meta.aboutDescription),
  };
}

export default async function AboutPage({ params }: PageParams) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const { about: a, common } = getDictionary(lang);
  const { address, phones, poland } = business;
  const newTab = common.opensInNewTab;

  const centres = [
    {
      key: "barcelona",
      photo: photos.shopReception,
      ...a.centres.barcelona,
      address: `${address.street}, ${address.unit}, ${address.postalCode} ${address.city}`,
      phones: [phones.landline, phones.mobile],
      email: business.email as string | undefined,
      mapUrl: business.mapUrl,
    },
    {
      key: "termy",
      photo: photos.polandTermy,
      ...a.centres.termy,
      address: poland.termy.address,
      phones: poland.termy.phones,
      email: undefined,
      mapUrl: poland.termy.mapUrl,
    },
    {
      key: "town",
      photo: photos.polandCentre,
      ...a.centres.town,
      address: poland.town.address,
      phones: poland.town.phones,
      email: undefined,
      mapUrl: poland.town.mapUrl,
    },
  ];

  return (
    <>
      <section className="page-hero" aria-labelledby="about-page-title">
        <div className="container page-hero__inner">
          <p className="eyebrow eyebrow--light">{a.eyebrow}</p>
          <h1 id="about-page-title">{a.title}</h1>
          <p className="page-hero__lead">{a.lead}</p>
        </div>
      </section>

      <section className="section" aria-labelledby="tenet-title">
        <div className="container split">
          <div className="split__copy">
            {a.paragraphs.map((text) => (
              <p key={text} className="section__intro">
                {text}
              </p>
            ))}
          </div>
          <div className="tenet">
            <h2 id="tenet-title" className="tenet__title">
              {a.tenetTitle}
            </h2>
            <p>{a.tenetText}</p>
          </div>
        </div>
      </section>

      <section id="institutions" className="section section--sand" aria-labelledby="institutions-title">
        <div className="container">
          <div className="section__head">
            <h2 id="institutions-title">{a.institutionsTitle}</h2>
          </div>
          <ul className="checklist checklist--large">
            {a.institutions.map((name) => (
              <li key={name}>
                <CircleCheck size={20} aria-hidden="true" />
                <span>{name}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="experts" className="section" aria-labelledby="experts-title">
        <div className="container">
          <div className="section__head">
            <h2 id="experts-title">{a.expertsTitle}</h2>
            <p className="section__intro">{a.expertsIntro}</p>
          </div>
          <ul className="cards">
            {a.experts.map((expert) => (
              <li key={expert.name} className="card">
                <h3 className="card__title">{expert.name}</h3>
                <p>{expert.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="centres" className="section section--sand" aria-labelledby="centres-page-title">
        <div className="container">
          <div className="section__head">
            <h2 id="centres-page-title">{a.centresTitle}</h2>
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
                  <address className="centre__address">
                    <span className="centre__line">
                      <MapPin size={16} aria-hidden="true" />
                      <span>{centre.address}</span>
                    </span>
                    {centre.phones.map((phone) => (
                      <span key={phone.tel} className="centre__line">
                        <Phone size={16} aria-hidden="true" />
                        <a href={`tel:${phone.tel}`} aria-label={`${a.phoneLabel} ${phone.display}`}>
                          {phone.display}
                        </a>
                      </span>
                    ))}
                    {centre.email ? (
                      <span className="centre__line">
                        <Mail size={16} aria-hidden="true" />
                        <a href={mailHref}>{centre.email}</a>
                      </span>
                    ) : null}
                  </address>
                  <ExtLink href={centre.mapUrl} newTabLabel={newTab} className="text-link">
                    <MapPin size={18} aria-hidden="true" />
                    {a.mapLink}
                  </ExtLink>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="partners" className="section" aria-labelledby="partners-title">
        <div className="container">
          <div className="section__head">
            <h2 id="partners-title">{a.partnersTitle}</h2>
          </div>
          <ul className="chips">
            {a.partners.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
