import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CircleCheck, MessageCircle } from "lucide-react";
import { ContactBand } from "@/components/contact-band";
import { ExtLink } from "@/components/ext-link";
import { equipmentPhotos, photos } from "@/data/photos";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { whatsappHref } from "@/lib/links";
import { pageAlternates, pageOpenGraph } from "@/lib/site";

type PageParams = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { meta } = getDictionary(lang);
  return {
    title: meta.servicesTitle,
    description: meta.servicesDescription,
    alternates: pageAlternates(lang, "/services"),
    openGraph: pageOpenGraph(lang, "/services", meta.servicesTitle, meta.servicesDescription),
  };
}

export default async function ServicesPage({ params }: PageParams) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const { services: s, common, visit } = getDictionary(lang);
  const newTab = common.opensInNewTab;
  const bookHref = whatsappHref(common.whatsappMessage);
  const robotPhoto = equipmentPhotos.robot;
  const rhythmPhoto = equipmentPhotos["lounger-ld001"];

  // Section ids match the service keys used on the home page.
  const toc = [
    { id: "tcm", label: s.tcm.title },
    { id: "cabin", label: s.cabin.title },
    { id: "robot", label: s.robot.title },
    { id: "rhythm", label: s.rhythm.title },
    { id: "diet", label: s.diet.title },
    { id: "remote", label: s.remote.title },
  ];

  return (
    <>
      <section className="page-hero" aria-labelledby="services-page-title">
        <div className="container page-hero__inner">
          <p className="eyebrow eyebrow--light">{s.eyebrow}</p>
          <h1 id="services-page-title">{s.title}</h1>
          <p className="page-hero__lead">{s.lead}</p>
          <ExtLink href={bookHref} newTabLabel={newTab} className="button button--gold button--lg">
            <MessageCircle size={20} aria-hidden="true" />
            {common.book}
          </ExtLink>
        </div>
      </section>

      <nav className="toc" aria-label={s.tocLabel}>
        <div className="container">
          <ul className="toc__list">
            {toc.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="toc__link">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <section id="tcm" className="section" aria-labelledby="tcm-title">
        <div className="container">
          <div className="section__head">
            <h2 id="tcm-title">{s.tcm.title}</h2>
            {s.tcm.paragraphs.map((text) => (
              <p key={text} className="section__intro">
                {text}
              </p>
            ))}
          </div>
          <ul className="therapies">
            {s.tcm.therapies.map((therapy) => (
              <li key={therapy.char} className="therapy">
                <span className="seal" lang="zh-Hans" aria-hidden="true">
                  {therapy.char}
                </span>
                <h3 className="therapy__name">{therapy.name}</h3>
                <p>{therapy.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="cabin" className="section section--sand" aria-labelledby="cabin-title">
        <div className="container split">
          <div className="split__copy">
            <h2 id="cabin-title">{s.cabin.title}</h2>
            <p className="section__intro">{s.cabin.text}</p>
            <h3 className="split__subtitle">{s.cabin.systemTitle}</h3>
            <ul className="checklist">
              {s.cabin.system.map((part) => (
                <li key={part}>
                  <CircleCheck size={18} aria-hidden="true" />
                  <span>{part}</span>
                </li>
              ))}
            </ul>
          </div>
          <Image
            src={photos.cabinInterior}
            alt={s.cabin.photoAlt}
            className="photo split__media"
            placeholder="blur"
            sizes="(min-width: 900px) 45vw, 100vw"
          />
        </div>
      </section>

      <section id="robot" className="section" aria-labelledby="robot-title">
        <div className="container split split--reverse">
          <div className="split__copy">
            <h2 id="robot-title">{s.robot.title}</h2>
            <p className="section__intro">{s.robot.text}</p>
            <ul className="checklist">
              {s.robot.points.map((point) => (
                <li key={point}>
                  <CircleCheck size={18} aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
          {robotPhoto ? (
            <Image
              src={robotPhoto}
              alt={s.robot.photoAlt}
              className="photo photo--product split__media"
              sizes="(min-width: 900px) 420px, 90vw"
            />
          ) : null}
        </div>
      </section>

      <section id="rhythm" className="section section--sand" aria-labelledby="rhythm-title">
        <div className="container split">
          <div className="split__copy">
            <h2 id="rhythm-title">{s.rhythm.title}</h2>
            <p className="section__intro">{s.rhythm.text}</p>
            <Link href={`/${lang}/equipment#rhythm-bed`} className="text-link">
              {common.askInfo}
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
          {rhythmPhoto ? (
            <Image
              src={rhythmPhoto}
              alt={s.rhythm.photoAlt}
              className="photo photo--product split__media"
              sizes="(min-width: 900px) 420px, 90vw"
            />
          ) : null}
        </div>
      </section>

      <section id="diet" className="section" aria-labelledby="diet-title">
        <div className="container">
          <div className="section__head">
            <h2 id="diet-title">{s.diet.title}</h2>
          </div>
          <ul className="checklist checklist--large">
            {s.diet.points.map((point) => (
              <li key={point}>
                <CircleCheck size={20} aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="remote" className="section section--sand" aria-labelledby="remote-title">
        <div className="container">
          <div className="section__head">
            <h2 id="remote-title">{s.remote.title}</h2>
            <p className="section__intro">{s.remote.intro}</p>
          </div>
          <ol className="cards cards--numbered">
            {s.remote.areas.map((area) => (
              <li key={area.title} className="card">
                <h3 className="card__title">{area.title}</h3>
                <p>{area.text}</p>
              </li>
            ))}
          </ol>
          <p className="section__intro">{s.remote.visits}</p>
          <Link href={`/${lang}/about#experts`} className="text-link">
            {s.remote.expertsLink}
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <ContactBand id="services-cta-title" title={visit.title} text={visit.intro} message={common.whatsappMessage} common={common} />
    </>
  );
}
