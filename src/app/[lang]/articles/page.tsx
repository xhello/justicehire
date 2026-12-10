import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { formatDate } from "@/lib/format";
import { pageAlternates, pageOpenGraph } from "@/lib/site";

type PageParams = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { meta } = getDictionary(lang);
  return {
    title: meta.articlesTitle,
    description: meta.articlesDescription,
    alternates: pageAlternates(lang, "/articles"),
    openGraph: pageOpenGraph(lang, "/articles", meta.articlesTitle, meta.articlesDescription),
  };
}

/** One point is a paragraph; several are a list, with any lead-in line ("For example:") kept above it. */
function Points({ points }: { points: string[] }) {
  if (points.length === 1) return <p>{points[0]}</p>;
  const leadIns = points.filter((point) => /[:：]$/.test(point));
  const items = points.filter((point) => !/[:：]$/.test(point));
  return (
    <>
      {leadIns.map((point) => (
        <p key={point}>{point}</p>
      ))}
      <ul>
        {items.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </>
  );
}

export default async function ArticlesPage({ params }: PageParams) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const { articles: a } = getDictionary(lang);

  return (
    <>
      <section className="page-hero" aria-labelledby="articles-page-title">
        <div className="container page-hero__inner">
          <p className="eyebrow eyebrow--light">{a.eyebrow}</p>
          <h1 id="articles-page-title">{a.title}</h1>
          <p className="page-hero__lead">{a.lead}</p>
        </div>
      </section>

      <nav className="toc" aria-label={a.tocLabel}>
        <div className="container">
          <ul className="toc__list">
            {a.items.map((article) => (
              <li key={article.id}>
                <a href={`#${article.id}`} className="toc__link">
                  {article.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <div className="section">
        <div className="container">
          {a.items.map((article) => (
            <article key={article.id} id={article.id} className="article" aria-labelledby={`${article.id}-title`}>
              <h2 id={`${article.id}-title`}>{article.title}</h2>
              <p className="article__date">
                <time dateTime={article.date}>{formatDate(article.date, lang)}</time>
              </p>
              <p className="article__intro">{article.intro}</p>
              {article.sections.map((section) => (
                <section key={section.heading} className="article__section">
                  <h3>{section.heading}</h3>
                  <Points points={section.points} />
                </section>
              ))}
              {article.closing ? <p className="article__closing">{article.closing}</p> : null}
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
