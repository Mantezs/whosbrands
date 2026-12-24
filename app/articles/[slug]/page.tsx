import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, CtaBox } from "../../components/Subpage";
import Tilt from "../../components/Tilt";
import { ARTICLES, getArticle, type Block } from "../../lib/articles";
import { getWork } from "../../lib/work";
import { SITE_URL } from "../../lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const article = getArticle((await params).slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: `/articles/${article.slug}` },
    openGraph: { title: article.title, description: article.description, type: "article", publishedTime: article.published },
  };
}

const renderBlock = (block: Block, i: number) => {
  switch (block.type) {
    case "h2":
      return <h2 key={i} className="h2">{block.text}</h2>;
    case "p":
      return <p key={i}>{block.text}</p>;
    case "ul":
    case "ol": {
      const List = block.type;
      return <List key={i}>{block.items.map((item) => <li key={item}>{item}</li>)}</List>;
    }
    case "tip":
      return <p key={i} className="tip">{block.text}</p>;
  }
};

const formatDate = (d: string) =>
  new Date(d).toLocaleDateString("th-TH", { year: "numeric", month: "long", day: "numeric" });

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const article = getArticle((await params).slug);
  if (!article) notFound();

  const url = `${SITE_URL}/articles/${article.slug}`;
  const related = (article.related ?? []).map(getWork).filter((w) => w !== undefined);
  const others = ARTICLES.filter((a) => a.slug !== article.slug);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: article.title,
      description: article.description,
      datePublished: article.published,
      dateModified: article.published,
      inLanguage: "th",
      mainEntityOfPage: url,
      author: { "@type": "Organization", name: "Whosbrand", url: SITE_URL },
      publisher: { "@id": `${SITE_URL}/#business` },
      image: `${SITE_URL}/og-image.jpg`,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "หน้าแรก", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "บทความ", item: `${SITE_URL}/articles` },
        { "@type": "ListItem", position: 3, name: article.title, item: url },
      ],
    },
  ];

  return (
    <article className="doc">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Breadcrumbs items={[{ name: "หน้าแรก", href: "/" }, { name: "บทความ", href: "/articles" }, { name: article.title }]} />
      <h1 className="h1">{article.title}</h1>
      <p className="label muted byline">
        โดยทีม Whosbrand · {formatDate(article.published)} · อ่าน {article.readMinutes} นาที
      </p>

      <div className="prose">{article.body.map(renderBlock)}</div>

      {related.length > 0 && (
        <section>
          <div className="sec-bar label"><h2>(ตัวอย่างชื่อแบรนด์ที่เราคิด)</h2></div>
          <div className="works three">
            {related.map((w) => (
              <Link key={w.slug} href={`/work/${w.slug}`} className="work in" data-cursor="The story">
                <Tilt className="cover">
                  <img src={w.img} alt={`${w.name} — ตั้งชื่อแบรนด์${w.categoryTh}`} loading="lazy" />
                </Tilt>
                <h3 className="h3"><span className="liquid">{w.name}</span></h3>
                <p className="muted">{w.categoryTh}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <CtaBox />

      <section className="about">
        <h2 className="h3">บทความอื่นๆ</h2>
        <ul className="links">
          {others.map((a) => <li key={a.slug}><Link href={`/articles/${a.slug}`}>{a.title} →</Link></li>)}
        </ul>
      </section>
    </article>
  );
}
