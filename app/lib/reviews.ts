// Real customer reviews, copied word for word from Fastwork
// (https://fastwork.co/user/whosbrandbkk). Only add reviews that exist there,
// with the reviewer's display name as Fastwork shows it.

export const REVIEW_SUMMARY = {
  rating: 4.8,
  count: 38,
  orders: 84,
  repeatHires: 17,
};

export type Review = {
  name: string;
  date: string; // YYYY-MM-DD
  rating: number;
  textTh: string;
  textEn: string;
};

export const REVIEWS: Review[] = [
  {
    name: "peet",
    date: "2026-12-19",
    rating: 5,
    textTh: "ตอบไว ส่งงานไว ไอเดียสร้างสรรค์ดีมาก ถูกใจผลงานค่ะ",
    textEn: "Quick replies, quick delivery, really creative ideas. Love the work.",
  },
  {
    name: "ลูกค้า Fastwork (ไม่ระบุชื่อ)",
    date: "2026-09-14",
    rating: 4.5,
    textTh: "ทำงานไว และมีความเข้าใจในเนื้องานดีมากค่ะ ค่อนข้างตอบโจทย์กับสิ่งที่ต้องการได้ดีเลยค่ะ",
    textEn: "Fast, with a really good understanding of the brief. It answered what we needed very well.",
  },
];
