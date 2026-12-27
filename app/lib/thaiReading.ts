// A first guess at how a name in English letters is read in Thai, so the Thai letter
// tradition can be applied to it. It is only a guess: the page shows it in a box the
// visitor can correct.

// Words that turn up in business names, spelled the way Thais usually write them.
const WORDS: Record<string, string> = Object.fromEntries(
  `brewery บริวเวอรี|brew บรูว์|brewing บรูว์อิ้ง|coffee คอฟฟี่|cafe คาเฟ่|bakery เบเกอรี่|bake เบค|house เฮาส์|home โฮม|shop ช็อป|store สโตร์|studio สตูดิโอ|bar บาร์|beer เบียร์|wine ไวน์|kitchen คิทเช่น|cook คุก|food ฟู้ด|foods ฟู้ดส์|noodle นู้ดเดิ้ล|rice ไรซ์|tea ที|milk มิลค์|juice จูซ|beauty บิวตี้|skin สกิน|care แคร์|clinic คลินิก|spa สปา|salon ซาลอน|hair แฮร์|nail เนล|nails เนลส์|dental เดนทัล|pharmacy ฟาร์มาซี|health เฮลท์|fitness ฟิตเนส|gym ยิม|yoga โยคะ|group กรุ๊ป|company คอมปะนี|thai ไทย|thailand ไทยแลนด์|bangkok แบงค็อก|siam สยาม|asia เอเชีย|global โกลบอล|international อินเตอร์เนชั่นแนล|trading เทรดดิ้ง|trade เทรด|import อิมพอร์ต|export เอ็กซ์พอร์ต|logistics โลจิสติกส์|express เอ็กซ์เพรส|digital ดิจิทัล|media มีเดีย|design ดีไซน์|creative ครีเอทีฟ|agency เอเจนซี่|tech เทค|technology เทคโนโลยี|system ซิสเต็ม|systems ซิสเต็มส์|solution โซลูชั่น|solutions โซลูชั่นส์|service เซอร์วิส|services เซอร์วิส|engineering เอ็นจิเนียริ่ง|property พร็อพเพอร์ตี้|estate เอสเตท|hotel โฮเทล|hostel โฮสเทล|resort รีสอร์ท|villa วิลล่า|garden การ์เด้น|farm ฟาร์ม|green กรีน|gold โกลด์|golden โกลเด้น|silver ซิลเวอร์|diamond ไดมอนด์|star สตาร์|moon มูน|sun ซัน|sky สกาย|happy แฮปปี้|lucky ลัคกี้|love เลิฟ|lovely เลิฟลี่|smile สไมล์|sweet สวีท|good กู๊ด|great เกรท|best เบสท์|big บิ๊ก|little ลิตเติ้ล|baby เบบี้|kids คิดส์|pet เพ็ท|pets เพ็ทส์|cat แคท|dog ด็อก|fashion แฟชั่น|style สไตล์|brand แบรนด์|name เนม|names เนมส์|who ฮู|whos ฮูส์|market มาร์เก็ต|mart มาร์ท|plus พลัส|one วัน|two ทู|new นิว|life ไลฟ์|living ลิฟวิ่ง|time ไทม์|world เวิลด์|city ซิตี้|room รูม|space สเปซ|art อาร์ต|craft คราฟต์|wood วู้ด|light ไลท์|the เดอะ|and แอนด์|by บาย|of ออฟ|my มาย|me มี|we วี|you ยู|co โค|shrimp ชริมพ์|happens แฮปเพนส์|snuggle สนักเกิ้ล|squid สควิด|munchy มันชี่|mood มู้ด|bye บาย|music มิวสิก|book บุ๊ค|books บุ๊คส์|flower ฟลาวเวอร์|water วอเตอร์|fire ไฟเออร์|power พาวเวอร์|energy เอเนอร์จี|electric อิเล็กทริก|auto ออโต้|car คาร์|motor มอเตอร์|bike ไบค์|sport สปอร์ต|sports สปอร์ต|sea ซี|beach บีช|island ไอส์แลนด์|king คิง|queen ควีน|royal รอยัล|prime ไพรม์|pro โปร|smart สมาร์ท|easy อีซี่|fresh เฟรช|pizza พิซซ่า|burger เบอร์เกอร์|grill กริลล์|bistro บิสโทร|restaurant เรสเตอรองต์|dessert เดสเสิร์ท|ice ไอซ์|cream ครีม|chocolate ช็อกโกแลต|sugar ชูการ์|honey ฮันนี่|apple แอปเปิล|velune เวลูน|moisterious มอยสทีเรียส|purrtein เพอร์ทีน|stewdio สติวดิโอ|feltech เฟลเทค|whosbrand ฮูส์แบรนด์|mellowding เมลโลว์ดิ้ง|amazon อเมซอน|queue คิว|google กูเกิล|line ไลน์`
    .split("|").map((x) => x.split(" ")),
);
const ABC = "เอ บี ซี ดี อี เอฟ จี เอช ไอ เจ เค แอล เอ็ม เอ็น โอ พี คิว อาร์ เอส ที ยู วี ดับเบิลยู เอ็กซ์ วาย แซด".split(" ");

