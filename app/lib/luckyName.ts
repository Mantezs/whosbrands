// Belief-based name check: letters to avoid by birth day (ทักษาปกรณ์) and letter values
// (เลขศาสตร์). These are traditions, not facts, and schools differ, so the page shows
// the result without promising luck or money.

export type DayId = "sun" | "mon" | "tue" | "wed" | "sat" | "thu" | "rahu" | "fri";

// In ทักษา order, not calendar order: each day's own letters, then the roles run on from there.
const WHEEL: { id: DayId; day: string; letters: string; color: string; hex: string }[] = [
  { id: "sun", day: "วันอาทิตย์", letters: "อะัาำิีึืุูเแโใไๅ็", color: "สีแดง", hex: "#e8353f" },
  { id: "mon", day: "วันจันทร์", letters: "กขฃคฅฆง", color: "สีขาว ครีม เหลือง", hex: "#ffe08a" },
  { id: "tue", day: "วันอังคาร", letters: "จฉชซฌญ", color: "สีชมพู ม่วง", hex: "#e78ac3" },
  { id: "wed", day: "วันพุธ (กลางวัน)", letters: "ฎฏฐฑฒณ", color: "สีเขียว", hex: "#2f9e5b" },
  { id: "sat", day: "วันเสาร์", letters: "ดตถทธน", color: "สีดำ เทา น้ำตาล", hex: "#4a4142" },
  { id: "thu", day: "วันพฤหัสบดี", letters: "บปผฝพฟภม", color: "สีส้ม", hex: "#f5822a" },
  { id: "rahu", day: "วันพุธ (กลางคืน)", letters: "ยรลว", color: "สีเหลือบ เช่น มุก เงิน", hex: "#c9ccd6" },
  { id: "fri", day: "วันศุกร์", letters: "ศษสหฬฮ", color: "สีฟ้า น้ำเงิน", hex: "#3b82d6" },
];

export const ROLES = [
  { id: "boriwan", name: "บริวาร", meaning: "คนรอบตัว ทีมงาน" },
  { id: "ayu", name: "อายุ", meaning: "สุขภาพ ความเป็นอยู่" },
  { id: "det", name: "เดช", meaning: "อำนาจ ความน่าเชื่อถือ" },
  { id: "si", name: "ศรี", meaning: "เงินทอง เสน่ห์" },
  { id: "mula", name: "มูละ", meaning: "ทรัพย์สิน ความมั่นคง" },
  { id: "utsaha", name: "อุตสาหะ", meaning: "ความขยัน ความพยายาม" },
  { id: "montri", name: "มนตรี", meaning: "ผู้ใหญ่ช่วยเหลือ" },
  { id: "kali", name: "กาลกิณี", meaning: "ตัวอักษรที่ตำราให้เลี่ยง" },
] as const;

const CALENDAR: DayId[] = ["sun", "mon", "tue", "wed", "rahu", "thu", "fri", "sat"];
export const DAYS = CALENDAR.map((id) => WHEEL.find((d) => d.id === id)!).map(({ id, day }) => ({ id, day }));

const groupFor = (day: DayId, role: number) => WHEEL[(WHEEL.findIndex((d) => d.id === day) + role) % 8];
const lettersFor = (day: DayId, role: number) => groupFor(day, role).letters;
const KALI = 7;

/** Colours for a logo: the groups for trust and money, and the one the tradition avoids. */
export const colorsFor = (day: DayId) => ({
  day: groupFor(day, 0).day,
  use: [2, 3].map((r) => ({ role: ROLES[r].name, meaning: ROLES[r].meaning, color: groupFor(day, r).color, hex: groupFor(day, r).hex })),
  avoid: { color: groupFor(day, KALI).color, hex: groupFor(day, KALI).hex },
});

/** Consonants that are nobody's กาลกิณี, and whether vowels are too. For partners born on different days. */
export function sharedLetters(days: DayId[]) {
  const banned = new Set(days.map((d) => groupFor(d, KALI).id));
  const consonants = WHEEL.filter((g) => g.id !== "sun" && !banned.has(g.id)).flatMap((g) => [...g.letters].filter((c) => !"ฃฅ".includes(c)));
  return { consonants, vowelsOk: !banned.has("sun") };
}

/** Thai astrology starts the day at 6:00, and Wednesday splits at 18:00. */
export function dayFromBirth(date: string, time: string): DayId | null {
  const [y, m, d] = date.split("-").map(Number);
  if (!y || !m || !d) return null;
  const hour = time ? Number(time.split(":")[0]) : 12;
  const early = hour < 6;
  const week = (new Date(Date.UTC(y, m - 1, d)).getUTCDay() + (early ? 6 : 0)) % 7;
  if (week === 3) return early || hour >= 18 ? "rahu" : "wed";
  return (["sun", "mon", "tue", "wed", "thu", "fri", "sat"] as const)[week];
}

export const avoidLetters = (day: DayId) => {
  const letters = lettersFor(day, 7);
  return letters.startsWith("อ") ? "อ และสระทุกตัว" : [...letters].filter((c) => !"ฃฅ".includes(c)).join(" ");
};

