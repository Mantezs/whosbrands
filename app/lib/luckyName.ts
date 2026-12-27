// Belief-based name check: letters to avoid by birth day (ทักษาปกรณ์) and letter values
// (เลขศาสตร์). These are traditions, not facts, and schools differ, so the page shows
// the result without promising luck or money.

export type DayId = "sun" | "mon" | "tue" | "wed" | "sat" | "thu" | "rahu" | "fri";

// In ทักษา order, not calendar order: each day's own letters, then the roles run on from there.
const WHEEL: { id: DayId; day: string; letters: string }[] = [
  { id: "sun", day: "วันอาทิตย์", letters: "อะัาำิีึืุูเแโใไๅ็" },
  { id: "mon", day: "วันจันทร์", letters: "กขฃคฅฆง" },
  { id: "tue", day: "วันอังคาร", letters: "จฉชซฌญ" },
  { id: "wed", day: "วันพุธ (กลางวัน)", letters: "ฎฏฐฑฒณ" },
  { id: "sat", day: "วันเสาร์", letters: "ดตถทธน" },
  { id: "thu", day: "วันพฤหัสบดี", letters: "บปผฝพฟภม" },
  { id: "rahu", day: "วันพุธ (กลางคืน)", letters: "ยรลว" },
  { id: "fri", day: "วันศุกร์", letters: "ศษสหฬฮ" },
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

const lettersFor = (day: DayId, role: number) =>
  WHEEL[(WHEEL.findIndex((d) => d.id === day) + role) % 8].letters;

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
  return { name, total, hasThai, byDay, brand };
}
