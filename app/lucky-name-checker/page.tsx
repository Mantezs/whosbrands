import type { Metadata } from "next";
import Link from "next/link";
import LuckyChecker from "../components/LuckyChecker";
import { Breadcrumbs, CtaBox } from "../components/Subpage";
import { DAYS, ROLES, VALUES, avoidLetters, showLetters } from "../lib/luckyName";
import { ALL_NUMBERS, TONES } from "../lib/luckyNumbers";
import { SITE_URL } from "../lib/site";

const TITLE = "ตรวจชื่อร้านมงคล ชื่อแบรนด์ ชื่อบริษัท ตามวันเกิด ฟรี | Whosbrand";
const DESCRIPTION =
  "ตรวจชื่อร้าน ชื่อแบรนด์ และชื่อบริษัทมงคลฟรี ดูอักษรกาลกิณีตามวันเกิด ผลรวมเลขศาสตร์ สีโลโก้มงคล และเทียบได้ 5 ชื่อ รองรับหุ้นส่วนหลายคน ไม่ต้องสมัคร";
const PATH = "/lucky-name-checker";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PATH,
    siteName: "Whosbrand",
    locale: "th_TH",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Whosbrand" }],
  },
};

const FAQ = [
  {
    q: "ชื่อร้านต้องดูวันเกิดของใคร?",
    a: "ตามความเชื่อมักดูจากวันเกิดของเจ้าของกิจการ ถ้ามีหุ้นส่วน ให้เลือกวันเกิดของทุกคนแล้วดูว่ามีอักษรกาลกิณีของใครอยู่ในชื่อบ้าง",
  },
  {
    q: "ชื่อมีอักษรกาลกิณี ต้องเปลี่ยนไหม?",
    a: "ไม่จำเป็นต้องเปลี่ยน เป็นเรื่องของความเชื่อและความสบายใจ ถ้าร้านเปิดมานานและลูกค้าจำชื่อได้แล้ว การเปลี่ยนชื่ออาจเสียมากกว่าได้ ถ้ายังไม่เปิดร้านและคุณถือเรื่องนี้ การเลี่ยงตั้งแต่แรกทำได้ง่ายกว่า",
  },
  {
    q: "ชื่อภาษาอังกฤษดูอักษรกาลกิณีได้ไหม?",
    a: "ได้ ตำราทักษาใช้กับตัวอักษรไทย เครื่องมือจึงเดาคำอ่านไทยให้ก่อน แล้วคุณแก้ให้ตรงกับที่ร้านอ่านจริงได้ ส่วนผลรวมเลขศาสตร์คำนวณจากตัวอักษรภาษาอังกฤษโดยตรง",
  },
  {
    q: "หุ้นส่วนเกิดคนละวัน ตั้งชื่อร้านยังไง?",
    a: "เลือกวันเกิดของทุกคนในเครื่องมือ แล้วดูช่องอักษรที่ไม่ชนกับใครเลย ใช้ตัวอักษรกลุ่มนั้นตั้งชื่อ ถ้าตัวเลือกน้อยเกินไป ให้ยึดวันเกิดของคนที่ถือเรื่องนี้มากที่สุดหรือผู้มีอำนาจลงนาม",
  },
  {
    q: "ชื่อมงคลทำให้ขายดีขึ้นจริงไหม?",
    a: "ไม่มีหลักฐานว่าชื่อมงคลทำให้ยอดขายเพิ่ม สิ่งที่ชื่อช่วยได้คือความสบายใจของเจ้าของ และการทำให้ลูกค้าจำได้ บอกต่อได้ และค้นหาเจอ",
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "ตรวจชื่อร้านมงคล ชื่อแบรนด์ ชื่อบริษัท",
    description: DESCRIPTION,
    url: `${SITE_URL}${PATH}`,
    applicationCategory: "LifestyleApplication",
    operatingSystem: "Any",
    inLanguage: "th",
    offers: { "@type": "Offer", price: "0", priceCurrency: "THB" },
    provider: { "@id": `${SITE_URL}/#business` },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  },
];

