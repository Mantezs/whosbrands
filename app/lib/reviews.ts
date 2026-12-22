// Real customer reviews, copied word for word from Fastwork
// (https://fastwork.co/user/whosbrandbkk). Only add reviews that exist there,
// with the reviewer's display name as Fastwork shows it.

export const REVIEW_SUMMARY = {
  rating: 4.8,
  count: 38,
  orders: 84,
  repeatHires: 17,
  namesCreated: 370,
};

export type Review = {
  /** Display name on Fastwork; null for anonymous accounts. */
  name: string | null;
  date: string; // YYYY-MM-DD
  rating: number;
  textTh: string;
  textEn: string;
  /** Optional photo URL. Without one, an initial (or a person icon) is shown. */
  avatar?: string;
  note?: string;
};

export const REVIEWS: Review[] = [
  {
    name: "adair68",
    date: "2026-03-02",
    rating: 5,
    textTh:
      "ทำงานไวมาก คิดตรงจุดตรงประเด็นที่เราต้องการ และยังให้ความหมายและรายละเอียดได้ชัดเจน ตีความต้องการของลูกค้าแตกฉานดีมาก ขอบคุณนะคะ ชอบชื่อที่คิดและเลือกมาให้มากค่ะ",
    textEn:
      "Very fast and right on point. Every name came with a clear meaning and details. They really understood what we wanted. Thank you, I love the names you picked for us.",
  },
  {
    name: "aimpich",
    date: "2025-04-30",
    rating: 5,
    textTh:
      "ดีมากๆค่ะแนะนำ ทีมถามรายละเอียดกับสิ่งที่เราต้องการบอกลูกค้าแล้วครีเอทมาเป็นชื่อมาให้ ชอบชื่อมากค่ะ คอนเซปที่เราจะสื่อชัดเจนดี แถมบอกจุดแข็งจุดอ่อนให้คาเฟ่เราด้วย แนะนำค่ะ ❤️❤️❤️",
    textEn:
      "Highly recommended. The team asked what we wanted to say to our customers and turned it into names. We love the name, our concept comes through clearly, and they even pointed out our café's strengths and weaknesses.",
  },
  {
    name: "peet",
    date: "2026-12-19",
    rating: 5,
    textTh: "ตอบไว ส่งงานไว ไอเดียสร้างสรรค์ดีมาก ถูกใจผลงานค่ะ",
    textEn: "Quick replies, quick delivery, really creative ideas. Love the work.",
  },
  {
    name: "lbdstjsjnsd",
    date: "2025-04-30",
    rating: 5,
    textTh: "ดีครับ ตอบไว งานดี สุภาพ ผมรีเควสชื่อแปลกๆ ติดหู จำง่าย ได้ตามนั้นครับ👍👍😭",
    textEn: "Quick replies, great work, polite. I asked for unusual, catchy, easy-to-remember names and got exactly that.",
    note: "ลูกค้าจ้างซ้ำ · 5 รีวิว",
  },
  {
    name: null,
    date: "2025-09-09",
    rating: 5,
    textTh:
      "วิเคระห์ได้ลึก ตรงจุด เห็นภาพ มีเหตุผล ทำให้ไปต่อได้ในแนวทางที่ชัดเจนขึ้น พูดชัดเจน ใจเย็น ถามคำถามได้ ตอบเคลียร์ แนะนำ",
    textEn:
      "Deep, on-point analysis that's easy to picture and well reasoned. It gave us a clearer direction. Clear, patient, happy to take questions. Recommended.",
  },
  {
    name: "Fon",
    date: "2025-05-23",
    rating: 5,
    textTh: "ทางทีมคิดชื่อให้ตรงใจมากๆเลยค่ะ ทำงานเร็วและมีประสิทธิภาพมากๆค่ะ",
    textEn: "The team came up with names that were exactly what I wanted. Fast and very efficient.",
  },
  {
    name: null,
    date: "2025-09-09",
    rating: 5,
    textTh: "สุภาพ มืออาชีพมากค่ะ ช่วยได้เยอะเลยว่าต้องแก้ตรงไหนจะจับจุดลูกค้าได้ คุ้มค่าคุ้มราคามากๆ",
    textEn: "Polite and very professional. Helped a lot in showing what to change to win customers over. Great value for money.",
  },
  {
    name: null,
    date: "2026-09-14",
    rating: 4.5,
    textTh: "ทำงานไว และมีความเข้าใจในเนื้องานดีมากค่ะ ค่อนข้างตอบโจทย์กับสิ่งที่ต้องการได้ดีเลยค่ะ",
    textEn: "Fast, with a really good understanding of the brief. It answered what we needed very well.",
  },
  {
    name: "zzqyrjze",
    date: "2025-06-07",
    rating: 5,
    textTh: "ประทับใจมากๆค่ะ คุ้มค่ากับราคาที่จ่ายค่ะ😊",
    textEn: "Really impressed. Worth every baht.",
  },
];
