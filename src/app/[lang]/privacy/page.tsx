import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { business } from "@/data/business";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { mailHref, mobileTelHref, telHref } from "@/lib/links";
import { pageAlternates, pageOpenGraph } from "@/lib/site";

type PageParams = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { meta } = getDictionary(lang);
  return {
    title: meta.privacyTitle,
    description: meta.privacyDescription,
    alternates: pageAlternates(lang, "/privacy"),
    openGraph: pageOpenGraph(lang, "/privacy", meta.privacyTitle, meta.privacyDescription),
  };
}

export default async function PrivacyPage({ params }: PageParams) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const { privacy, visit } = getDictionary(lang);
  const { address, phones, email } = business;

  return (
    <article className="section prose-page">
      <div className="container prose">
        <h1>{privacy.title}</h1>
        <p className="muted">{privacy.updated}</p>

        <h2>{privacy.ownerTitle}</h2>
        <p>{privacy.ownerText}</p>
        <address>
          {address.street}, {address.unit}, {address.postalCode} {address.city}
          <br />
          {visit.phoneLabel}: <a href={telHref}>{phones.landline.display}</a>
          <br />
          {visit.mobileLabel}: <a href={mobileTelHref}>{phones.mobile.display}</a>
          <br />
          {visit.emailLabel}: <a href={mailHref}>{email}</a>
        </address>

        {privacy.sections.map((section) => (
          <section key={section.title}>
            <h2>{section.title}</h2>
            <p>{section.text}</p>
          </section>
        ))}
      </div>
    </article>
  );
}