// Values as published by KTC and Grab Thailand.
export const VALUES: [number, string, string][] = [
  [1, "กดทถภฤาำุๅ่", "AIJQY"],
  [2, "ขชงบปูเแ้", "BKR"],
  [3, "ฆตฑฒ๋", "CGLS"],
  [4, "คธญรษโะิั", "DMT"],
  [5, "ฉณฌนมหฏฬฮึ", "EHNX"],
  [6, "จลวอใ", "UVW"],
  [7, "ซศสีื๊", "OZ"],
  [8, "ผฝพฟย็", "FP"],
  [9, "ฎฐไ์", ""],
];
// What Sanook lists for lucky pairs. Totals outside this list get no verdict.
const PAIRS: [string, string][] = [
  ["14 41", "การเจรจาน่าเชื่อถือ"], ["22", "มีเสน่ห์ คนรอบข้างเอ็นดู"], ["26 62", "อบอุ่น มีรสนิยม"],
  ["29 92", "เข้ากับคนง่าย ปรับตัวเก่ง"], ["44", "พูดแล้วขายได้"], ["46 64", "ร่าเริง คุยสนุก"], ["66", "มีเสน่ห์ หาเงินเก่ง"],
  ["15 51", "มีเหตุผล น่าเชื่อถือ"], ["16 61", "มองการณ์ไกล วางแผนเก่ง"], ["36 63", "ฉลาด มีไอเดีย แก้ปัญหาเก่ง"],
  ["24 42", "การเงินคล่องตัว"], ["56 65", "ความมั่งคั่งและโชคลาภ"], ["59 95", "โชคและโอกาสที่ไม่คาดคิด"], ["69 96", "การเงินมั่นคง"],
  ["19 91", "โดดเด่น เป็นที่เคารพ"], ["35 53", "มีอำนาจสั่งการ"], ["39 93", "มุ่งมั่น ไม่ยอมแพ้"], ["49 94", "ลงมือไว พลิกแพลงเก่ง"],
  ["55", "การงานก้าวหน้า"], ["99", "ความสำเร็จที่โดดเด่น"],
];
const PAIR = new Map(PAIRS.flatMap(([n, text]) => n.split(" ").map((x) => [Number(x), text] as const)));
export const PAIR_LIST = PAIRS.map(([n, text]) => [n.replace(" ", ", "), text] as const);

const VALUE = new Map(VALUES.flatMap(([n, th, en]) => [...(th + en)].map((c) => [c, n] as const)));

// Marks that sit on another letter can't be shown alone: the site font has no dotted
// circle, so they turn into boxes. Call them by name instead.
const MARK_NAMES: Record<string, string> = {
  "ะ": "สระอะ", "ั": "ไม้หันอากาศ", "า": "สระอา", "ำ": "สระอำ", "ิ": "สระอิ", "ี": "สระอี", "ึ": "สระอึ", "ื": "สระอือ",
  "ุ": "สระอุ", "ู": "สระอู", "เ": "สระเอ", "แ": "สระแอ", "โ": "สระโอ", "ใ": "ไม้ม้วน", "ไ": "ไม้มลาย",
  "็": "ไม้ไต่คู้", "่": "ไม้เอก", "้": "ไม้โท", "๊": "ไม้ตรี", "๋": "ไม้จัตวา", "์": "การันต์",
};
export const showLetters = (letters: Iterable<string>) => [...letters].map((c) => MARK_NAMES[c] ?? c).join(", ");

export type DayResult = { day: string; avoid: string[]; roles: { name: string; meaning: string; letters: string[] }[] };

export function checkName(input: string, days: DayId[]) {
  const name = input.normalize("NFC").trim();
  const chars = [...name.toUpperCase()];
  const uniq = [...new Set(chars)];
  const hasThai = /[ก-๎]/.test(name);
  const total = chars.reduce((sum, c) => sum + (VALUE.get(c) ?? 0), 0);

  const byDay: DayResult[] = days.map((id) => ({
    day: WHEEL.find((d) => d.id === id)!.day,
    avoid: uniq.filter((c) => lettersFor(id, 7).includes(c)),
    roles: ROLES.slice(0, 7)
      .map((r, i) => ({ name: r.name, meaning: r.meaning, letters: uniq.filter((c) => lettersFor(id, i).includes(c)) }))
      .filter((r) => r.letters.length),
  }));

  // Marks above and below the line don't make a name longer to look at.
  const length = [...name].filter((c) => !/[ัิ-ฺ็-๎\s]/.test(c)).length;
  const brand = [
    { ok: length <= 12, good: `ยาว ${length} ตัวอักษร สั้นพอจะจำและใส่ในโลโก้`, bad: `ยาว ${length} ตัวอักษร ลองหาชื่อเล่นหรือตัดให้สั้นลง` },
    { ok: !/[0-9๐-๙]/.test(name), good: "ไม่มีตัวเลข บอกต่อปากต่อปากได้ง่าย", bad: "มีตัวเลข คนฟังอาจไม่แน่ใจว่าต้องพิมพ์เลขหรือตัวหนังสือ" },
    { ok: !/[^\p{L}\p{M}\p{N}\s]/u.test(name), good: "ไม่มีสัญลักษณ์พิเศษ ใช้เป็นชื่อบัญชีโซเชียลได้ง่าย", bad: "มีสัญลักษณ์พิเศษ ซึ่งมักใช้ในโดเมนและชื่อบัญชีไม่ได้" },
    { ok: (name.match(/์/g) ?? []).length < 2, good: "ตัวการันต์ไม่เยอะ สะกดตามเสียงได้ง่าย", bad: "มีตัวการันต์หลายตัว คนฟังแล้วอาจสะกดผิดตอนค้นหา" },
  ];
  const clashes = hasThai ? byDay.filter((d) => d.avoid.length).length : 0;
  return { name, total, meaning: PAIR.get(total), hasThai, byDay, clashes, brand, brandOk: brand.filter((b) => b.ok).length };
}
