import { PLANS, DIRECT_DISCOUNT, directPrice, formatTHB, getPlan } from "./plans";

const nameMeNow = getPlan("name-me-now")!;
const brandMeBetter = getPlan("brand-me-better")!;
const pct = DIRECT_DISCOUNT * 100;

// Shown on the page and emitted as FAQPage structured data, so the two never drift apart.
export const FAQ: { q: string; a: string }[] = [
  {
    q: "Whosbrand คือใคร?",
    a: "Whosbrand (อ่านว่า ฮูสแบรนด์) คือสตูดิโอรับคิดชื่อแบรนด์ในกรุงเทพฯ คิดชื่อแบรนด์ ชื่อสินค้า และชื่อร้าน ทั้งภาษาไทย อังกฤษ และญี่ปุ่น พร้อมเช็กชื่อซ้ำ โดเมน และชื่อบัญชีโซเชียลให้ก่อนส่งงาน",
  },
  {
    q: "รับคิดชื่อแบรนด์ ราคาเท่าไหร่?",
    a: `แพ็กเกจคิดชื่อแบรนด์ ${nameMeNow.name} ราคา ฿${formatTHB(directPrice(nameMeNow))} และ ${brandMeBetter.name} (ได้สโลแกนเพิ่ม 2 แบบ) ราคา ฿${formatTHB(directPrice(brandMeBetter))} เมื่อซื้อตรงผ่านเว็บไซต์ ซึ่งถูกกว่าราคาบน Fastwork ${pct}%`,
  },
  {
    q: "ตั้งชื่อแบรนด์ใช้เวลากี่วัน?",
    a: `ส่งงานภายใน ${nameMeNow.days} วัน หลังได้รับข้อมูลแบรนด์ครบ ส่วนใหญ่ได้รับชื่อภายใน 2–4 วัน`,
  },
  {
    q: "จะได้ชื่อแบรนด์กี่ชื่อ และได้อะไรบ้าง?",
    a: "ได้ 5 ชื่อแบรนด์ที่คิดมาเฉพาะแบรนด์คุณ แต่ละชื่อมีคอนเซ็ปต์ ความหมาย อารมณ์ของชื่อ และแนวทางการใช้งาน พร้อมเช็กชื่อซ้ำ ชื่อบัญชีโซเชียล และโดเมนให้ก่อนตัดสินใจ",
  },
  {
    q: "ต้องเตรียมข้อมูลอะไรบ้างก่อนให้คิดชื่อแบรนด์?",
    a: "แค่เล่าว่าสินค้าหรือบริการของคุณคืออะไร จุดเด่นของแบรนด์ กลุ่มลูกค้าเป้าหมาย และโทนหรือความรู้สึกที่อยากให้ชื่อสื่อ เราจะถามคำถามที่จำเป็นเพิ่มเองเพื่อไม่ให้ตกหล่น",
  },
  {
    q: "ไม่ชอบชื่อที่ได้ แก้ไขได้ไหม?",
    a: "ได้ ทุกแพ็กเกจแก้ไขได้ 1 ครั้ง และมีคอลอธิบายที่มาของแต่ละชื่อเพื่อช่วยให้คุณเลือกได้ง่ายขึ้น",
  },
  {
    q: "ตั้งชื่อแบรนด์ภาษาอะไรได้บ้าง?",
    a: "คิดชื่อได้ทั้งภาษาไทย ภาษาอังกฤษ และภาษาญี่ปุ่น หรือผสมกัน ขึ้นอยู่กับสินค้าและกลุ่มลูกค้าของคุณ",
  },
  {
    q: "ชำระเงินอย่างไร?",
    a: `ซื้อตรงผ่านเว็บไซต์ได้ด้วยบัตรเครดิต/เดบิต หรือสแกน QR พร้อมเพย์ (ลด ${pct}%) หรือจ้างผ่าน Fastwork ที่มีระบบพักเงินคุ้มครองผู้ซื้อก็ได้`,
  },
];

export const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export const offersJsonLd = PLANS.map((p) => ({
  "@type": "Offer",
  name: p.name,
  description: p.summary,
  price: String(directPrice(p)),
  priceCurrency: "THB",
}));