const START: Record<string, string> = {
  b: "บ", c: "ค", ch: "ช", ck: "ค", d: "ด", f: "ฟ", g: "ก", gh: "ก", h: "ฮ", j: "จ", k: "ค", kh: "ค", kn: "น", l: "ล", m: "ม", n: "น", ng: "ง",
  p: "พ", ph: "ฟ", q: "ค", qu: "คว", r: "ร", rh: "ร", s: "ซ", sc: "ส", sch: "ช", sh: "ช", t: "ท", th: "ธ", ts: "ซ", v: "ว", w: "ว", wh: "ว", wr: "ร", x: "ซ", y: "ย", z: "ซ",
};
const END: Record<string, string> = {
  b: "บ", c: "ค", ch: "ช", ck: "ค", d: "ด", f: "ฟ", g: "ก", gh: "", h: "", j: "จ", k: "ค", l: "ล", m: "ม", n: "น", ng: "ง",
  p: "ป", ph: "ฟ", q: "ค", r: "ร์", s: "ส", sh: "ช", t: "ต", th: "ธ", v: "ฟ", w: "ว", x: "กซ์", z: "ซ", ts: "ทส์",
};
// Vowel spelling: [with a final consonant, without one]. "_" is the first consonant.
const VOWEL: Record<string, [string, string]> = {
  a: ["แ_", "_า"], e: ["เ_็", "เ_"], i: ["_ิ", "_ิ"], o: ["_อ", "โ_"], u: ["_ั", "_ู"], y: ["_ิ", "_ี"],
  ee: ["_ี", "_ี"], ea: ["_ี", "_ี"], ie: ["_ี", "_ี"], ei: ["เ_", "เ_"], ey: ["เ_ย์", "_ี"], oo: ["_ู", "_ู"], ou: ["_าว", "_าว"], ow: ["_าว", "โ_"],
  oa: ["โ_", "โ_"], oe: ["โ_", "โ_"], ai: ["ไ_", "ไ_"], ay: ["เ_ย์", "เ_ย์"], ae: ["แ_", "แ_"], au: ["_อ", "_อ"], aw: ["_อ", "_อ"], ao: ["_าว", "_าว"],
  oi: ["_อย", "_อย"], oy: ["_อย", "_อย"], ew: ["_ิว", "_ิว"], eu: ["_ิว", "_ิว"], ui: ["_ุย", "_ุย"], ue: ["_ู", "_ู"], ia: ["เ_ีย", "เ_ีย"], io: ["_ิโอ", "_ิโอ"], eo: ["_ีโอ", "_ีโอ"], ua: ["_ัว", "_ัว"], uy: ["_ุย", "_ุย"], iu: ["_ิว", "_ิว"],
  aa: ["_า", "_า"], ii: ["_ี", "_ี"], uu: ["_ู", "_ู"],
};
const LONG: Record<string, string> = { a: "เ_", e: "_ี", i: "ไ_", o: "โ_", u: "_ิว", y: "ไ_" };
const WITH_R: Record<string, string> = { a: "_าร์", e: "เ_อร์", i: "เ_อร์", o: "_อร์", u: "เ_อร์", y: "เ_อร์" };
const CLUSTER = /^(?:[bcdfgkptv]r|[bcfgkps]l|tw|dw|s[ckmnptw]|s[cpt]r|spl|squ|shr|thr|chr|phr)$/;

