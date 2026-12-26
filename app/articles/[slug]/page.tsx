import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, CtaBox } from "../../components/Subpage";
import Tilt from "../../components/Tilt";
import { getArticle, getArticles, type Block } from "../../lib/articles";
import { getWork } from "../../lib/work";
import { INSTAGRAM_URL, SITE_URL } from "../../lib/site";

// Articles made with a reel appear by themselves at their release time, so slugs
// that are not released yet must be checked again and not fixed at build time.
export const revalidate = 300;

export function generateStaticParams() {
  return getArticles().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const article = getArticle((await params).slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: `/articles/${article.slug}` },
    openGraph: {
      title: article.title,
      description: article.description,
      type: "article",
      url: `/articles/${article.slug}`,
      siteName: "Whosbrand",
      locale: "th_TH",
      publishedTime: article.releaseAt ?? article.published,
      modifiedTime: article.updated,
      images: [{ url: article.og ?? "/og-image.jpg", width: 1200, height: 630, alt: article.title }],
    },
    twitter: { card: "summary_large_image", title: article.title, description: article.description, images: [article.og ?? "/og-image.jpg"] },
  };
}

// Turns [words](url) into links. A link to an article that isn't released yet stays plain text.
const rich = (text: string) =>
  text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!link) return part;
    const [, words, href] = link;
    if (href.startsWith("http")) return <a key={i} href={href} target="_blank" rel="noopener noreferrer" className="u">{words}</a>;
    if (href.startsWith("/articles/") && !getArticle(href.slice("/articles/".length))) return words;
    return <Link key={i} href={href} className="u">{words}</Link>;
  });

const renderBlock = (block: Block, i: number) => {
  switch (block.type) {
    case "h2":
      return <h2 key={i} className="h2">{block.text}</h2>;
    case "p":
      return <p key={i}>{rich(block.text)}</p>;
    case "ul":
    case "ol": {
      const List = block.type;
      return <List key={i}>{block.items.map((item) => <li key={item}>{rich(item)}</li>)}</List>;
    }
    case "tip":
      return <p key={i} className="tip">{rich(block.text)}</p>;
  }
};

const formatDate = (d: string) =>
  new Date(d).toLocaleDateString("th-TH", { year: "numeric", month: "long", day: "numeric" });

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const article = getArticle((await params).slug);
  if (!article) notFound();

  const url = `${SITE_URL}/articles/${article.slug}`;
  const related = (article.related ?? []).map(getWork).filter((w) => w !== undefined);
  const others = getArticles().filter((a) => a.slug !== article.slug).slice(0, 6);
  const { video, sources, answer, faq } = article;

  const jsonLd: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: article.title,
      description: article.description,
      datePublished: article.releaseAt ?? article.published,
      dateModified: article.updated ?? article.published,
      inLanguage: "th",
      mainEntityOfPage: url,
      author: { "@type": "Organization", "@id": `${SITE_URL}/#business`, name: "Whosbrand", url: SITE_URL },
      publisher: { "@id": `${SITE_URL}/#business` },
      image: `${SITE_URL}${article.og ?? "/og-image.jpg"}`,
      ...(answer && { abstract: answer }),
      ...(sources && { citation: sources.map((c) => ({ "@type": "ScholarlyArticle", name: c.text, url: c.url })) }),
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

  if (faq) {
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    });
  }
  if (video) {
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "VideoObject",
      name: article.title,
      description: article.description,
      thumbnailUrl: `${SITE_URL}${video.poster}`,
      uploadDate: article.releaseAt ?? article.published,
      duration: `PT${Math.round(video.seconds)}S`,
      contentUrl: video.src,
      inLanguage: "th",
    });
  }

  return (
    <article className="doc">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Breadcrumbs items={[{ name: "หน้าแรก", href: "/" }, { name: "บทความ", href: "/articles" }, { name: article.title }]} />
      <h1 className="h1">{article.title}</h1>
      <p className="label muted byline">
        โดยทีม Whosbrand · {formatDate(article.published)} · อ่าน {article.readMinutes} นาที
      </p>

      <div className={video ? "with-video" : undefined}>
      {answer && <p className="answer"><b>คำตอบสั้นๆ</b>{answer}</p>}

      {video && (
        <figure className="reel-video">
          <video controls playsInline preload="none" poster={video.poster} width={1080} height={1920} aria-label={article.title}>
            <source src={video.src} type="video/mp4" />
          </video>
          <figcaption className="label muted">
            วิดีโอสรุป {Math.round(video.seconds)} วินาที มีเสียงบรรยาย ·{" "}
            <a href={video.instagram ?? INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="u">ดูบน Instagram ↗</a>
          </figcaption>
        </figure>
      )}

      <div className="prose">
        {article.body.map(renderBlock)}
        {faq && (
          <>
            <h2 className="h2">คำถามที่พบบ่อย</h2>
            {faq.map((f) => (
              <div key={f.q}>
                <h3 className="h3">{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </>
        )}
        {sources && (
          <>
            <h2 className="h3">อ้างอิง</h2>
            <ul>
              {sources.map((s) => (
                <li key={s.text}>
                  {s.url ? <a href={s.url} target="_blank" rel="noopener noreferrer" className="u">{s.text}</a> : s.text}
                </li>
              ))}
            </ul>
          </>
        )}
        <p className="label muted">นำข้อมูลจากบทความนี้ไปอ้างอิงได้ โดยใส่ลิงก์กลับมาที่หน้านี้</p>
      </div>
      </div>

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
        <ul className="more-posts">
          {others.map((a) => (
            <li key={a.slug}>
              <Link href={`/articles/${a.slug}`}>
                {a.thumb && <img className="thumb" src={a.thumb} alt="" width={800} height={500} loading="lazy" />}
                <span className="liquid">{a.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
