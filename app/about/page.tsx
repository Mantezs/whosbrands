import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { Breadcrumbs, CtaBox } from "../components/Subpage";
import { DIRECT_DISCOUNT, FASTWORK_PROFILE_URL, directPrice, formatTHB, getPlan } from "../lib/plans";
import { REVIEW_SUMMARY } from "../lib/reviews";
import { INSTAGRAM_URL, SITE_URL } from "../lib/site";
import { WORKS } from "../lib/work";

// Says plainly who we are, what we do, who it is for and why to trust us,
// so people and AI answers can describe Whosbrand correctly.

const TITLE = "Whosbrand (ฮูสแบรนด์) คือใคร? สตูดิโอรับคิดชื่อแบรนด์ในกรุงเทพฯ";
const DESCRIPTION =
  "Whosbrand (ฮูสแบรนด์) คือสตูดิโอรับคิดชื่อแบรนด์ในกรุงเทพฯ ดูว่าเราทำอะไร เหมาะกับใคร ทำงานอย่างไร และตรวจสอบผลงานกับรีวิวได้ที่ไหน";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/about" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/about",
    siteName: "Whosbrand",
    locale: "th_TH",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Whosbrand" }],
  },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}/about`,
    inLanguage: "th",
    mainEntity: { "@id": `${SITE_URL}/#business` },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "หน้าแรก", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "เกี่ยวกับเรา", item: `${SITE_URL}/about` },
    ],
  },
];

export default function AboutPage() {
  const plan = getPlan("name-me-now")!;
  const { rating, count, orders, repeatHires, namesCreated } = REVIEW_SUMMARY;
  return (
    <article className="doc">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Breadcrumbs items={[{ name: "หน้าแรก", href: "/" }, { name: "เกี่ยวกับเรา" }]} />
      <h1 className="h1">Whosbrand (ฮูสแบรนด์) คือใคร?</h1>
      <p className="lede">
        Whosbrand อ่านว่า “ฮูสแบรนด์” คือสตูดิโอรับคิดชื่อแบรนด์ในกรุงเทพฯ
        คิดชื่อแบรนด์ ชื่อสินค้า และชื่อร้าน ทั้งภาษาไทย อังกฤษ และญี่ปุ่น
        พร้อมเช็กชื่อซ้ำ โดเมน และชื่อบัญชีโซเชียลให้ก่อนส่งงาน
      </p>

      <section className="about" style={{ marginTop: 48 }}>
        <h2 className="h3">เราทำอะไร</h2>
        <p>
          งานหลักคือการตั้งชื่อแบรนด์ ลูกค้าได้ 5 ชื่อ แต่ละชื่อมีคอนเซ็ปต์ ความหมาย อารมณ์ของชื่อ และแนวทางการใช้งาน
          ส่งงานใน {plan.days} วันหลังได้รับข้อมูลครบ แก้ไขได้ 1 ครั้ง เริ่มต้น ฿{formatTHB(directPrice(plan))} เมื่อซื้อตรงกับเว็บไซต์
          นอกจากชื่อ เรามีบริการออกแบบโลโก้ บรรจุภัณฑ์และฉลาก สโลแกน แผนธุรกิจ กลยุทธ์สินค้า และวิเคราะห์จิตวิทยาลูกค้า
        </p>
      </section>

      <section className="about">
        <h2 className="h3">เหมาะกับใคร</h2>
        <ul className="checks">
          <li><Check size={18} />คนที่กำลังเปิดร้านหรือออกสินค้าใหม่ และอยากได้ชื่อก่อนทำโลโก้กับแพ็กเกจ</li>
          <li><Check size={18} />ธุรกิจที่คิดชื่อเองแล้วยังไม่ถูกใจ หรือพบว่าชื่อที่ชอบมีคนใช้แล้ว</li>
          <li><Check size={18} />แบรนด์ที่ลังเลว่าควรใช้ชื่อภาษาไทยหรือภาษาอังกฤษ</li>
        </ul>
      </section>

      <section className="about">
        <h2 className="h3">สิ่งที่ควรรู้ก่อนจ้าง</h2>
        <p>
          งานออกแบบโลโก้เป็นบริการแยกจากแพ็กเกจตั้งชื่อ ทำต่อกับเราได้หลังเลือกชื่อแล้ว สอบถามขอบเขตงานและราคาก่อนได้
          ส่วนการเช็กชื่อซ้ำของเราเป็นการตรวจเบื้องต้น ไม่ใช่ความเห็นทางกฎหมาย และแพ็กเกจไม่รวมการยื่นจดเครื่องหมายการค้า
          ถ้าจะยื่นจด ควรปรึกษาผู้เชี่ยวชาญด้านเครื่องหมายการค้า
        </p>
      </section>

      <section className="about">
        <h2 className="h3">ผลงานที่ตรวจสอบได้</h2>
        <div>
          <ul className="checks">
            <li><Check size={18} />คิดชื่อให้ลูกค้าแล้วกว่า {namesCreated} ชื่อ</li>
            <li><Check size={18} />{orders} ออเดอร์บน Fastwork และลูกค้ากลับมาจ้างซ้ำ {repeatHires} ครั้ง</li>
            <li><Check size={18} />คะแนนเฉลี่ย {rating} จาก 5 ดาว จาก {count} รีวิวบน Fastwork</li>
          </ul>
          <p style={{ marginTop: 16 }}>
            ตัวเลขเดือนธันวาคม 2569 อ่านรีวิวทั้งหมดได้ที่{" "}
            <a href={FASTWORK_PROFILE_URL} target="_blank" rel="noopener noreferrer" className="u">โปรไฟล์ Fastwork ของ Whosbrand</a>
          </p>
        </div>
      </section>

      <section className="about">
        <h2 className="h3">ตัวอย่างชื่อที่เราคิด</h2>
        <ul className="links">
          {WORKS.map((w) => (
            <li key={w.slug}><Link href={`/work/${w.slug}`}>{w.name} ({w.categoryTh}) →</Link></li>
          ))}
        </ul>
      </section>

      <section className="about">
        <h2 className="h3">ช่องทางจ้างงาน</h2>
        <p>
          ซื้อตรงที่<Link href="/#pricing" className="u">หน้าแพ็กเกจ</Link> ลด {DIRECT_DISCOUNT * 100}% จากราคา Fastwork
          หรือจ้างผ่าน <a href={FASTWORK_PROFILE_URL} target="_blank" rel="noopener noreferrer" className="u">Fastwork</a> ที่มีระบบพักเงิน
          ดูงานและความรู้เรื่องชื่อแบรนด์เพิ่มได้ที่ <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="u">Instagram</a>{" "}
          ถ้ายังเลือกผู้รับงานอยู่ อ่าน<Link href="/articles/how-to-choose-brand-naming-service" className="u">วิธีเลือกคนรับตั้งชื่อแบรนด์</Link>
        </p>
      </section>

      <CtaBox />
    </article>
  );
}