type Part = { v: boolean; s: string };
const split = (word: string): Part[] =>
  (word.match(/sch|(?:ch|ck|gh|kh|ng|ph|qu|rh|sh|th|wh|ts)|([bcdfghjklmnpqrstvwxz])\1|[bcdfghjklmnpqrstvwxz]|y(?=[aeiou])|[aeiouy]{1,2}/g) ?? [])
    .map((s) => ({ s: /^([b-df-hj-np-tv-xz])\1$/.test(s) ? s[0] : s, v: /^[aeiou]/.test(s) || (s[0] === "y" && s !== "y") || s === "y" }));

// The sound pieces of one word, in Thai letters.
function sound(word: string): string {
  const w = word.replace(/^(?:kn)/, "n").replace(/^wr/, "r").replace(/(?<=[^aeiou])tion$/, "tchon").replace(/tion$/, "chon");
  const parts = split(w).map((p, i, all) => (p.s === "y" && all[i + 1]?.v ? { s: "y", v: false } : p));
  let out = "", i = 0;
  while (i < parts.length) {
    const on: string[] = [];
    while (i < parts.length && !parts[i].v) on.push(parts[i++].s);
    if (i >= parts.length) { out += on.map((c) => (END[c] ? `${END[c].replace("์", "")}์` : "")).join(""); break; }
    const vowel = parts[i++].s;
    // Consonants up to the next vowel: the last one (or a cluster) opens the next syllable.
    let n = 0;
    while (parts[i + n] && !parts[i + n].v) n++;
    const between = parts.slice(i, i + n).map((p) => p.s), last = i + n >= parts.length;
    const silentE = n === 1 && parts[i + 1]?.s === "e" && i + 2 >= parts.length && vowel.length === 1;
    let take = last ? n : Math.max(0, n - (CLUSTER.test(between.slice(-2).join("")) ? 2 : 1));
    if (silentE) take = 1;
    let shape: string, coda = between.slice(0, take);
    if (coda[0] === "r" && WITH_R[vowel] && !silentE) { shape = WITH_R[vowel]; coda = coda.slice(1); }
    else if (silentE) shape = LONG[vowel] ?? "_";
    else {
      const pair = VOWEL[vowel] ?? VOWEL[vowel[0]];
      shape = pair[coda.some((c) => END[c]) ? 0 : 1];
      if (coda[0] === "l") shape = shape.replace("็", "");
    }
    // A leading s in a cluster is ส, with the vowel after it: สโตร์.
    let head = "";
    if (on.length > 1 && on[0] === "s") { head = "ส"; on.shift(); }
    const first = on.length ? on.map((c, k) => (c === "c" && /^[eiy]/.test(vowel) && k === on.length - 1 ? "ซ" : START[c] ?? "")).join("") : "อ";
    out += head + shape.replace("_", first);
    out += coda.map((c, k) => { const t = END[c] ?? ""; return k && t ? `${t.replace("์", "")}์` : t; }).join("");
    i += take + (silentE ? 1 : 0);
  }
  return out;
}

const vowels = /[aeiouy]/;
// Pull known words off either end of a joined-up name: jozz|brewery.
function word(w: string): string {
  if (WORDS[w]) return WORDS[w];
  for (let n = w.length - 2; n >= 4; n--) {
    const tail = w.slice(-n), head = w.slice(0, -n);
    if (WORDS[tail] && vowels.test(head)) return word(head) + WORDS[tail];
    const front = w.slice(0, n), rest = w.slice(n);
    if (WORDS[front] && vowels.test(rest)) return WORDS[front] + word(rest);
  }
  if (!vowels.test(w)) return [...w].map((c) => ABC[c.charCodeAt(0) - 97]).join("");
  return sound(w);
}

export const plainLatin = (s: string) => s.normalize("NFD").replace(/([a-z])[\u0300-\u036f]+/gi, "$1").replace(/ß/g, "ss").replace(/[øØ]/g, "o").replace(/[æÆ]/g, "ae").normalize("NFC");

/** Thai reading of a name, or "" when there is nothing here we can read. Thai text is kept. */
export function thaiReading(name: string): string {
  return plainLatin(name)
    .replace(/(?<=[a-z])['’](?=[a-z])/gi, "")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/&/g, " and ")
    .replace(/[a-z]+/gi, (w) => word(w.toLowerCase()))
    .replace(/[^ก-๎\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}
