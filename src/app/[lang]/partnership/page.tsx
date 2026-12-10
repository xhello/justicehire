import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CircleCheck, MessageCircle } from "lucide-react";
import { ContactBand } from "@/components/contact-band";
import { ExtLink } from "@/components/ext-link";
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
    title: meta.partnershipTitle,
    description: meta.partnershipDescription,
    alternates: pageAlternates(lang, "/partnership"),
    openGraph: pageOpenGraph(lang, "/partnership", meta.partnershipTitle, meta.partnershipDescription),
  };
}

export default async function PartnershipPage({ params }: PageParams) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const { partnership: p, common } = getDictionary(lang);

  return (
    <>
      <section className="page-hero" aria-labelledby="partnership-page-title">
        <div className="container page-hero__inner">
          <p className="eyebrow eyebrow--light">{p.eyebrow}</p>
          <h1 id="partnership-page-title">{p.title}</h1>
          <p className="page-hero__lead">{p.lead}</p>
          <ExtLink
            href={whatsappHref(common.partnershipMessage)}
            newTabLabel={common.opensInNewTab}
            className="button button--gold button--lg"
          >
            <MessageCircle size={20} aria-hidden="true" />
            {common.whatsapp}
          </ExtLink>
        </div>
      </section>

      <section className="section" aria-labelledby="home-models-title">
        <div className="container">
          <div className="section__head">
            <h2 id="home-models-title">{p.homeTitle}</h2>
          </div>
          <ol className="cards cards--numbered cards--two">
            {p.homeModels.map((model) => (
              <li key={model.title} className="card">
                <h3 className="card__title">{model.title}</h3>
                <p>{model.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--sand" aria-labelledby="business-models-title">
        <div className="container">
          <div className="section__head">
            <h2 id="business-models-title">{p.businessTitle}</h2>
          </div>
          <ol className="cards cards--numbered cards--two">
            {p.businessModels.map((model) => (
              <li key={model.title} className="card">
                <h3 className="card__title">{model.title}</h3>
                <p>{model.text}</p>
              </li>
            ))}
          </ol>
          <p className="section__intro">{p.businessMore}</p>
        </div>
      </section>

      <section className="section" aria-labelledby="partner-services-title">
        <div className="container">
          <div className="section__head">
            <h2 id="partner-services-title">{p.servicesTitle}</h2>
          </div>
          <ul className="checklist checklist--large">
            {p.services.map((text) => (
              <li key={text}>
                <CircleCheck size={20} aria-hidden="true" />
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactBand id="partnership-cta-title" title={p.ctaTitle} text={p.ctaText} message={common.partnershipMessage} common={common} />
    </>
  );
}