export default function LuckyNamePage() {
  return (
    <article className="doc">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Breadcrumbs items={[{ name: "หน้าแรก", href: "/" }, { name: "ตรวจชื่อร้านมงคล" }]} />
      <h1 className="h1">ตรวจชื่อร้านมงคล ชื่อแบรนด์ ชื่อบริษัท</h1>
      <p className="lede">
        ดูทั้งสองด้านในครั้งเดียว: ตามความเชื่อเรื่องวันเกิดและตัวเลข และตามหลักการตั้งชื่อให้คนจำได้
        เทียบได้ 5 ชื่อ ใช้ฟรี ไม่ต้องสมัคร และเราไม่เก็บชื่อที่พิมพ์
      </p>

      <LuckyChecker />

      <div className="prose">
        <h2 className="h2">อักษรกาลกิณีตามวันเกิด</h2>
        <p>
          ทักษาปกรณ์คือตำราที่แบ่งตัวอักษรไทยเป็น 8 กลุ่มตามวันเกิด กลุ่มที่ตำราให้เลี่ยงเรียกว่ากาลกิณี
          คนเกิดวันพุธแบ่งเป็นกลางวันและกลางคืน
        </p>
        <table className="lucky-table">
          <thead><tr><th>วันเกิด</th><th>อักษรที่ตำราให้เลี่ยง</th></tr></thead>
          <tbody>{DAYS.map((d) => <tr key={d.id}><td>{d.day}</td><td>{avoidLetters(d.id)}</td></tr>)}</tbody>
        </table>

        <h2 className="h2">อีก 7 กลุ่มหมายถึงอะไร</h2>
        <ul>{ROLES.slice(0, 7).map((r) => <li key={r.id}><b>{r.name}</b>: {r.meaning}</li>)}</ul>
        <p>เจ้าของร้านหลายคนชอบให้ชื่อมีอักษรในกลุ่มเดชหรือศรี เพราะตำราโยงกับความน่าเชื่อถือและเงินทอง</p>

        <h2 className="h2">ค่าตัวเลขของตัวอักษร</h2>
        <p>เลขศาสตร์ให้ค่าตัวอักษรแต่ละตัวเป็นเลข 1 ถึง 9 แล้วรวมกันทั้งชื่อ ตารางนี้เป็นชุดที่เว็บไซต์ธุรกิจไทยหลายแห่งใช้ บางสำนักอาจใช้ค่าต่างออกไป</p>
        <table className="lucky-table">
          <thead><tr><th>ค่า</th><th>ไทย</th><th>อังกฤษ</th></tr></thead>
          <tbody>{VALUES.map(([n, th, en]) => <tr key={n}><td>{n}</td><td>{showLetters(th.replace("ๅ", ""))}</td><td>{showLetters(en)}</td></tr>)}</tbody>
        </table>

        <h2 className="h2">ความหมายของผลรวม</h2>
        <p>
          บวกค่าของทุกตัวอักษรในชื่อ เช่น ละไมเล คือ 6 + 4 + 9 + 5 + 2 + 6 = 32
          ถ้าเกิน 100 ให้ดูสองหลักท้าย เช่น 135 ดูที่ 35 ส่วน 101 ถึง 109 ให้ตัดเลขศูนย์ออก เช่น 105 ดูที่ 15
        </p>
        <p>
          เลขคู่มงคลมาจากรายการของ Sanook เลขที่เหลือเรียบเรียงจากความหมายเลข 1 ถึง 100 ของไทยรัฐ
          ซึ่งเป็นความหมายของตัวเลขทั่วไป ไม่ได้เขียนไว้สำหรับชื่อร้านโดยเฉพาะ
        </p>
        <details>
          <summary>ดูความหมายทุกเลข 1 ถึง 100</summary>
        <table className="lucky-table">
          <thead><tr><th>ผลรวม</th><th>ความหมายตามความเชื่อ</th></tr></thead>
          <tbody>{ALL_NUMBERS.map((m) => <tr key={m.n}><td>{m.n}</td><td><b>{TONES[m.tone]}</b> {m.text}</td></tr>)}</tbody>
        </table>
        </details>

        <h2 className="h2">สีมงคลสำหรับโลโก้</h2>
        <p>
          ตำราเดียวกันใช้กับสีได้ด้วย เจ้าของร้านมักเลือกสีในกลุ่มเดชหรือศรี และเลี่ยงสีกาลกิณีของตัวเอง
          แต่สีโลโก้ควรอ่านชัดและต่างจากร้านข้างๆ ด้วย เลือกวันเกิดในเครื่องมือด้านบนเพื่อดูสีของคุณ
        </p>

        <h2 className="h2">ชื่อมงคลอย่างเดียวพอไหม</h2>
        <p>
          ชื่อที่ถูกตำราแต่ลูกค้าอ่านไม่ออก จำไม่ได้ หรือซ้ำกับร้านอื่น ก็ยังใช้ทำธุรกิจยาก
          หลังได้ชื่อที่สบายใจแล้ว ควร<Link href="/articles/check-brand-name-availability" className="u">เช็กชื่อซ้ำ 5 จุด</Link>{" "}
          ดู<Link href="/articles/brand-name-sound" className="u">เสียงของชื่อ</Link>{" "}
          และทำตาม<Link href="/articles/how-to-name-a-brand" className="u">วิธีตั้งชื่อแบรนด์ 7 ขั้นตอน</Link>
        </p>
        <p className="tip">
          อยากให้เราคิดชื่อโดยเลี่ยงอักษรที่คุณถือ บอกวันเกิดเจ้าของหรืออักษรที่ไม่ต้องการไว้ในบรีฟได้
          คุณจะได้ชื่อที่สบายใจ พร้อมคอนเซ็ปต์และการเช็กชื่อซ้ำ
        </p>

        <h2 className="h2">คำถามที่พบบ่อย</h2>
        {FAQ.map((f) => <div key={f.q}><h3 className="h3">{f.q}</h3><p>{f.a}</p></div>)}

        <h2 className="h3">อ้างอิง</h2>
        <ul>
          <li><a className="u" target="_blank" rel="noopener noreferrer" href="https://www.silpa-mag.com/?p=150762">ศิลปวัฒนธรรม: ทักษาปกรณ์ ตำรายอดนิยมตั้งชื่อคนไทย</a></li>
          <li><a className="u" target="_blank" rel="noopener noreferrer" href="https://www.ktc.co.th/article/knowledge/business/restuarant-name-lucky">KTC: ชื่อร้านมงคลและค่าตัวอักษรตามหลักเลขศาสตร์</a></li>
          <li><a className="u" target="_blank" rel="noopener noreferrer" href="https://www.sanook.com/horoscope/337370/">Sanook: ความหมายเลขคู่มงคล</a></li>
          <li><a className="u" target="_blank" rel="noopener noreferrer" href="https://www.sanook.com/horoscope/63273/">Sanook: สีตามวันเกิดและภูมิทักษา</a></li>
          <li><a className="u" target="_blank" rel="noopener noreferrer" href="https://www.thairath.co.th/horoscope/belief/2835688">ไทยรัฐ: ความหมายเลข 1 ถึง 100</a></li>
          <li><a className="u" target="_blank" rel="noopener noreferrer" href="https://www.lazada.co.th/blog/ตั้งชื่อร้านมงคล">Lazada: วิธีดูผลรวมที่เกิน 100</a></li>
        </ul>
        <p className="label muted">เครื่องมือนี้อธิบายความเชื่อตามตำรา ไม่ได้รับรองผลด้านโชคลาภหรือยอดขาย และไม่ใช่การตรวจเครื่องหมายการค้า</p>
      </div>

      <CtaBox />
    </article>
  );
}
