import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import SubpageShell, { Breadcrumbs, CtaBox } from "../../components/SubpageShell";
import { WORKS, getWork } from "../../lib/work";
import { ARTICLES } from "../../lib/articles";
import { SITE_URL } from "../../lib/site";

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
  const articles = ARTICLES.filter((a) => a.related?.includes(work.slug));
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
    <SubpageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="max-w-3xl mx-auto px-6 md:px-10 py-12 md:py-16">
        <Breadcrumbs items={[{ name: "หน้าแรก", href: "/" }, { name: "ผลงาน", href: "/#work" }, { name: work.name }]} />

        <p className="text-xs font-semibold tracking-widest uppercase" style={{ color: "var(--red-dark)" }}>
          {work.category} · <span className="thai">{work.categoryTh}</span>
        </p>
        <h1 className="display mt-3" style={{ color: "var(--red)", fontSize: "clamp(44px, 8vw, 88px)" }}>
          {work.name}
        </h1>
        <p className="thai mt-3 text-lg" style={{ color: "var(--red-dark)" }}>
          ตัวอย่างงาน{work.keywordTh} โดย Whosbrand
        </p>

        <div
          className="mt-8 overflow-hidden rounded-3xl"
          style={{ aspectRatio: "16 / 10", backgroundColor: "var(--pink-deep)", boxShadow: "0 18px 48px rgba(184, 21, 31, 0.12)" }}
        >
          <img
            src={work.img}
            alt={`${work.name} — ตัวอย่างงานตั้งชื่อแบรนด์${work.categoryTh} โดย Whosbrand`}
            className="w-full h-full object-cover"
          />
        </div>

        <p className="serif mt-6 text-xl md:text-2xl" style={{ color: "var(--red)" }}>
          “{work.story}”
        </p>

        <div className="thai mt-10 space-y-10" style={{ fontWeight: 400 }}>
          <section>
            <h2 className="text-2xl md:text-3xl mb-3" style={{ color: "var(--red)", fontWeight: 700 }}>
              โจทย์ของแบรนด์
            </h2>
            <p className="text-base md:text-lg leading-relaxed">{work.overviewTh}</p>
          </section>

          <section>
            <h2 className="text-2xl md:text-3xl mb-3" style={{ color: "var(--red)", fontWeight: 700 }}>
              ที่มาของชื่อ {work.name}
            </h2>
            <p className="text-base md:text-lg leading-relaxed">{work.ideaTh}</p>
          </section>

          <section>
            <h2 className="text-2xl md:text-3xl mb-4" style={{ color: "var(--red)", fontWeight: 700 }}>
              ทำไมชื่อนี้ได้ผล
            </h2>
            <ul className="space-y-3">
              {work.whyTh.map((w) => (
                <li key={w} className="flex items-start gap-3 text-base md:text-lg">
                  <Check size={20} className="shrink-0 mt-1" style={{ color: "var(--red)" }} />
                  <span>{w}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {articles.length > 0 && (
          <section className="mt-14">
            <h2 className="thai text-xl mb-4" style={{ color: "var(--red-dark)", fontWeight: 700 }}>
              บทความที่เกี่ยวข้อง
            </h2>
            <ul className="space-y-2">
              {articles.map((a) => (
                <li key={a.slug}>
                  <Link href={`/articles/${a.slug}`} className="thai inline-flex items-center gap-1 font-semibold hover:underline underline-offset-4" style={{ color: "var(--red)" }}>
                    {a.title} <ArrowUpRight size={14} />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <CtaBox />

        <section className="mt-16">
          <h2 className="display text-2xl md:text-3xl mb-6" style={{ color: "var(--red)" }}>
            More names we&apos;ve made
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {others.map((o) => (
              <Link key={o.slug} href={`/work/${o.slug}`} className="group block">
                <div className="overflow-hidden rounded-2xl" style={{ aspectRatio: "16 / 10", backgroundColor: "var(--pink-deep)" }}>
                  <img
                    src={o.img}
                    alt={`${o.name} — ตั้งชื่อแบรนด์${o.categoryTh}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <p className="display mt-3 text-lg" style={{ color: "var(--red)" }}>{o.name}</p>
                <p className="thai text-sm opacity-70">{o.categoryTh}</p>
              </Link>
            ))}
          </div>
        </section>
      </article>
    </SubpageShell>
  );
}
