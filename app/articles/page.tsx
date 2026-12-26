import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, CtaBox } from "../components/Subpage";
import { getArticles } from "../lib/articles";

// Articles made with a reel appear by themselves at their release time.
export const revalidate = 300;

export const metadata: Metadata = {
  title: "บทความเรื่องการตั้งชื่อแบรนด์และสร้างแบรนด์",
  description:
    "รวมบทความวิธีตั้งชื่อแบรนด์ เช็กชื่อแบรนด์ซ้ำ และเลือกภาษาของชื่อแบรนด์ จากทีมคิดชื่อแบรนด์ Whosbrand",
  alternates: { canonical: "/articles" },
};

const formatDate = (d: string) =>
  new Date(d).toLocaleDateString("th-TH", { year: "numeric", month: "long", day: "numeric" });

export default function ArticlesIndex() {
  return (
    <div className="doc">
      <Breadcrumbs items={[{ name: "หน้าแรก", href: "/" }, { name: "บทความ" }]} />
      <h1 className="h1">บทความเรื่องการตั้งชื่อแบรนด์</h1>
      <p className="lede">แนวคิดและเคล็ดลับจากทีมคิดชื่อแบรนด์ Whosbrand</p>
      <ul className="posts">
        {getArticles().map((a) => (
          <li key={a.slug}>
            <Link href={`/articles/${a.slug}`} data-cursor="Read">
              {a.thumb && <img className="thumb" src={a.thumb} alt="" width={800} height={500} loading="lazy" />}
              <div>
                <p className="label muted">{formatDate(a.published)} · อ่าน {a.readMinutes} นาที</p>
                <h2 className="h3"><span className="liquid">{a.title}</span></h2>
              </div>
              <p className="muted">{a.description}</p>
              <span className="arrow">→</span>
            </Link>
          </li>
        ))}
      </ul>
      <CtaBox />
    </div>
  );
}
