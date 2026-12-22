import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SubpageShell, { Breadcrumbs, CtaBox } from "../../components/SubpageShell";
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
      return (
        <h2 key={i} className="text-2xl md:text-3xl mt-10 mb-3" style={{ color: "var(--red)", fontWeight: 700, lineHeight: 1.3 }}>
          {block.text}
        </h2>
      );
    case "p":
      return <p key={i} className="text-base md:text-lg leading-relaxed mb-4">{block.text}</p>;
    case "ul":
    case "ol": {
      const List = block.type;
      return (
        <List key={i} className={`${block.type === "ol" ? "list-decimal" : "list-disc"} pl-6 space-y-2 mb-4 text-base md:text-lg leading-relaxed`}>
          {block.items.map((item) => <li key={item}>{item}</li>)}
        </List>
      );
    }
    case "tip":
      return (
        <p
          key={i}
          className="my-6 p-5 rounded-2xl text-base leading-relaxed"
          style={{ backgroundColor: "var(--cream)", borderLeft: "4px solid var(--red)" }}
        >
          {block.text}
        </p>
      );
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
    <SubpageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="max-w-3xl mx-auto px-6 md:px-10 py-12 md:py-16">
        <Breadcrumbs items={[{ name: "หน้าแรก", href: "/" }, { name: "บทความ", href: "/articles" }, { name: article.title }]} />
        <h1 className="thai" style={{ color: "var(--red)", fontSize: "clamp(30px, 5vw, 48px)", fontWeight: 700, lineHeight: 1.2 }}>
          {article.title}
        </h1>
        <p className="thai mt-4 text-sm opacity-70" style={{ fontWeight: 400 }}>
          โดยทีม Whosbrand · {formatDate(article.published)} · อ่าน {article.readMinutes} นาที
        </p>

        <div className="thai mt-8" style={{ fontWeight: 400 }}>
          {article.body.map(renderBlock)}
        </div>

        {related.length > 0 && (
          <section className="mt-12">
            <h2 className="thai text-xl mb-4" style={{ color: "var(--red-dark)", fontWeight: 700 }}>
              ตัวอย่างชื่อแบรนด์ที่เราคิด
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {related.map((w) => (
                <Link
                  key={w.slug}
                  href={`/work/${w.slug}`}
                  className="block p-5 rounded-2xl transition-transform hover:scale-[1.02]"
                  style={{ backgroundColor: "var(--cream)", border: "1.5px solid rgba(232, 53, 63, 0.12)" }}
                >
                  <p className="display text-lg" style={{ color: "var(--red)" }}>{w.name}</p>
                  <p className="thai text-sm opacity-70">{w.categoryTh}</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        <CtaBox />

        <section className="mt-14">
          <h2 className="thai text-xl mb-4" style={{ color: "var(--red-dark)", fontWeight: 700 }}>
            บทความอื่นๆ
          </h2>
          <ul className="space-y-2">
            {others.map((a) => (
              <li key={a.slug}>
                <Link href={`/articles/${a.slug}`} className="thai font-semibold hover:underline underline-offset-4" style={{ color: "var(--red)" }}>
                  {a.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </SubpageShell>
  );
}
