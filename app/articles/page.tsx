import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SubpageShell, { Breadcrumbs, CtaBox } from "../components/SubpageShell";
import { ARTICLES } from "../lib/articles";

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
    <SubpageShell>
      <div className="max-w-3xl mx-auto px-6 md:px-10 py-12 md:py-16">
        <Breadcrumbs items={[{ name: "หน้าแรก", href: "/" }, { name: "บทความ" }]} />
        <h1 className="thai" style={{ color: "var(--red)", fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 700, lineHeight: 1.15 }}>
          บทความเรื่องการตั้งชื่อแบรนด์
        </h1>
        <p className="thai mt-3 text-lg" style={{ color: "var(--red-dark)", fontWeight: 400 }}>
          แนวคิดและเคล็ดลับจากทีมคิดชื่อแบรนด์ Whosbrand
        </p>

        <div className="mt-10 space-y-5">
          {ARTICLES.map((a) => (
            <Link
              key={a.slug}
              href={`/articles/${a.slug}`}
              className="group block p-7 md:p-8 rounded-3xl transition-transform hover:scale-[1.01]"
              style={{ backgroundColor: "var(--cream)", border: "1.5px solid rgba(232, 53, 63, 0.12)" }}
            >
              <p className="thai text-xs opacity-60" style={{ fontWeight: 400 }}>
                {formatDate(a.published)} · อ่าน {a.readMinutes} นาที
              </p>
              <h2 className="thai mt-2 text-xl md:text-2xl" style={{ color: "var(--red)", fontWeight: 700, lineHeight: 1.3 }}>
                {a.title}
              </h2>
              <p className="thai mt-2 text-base leading-relaxed" style={{ fontWeight: 400 }}>
                {a.description}
              </p>
              <span className="thai mt-4 inline-flex items-center gap-1 text-sm font-semibold" style={{ color: "var(--red-dark)" }}>
                อ่านต่อ <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>

        <CtaBox />
      </div>
    </SubpageShell>
  );
}
