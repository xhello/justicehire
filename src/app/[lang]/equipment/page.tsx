import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { MessageCircle, ScanLine } from "lucide-react";
import { ContactBand } from "@/components/contact-band";
import { ExtLink } from "@/components/ext-link";
import { equipmentPhotos } from "@/data/photos";
import { isLocale } from "@/i18n/config";
import { getDictionary, type Dictionary } from "@/i18n/get-dictionary";
import { whatsappHref } from "@/lib/links";
import { pageAlternates, pageOpenGraph } from "@/lib/site";

type PageParams = { params: Promise<{ lang: string }> };
type Item = Dictionary["equipment"]["items"][number];

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { meta } = getDictionary(lang);
  return {
    title: meta.equipmentTitle,
    description: meta.equipmentDescription,
    alternates: pageAlternates(lang, "/equipment"),
    openGraph: pageOpenGraph(lang, "/equipment", meta.equipmentTitle, meta.equipmentDescription),
  };
}

function Product({ item, common }: { item: Item; common: Dictionary["common"] }) {
  const photo = equipmentPhotos[item.key];
  return (
    <li id={item.key} className="product">
      <div className="product__media">
        {photo ? (
          // The name is right below, so the photo needs no text of its own.
          <Image src={photo} alt="" sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 90vw" />
        ) : (
          // tcmsalud.com's photo of this unit shows a body chart on its screen, so it is left out.
          <span className="product__placeholder">
            <ScanLine size={56} aria-hidden="true" />
          </span>
        )}
      </div>
      <div className="product__body">
        <h3 className="product__name">{item.name}</h3>
        {item.specs.length > 0 ? (
          <dl className="specs">
            {item.specs.map((spec) => (
              <div key={spec.label}>
                <dt>{spec.label}</dt>
                <dd>{spec.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
        <ExtLink
          href={whatsappHref(`${common.equipmentMessage} ${item.name}`)}
          newTabLabel={common.opensInNewTab}
          className="text-link product__ask"
        >
          <MessageCircle size={18} aria-hidden="true" />
          {common.askInfo}
        </ExtLink>
      </div>
    </li>
  );
}

export default async function EquipmentPage({ params }: PageParams) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const { equipment: e, common, visit } = getDictionary(lang);

  return (
    <>
      <section className="page-hero" aria-labelledby="equipment-page-title">
        <div className="container page-hero__inner">
          <p className="eyebrow eyebrow--light">{e.eyebrow}</p>
          <h1 id="equipment-page-title">{e.title}</h1>
          <p className="page-hero__lead">{e.lead}</p>
        </div>
      </section>

      <section className="section" aria-labelledby="core-title">
        <div className="container">
          <div className="section__head">
            <h2 id="core-title">{e.coreTitle}</h2>
          </div>
          <ul className="product-grid">
            {e.items.map((item) => (
              <Product key={item.key} item={item} common={common} />
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--sand" aria-labelledby="aux-title">
        <div className="container">
          <div className="section__head">
            <h2 id="aux-title">{e.auxTitle}</h2>
          </div>
          <ul className="product-grid">
            {e.auxItems.map((item) => (
              <Product key={item.key} item={item} common={common} />
            ))}
          </ul>
        </div>
      </section>

      <ContactBand id="equipment-cta-title" title={visit.title} text={visit.intro} message={common.whatsappMessage} common={common} />
    </>
  );
}
