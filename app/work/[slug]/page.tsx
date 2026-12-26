import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { Breadcrumbs, CtaBox } from "../../components/Subpage";
import Tilt from "../../components/Tilt";
import { WORKS, getWork } from "../../lib/work";
import { getArticles } from "../../lib/articles";
import { SITE_URL } from "../../lib/site";

// Articles made with a reel appear by themselves at their release time.
export const revalidate = 300;

export const dynamicParams = false;

export function generateStaticParams() {
  return WORKS.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const work = getWork((await params).slug);
  if (!work) return {};
  const title = `${work.name} — ตัวอย่างงาน${work.keywordTh}`;
  return {
    title,
    description: `ที่มาของชื่อแบรนด์ ${work.name} (${work.categoryTh}) ${work.ideaTh.slice(0, 110)}…`,
    alternates: { canonical: `/work/${work.slug}` },
    openGraph: { title, images: [{ url: work.img }], type: "article" },
  };
}

export default async function WorkPage({ params }: { params: Promise<{ slug: string }> }) {
  const work = getWork((await params).slug);
  if (!work) notFound();

  const others = WORKS.filter((w) => w.slug !== work.slug).slice(0, 3);
  const articles = getArticles().filter((a) => a.related?.includes(work.slug));
  const url = `${SITE_URL}/work/${work.slug}`;
  const imageUrl = work.img.startsWith("http") ? work.img : `${SITE_URL}${work.img}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      name: work.name,
      headline: `${work.name} — ${work.keywordTh}`,
      description: work.ideaTh,
      image: imageUrl,
      url,
      inLanguage: "th",
      creator: { "@id": `${SITE_URL}/#business` },
      genre: work.category,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "หน้าแรก", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "ผลงาน", item: `${SITE_URL}/#work` },
        { "@type": "ListItem", position: 3, name: work.name, item: url },
      ],
    },
  ];

  return (
    <article className="doc">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Breadcrumbs items={[{ name: "หน้าแรก", href: "/" }, { name: "ผลงาน", href: "/#work" }, { name: work.name }]} />
      <h1 className="disp">{work.name}</h1>
      <p className="lede">ตัวอย่างงาน{work.keywordTh} โดย Whosbrand</p>

      <div className="doc-cover">
        <Tilt className="cover" max={7}>
          <img src={work.img} alt={`${work.name} — ตัวอย่างงานตั้งชื่อแบรนด์${work.categoryTh} โดย Whosbrand`} />
          <span className="cover-tag label">{work.tag}</span>
        </Tilt>
        <div className="info label muted">
          <span>{work.category}</span>
          <span>{work.categoryTh}</span>
        </div>
      </div>

      <p className="h2 quote">“{work.story}”</p>

      <section className="about">
        <h2 className="h3">โจทย์ของแบรนด์</h2>
        <p>{work.overviewTh}</p>
      </section>
      <section className="about">
        <h2 className="h3">ที่มาของชื่อ {work.name}</h2>
        <p>{work.ideaTh}</p>
      </section>
      <section className="about">
        <h2 className="h3">ทำไมชื่อนี้ได้ผล</h2>
        <ul className="checks">
          {work.whyTh.map((w) => <li key={w}><Check size={18} />{w}</li>)}
        </ul>
      </section>

      {articles.length > 0 && (
        <section className="about">
          <h2 className="h3">บทความที่เกี่ยวข้อง</h2>
          <ul className="links">
            {articles.map((a) => <li key={a.slug}><Link href={`/articles/${a.slug}`}>{a.title} →</Link></li>)}
          </ul>
        </section>
      )}

      <CtaBox />

      <section>
        <div className="sec-bar label"><h2>(More names we’ve made)</h2><Link href="/#work">ผลงานทั้งหมด →</Link></div>
        <div className="works three">
          {others.map((o) => (
            <Link key={o.slug} href={`/work/${o.slug}`} className="work in" data-cursor="The story">
              <Tilt className="cover">
                <img src={o.img} alt={`${o.name} — ตั้งชื่อแบรนด์${o.categoryTh}`} loading="lazy" />
              </Tilt>
              <h3 className="h3"><span className="liquid">{o.name}</span></h3>
              <p className="muted">{o.categoryTh}</p>
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
