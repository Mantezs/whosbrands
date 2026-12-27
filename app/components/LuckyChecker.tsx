"use client";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Check, Info, Sparkles, TriangleAlert } from "lucide-react";
import { DAYS, avoidGroup, checkName, colorsFor, dayFromBirth, needsReading, sharedLetters, showLetters, type DayId } from "../lib/luckyName";
import { createDust, createWheel } from "../lib/luckyMagic";
import { TONES } from "../lib/luckyNumbers";
import { thaiReading } from "../lib/thaiReading";
import { motionOn, onPrefChange } from "./Toggles";

const MAX = 5;
const loadSpell = () => import("../lib/luckySpell"); // the 3D engine, fetched only when someone starts typing
const hasWebGL = () => { try { return !!document.createElement("canvas").getContext("webgl2"); } catch { return false; } };
const Row = ({ ok, children }: { ok: boolean; children: React.ReactNode }) => (
  <p className={ok ? "good" : "bad"}>{ok ? <Check size={18} /> : <TriangleAlert size={18} />}<span>{children}</span></p>
);
const Swatch = ({ hex }: { hex: string }) => <i className="swatch" style={{ background: hex }} aria-hidden="true" />;
const toNames = (text: string) => [...new Set(text.split(/[,\n]/).map((n) => n.trim()).filter(Boolean))].slice(0, MAX);

// Runs in the browser only. A name leaves the page only if the visitor copies the link,
// and it sits after the # there, which browsers don't send to the server.
export default function LuckyChecker() {
  const [text, setText] = useState("");
  const [days, setDays] = useState<DayId[]>([]);
  const [readings, setReadings] = useState<Record<string, string>>({}); // corrected Thai readings
  const [phase, setPhase] = useState<"idle" | "cast" | "done">("idle");
  const [open, setOpen] = useState(0);
  const [birth, setBirth] = useState({ date: "", time: "" });
  const [note, setNote] = useState("");
  const [copied, setCopied] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const dustCanvas = useRef<HTMLCanvasElement>(null);
  const wheelCanvas = useRef<HTMLCanvasElement>(null);
  const dust = useRef<ReturnType<typeof createDust> | null>(null);
  const wheel = useRef<ReturnType<typeof createWheel> | null>(null);
  const spellCanvas = useRef<HTMLCanvasElement>(null);
  const finishSpell = useRef<(() => void) | null>(null);
  const goButton = useRef<HTMLButtonElement>(null);
  const [spell, setSpell] = useState(false); // the full-page version is on screen

  useEffect(() => {
    const d = (dust.current = createDust(dustCanvas.current!));
    const w = (wheel.current = createWheel(wheelCanvas.current!, motionOn));
    const unsub = onPrefChange(w.run);
    return () => { unsub(); d.stop(); w.stop(); };
  }, []);

  useEffect(() => {
    const q = new URLSearchParams(location.hash.slice(1));
    const name = q.get("n")?.slice(0, 200);
    if (!name) return;
    const known = (q.get("d") ?? "").split(",").filter((d): d is DayId => DAYS.some((x) => x.id === d));
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the link is only readable in the browser
    setText(name);
    setDays(known);
    setReadings(Object.fromEntries(q.getAll("r").map((r) => r.split("|")).filter((r) => r.length === 2)));
    setPhase("done");
  }, []);

  const names = toNames(text);
  const all = names.map((n) => checkName(n, days, readings[n]));
  const current = all[Math.min(open, all.length - 1)];
  const results = phase === "done" ? all : [];
  const result = results.length ? current : undefined;
  const shared = result && days.length ? sharedLetters(days) : null;
  const born = dayFromBirth(birth.date, birth.time);
  const toggle = (id: DayId) => { setDays((d) => (d.includes(id) ? d.filter((x) => x !== id) : [...d, id])); setCopied(""); };

  // The wheel follows what is typed and picked.
  const name = current?.name ?? "", reading = current?.reading ?? "", total = current?.total ?? 0;
  const avoid = days.map(avoidGroup).join();
  useEffect(() => {
    if (phase === "cast") return;
    wheel.current?.set({ name, reading, total, avoid: avoid ? avoid.split(",").map(Number) : [] }, phase === "done");
  }, [name, reading, total, avoid, phase]);

  const type = (e: React.ChangeEvent<HTMLInputElement>) => {
    const el = e.target, longer = el.value.length > text.length;
    setText(el.value); setOpen(0); setPhase("idle"); setCopied(""); setNote("");
    if (!longer || !motionOn() || !dustCanvas.current) return;
    // Stars from where the next letter goes.
    const c = dustCanvas.current.getContext("2d")!, s = getComputedStyle(el), a = el.getBoundingClientRect(), b = dustCanvas.current.getBoundingClientRect();
    c.font = `${s.fontWeight} ${s.fontSize} ${s.fontFamily}`;
    const before = el.value.slice(0, el.selectionStart ?? undefined), wide = c.measureText(before).width;
    // The letter just typed. A Thai mark can't stand alone, so it comes with the letter it sits on.
    const letter = before.match(/[^ัำิ-ฺ็-๎][ัำิ-ฺ็-๎]*$/u)?.[0] ?? "";
    dust.current?.pop(a.left - b.left + Math.min(parseFloat(s.paddingLeft) + wide, a.width - 14), a.top - b.top + a.height / 2, letter);
  };

  const check = (e: React.FormEvent) => {
    e.preventDefault();
    if (phase === "cast") return;
    if (!current) { setNote("พิมพ์ชื่อก่อน แล้วกดตรวจอีกครั้ง"); input.current?.focus(); return; }
    setNote(""); setCopied(""); setPhase("cast");
    input.current?.blur(); // puts a phone's keyboard away
    if (motionOn() && hasWebGL()) { setSpell(true); return; }
    castSmall();
  };

  // The small version, on the wheel in the page: for phones without 3D, or if it fails to load.
  const castSmall = () => {
    setSpell(false);
    wheelCanvas.current?.scrollIntoView({ block: "center", behavior: motionOn() ? "smooth" : "instant" });
    wheel.current?.cast({ name, reading, total, avoid: days.map(avoidGroup) }, () => setPhase("done"));
  };
  const small = useRef(castSmall);
  useEffect(() => { small.current = castSmall; });

  // The full-page 3D version.
  const latest = { name, reading, total, avoid: days.map(avoidGroup), verdict: current?.meaning ? TONES[current.meaning.tone] : "", tone: current?.meaning?.tone ?? "" };
  const spellInput = useRef(latest);
  useEffect(() => { if (!spell) spellInput.current = latest; });
  useEffect(() => {
    if (!spell) return;
    let gone = false;
    const root = document.documentElement, { verdict, tone, ...cast } = spellInput.current;
    const r = goButton.current!.getBoundingClientRect();
    root.style.setProperty("--spell-y", `${window.scrollY + window.innerHeight / 2}px`);
    root.classList.add("casting");
    const done = () => {
      if (gone) return;
      root.classList.remove("casting");
      setPhase("done");
      setSpell(false);
      requestAnimationFrame(() => wheelCanvas.current?.scrollIntoView({ block: "start", behavior: "smooth" }));
    };
    const slow = new Promise<null>((ok) => setTimeout(() => ok(null), 3000));
    Promise.race([loadSpell(), slow]).then((m) => {
      if (gone) return;
      if (!m) throw new Error("slow");
      finishSpell.current = m.playSpell(spellCanvas.current!, { cast, verdict, tone, from: { x: r.left + r.width / 2, y: r.top + r.height / 2 }, font: getComputedStyle(document.body).fontFamily, done });
    }).catch(() => { if (!gone) { root.classList.remove("casting"); small.current(); } });
    const esc = (e: KeyboardEvent) => e.key === "Escape" && finishSpell.current?.();
    const hold = (e: Event) => e.preventDefault();
    window.addEventListener("keydown", esc);
    window.addEventListener("wheel", hold, { passive: false });
    window.addEventListener("touchmove", hold, { passive: false });
    return () => {
      gone = true;
      root.classList.remove("casting");
      window.removeEventListener("keydown", esc);
      window.removeEventListener("wheel", hold);
      window.removeEventListener("touchmove", hold);
      finishSpell.current?.();
      finishSpell.current = null;
    };
  }, [spell]);

  const copy = async () => {
    const q = new URLSearchParams({ n: names.join(","), d: days.join(",") });
    names.forEach((n) => { if (readings[n] !== undefined && needsReading(n)) q.append("r", `${n}|${readings[n]}`); });
    const url = `${location.origin}${location.pathname}#${q}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied("คัดลอกลิงก์แล้ว ส่งให้หุ้นส่วนได้เลย");
    } catch {
      setCopied(url);
    }
  };

  return (
    <div className="lucky">
      <form onSubmit={check}>
        <div className="lucky-name">
          <label htmlFor="lucky-name"><b>ชื่อร้าน ชื่อแบรนด์ หรือชื่อบริษัท</b></label>
          <div className="lucky-field">
            <input id="lucky-name" ref={input} value={text} onChange={type} onFocus={() => { if (motionOn()) loadSpell().catch(() => {}); }} maxLength={200} placeholder="เช่น ละไมเล, jozzbrewery" autoComplete="off" autoCapitalize="off" spellCheck={false} enterKeyHint="go" aria-describedby="lucky-hint" />
            <canvas ref={dustCanvas} aria-hidden="true" />
          </div>
          <small id="lucky-hint" className="muted">ได้ทั้งไทยและอังกฤษ เทียบได้ {MAX} ชื่อ คั่นด้วยเครื่องหมาย , ไม่ต้องใส่คำว่า บริษัท หรือ จำกัด</small>
        </div>
        <fieldset>
          <legend><b>วันเกิดเจ้าของ</b> <small className="muted">มีหุ้นส่วน เลือกได้หลายวัน</small></legend>
          <div className="lucky-days">
            {DAYS.map((d) => (
              <button key={d.id} type="button" aria-pressed={days.includes(d.id)} onClick={() => toggle(d.id)}>{d.day}</button>
            ))}
          </div>
          <details className="lucky-birth">
            <summary>ไม่รู้ว่าเกิดวันอะไร?</summary>
            <div>
              <label>วันเดือนปีเกิด<input type="date" value={birth.date} onChange={(e) => setBirth({ ...birth, date: e.target.value })} /></label>
              <label>เวลาเกิด ถ้ารู้<input type="time" value={birth.time} onChange={(e) => setBirth({ ...birth, time: e.target.value })} /></label>
              {born && (
                <button type="button" className="btn" disabled={days.includes(born)} onClick={() => toggle(born)}>
                  {days.includes(born) ? "เลือกแล้ว: " : "ใช้ "}{DAYS.find((d) => d.id === born)!.day}
                </button>
              )}
            </div>
            <small className="muted">ทางโหราศาสตร์ไทยเริ่มวันใหม่ตอน 6 โมงเช้า และวันพุธแบ่งกลางคืนตั้งแต่ 6 โมงเย็น</small>
          </details>
        </fieldset>
        <div className="lucky-go">
          <button ref={goButton} type="submit" className="btn spell" aria-disabled={phase === "cast"}><Sparkles size={20} />{phase === "cast" ? "กำลังตรวจ" : "ตรวจชื่อ"}</button>
          <span role="status" className="muted">{note}</span>
        </div>
      </form>

      <div className={`lucky-stage ${phase}`} onClick={() => wheel.current?.skip()}>
        <canvas ref={wheelCanvas} aria-hidden="true" />
      </div>

      {spell && createPortal(
        <div className="spell-page" onClick={() => finishSpell.current?.()}>
          <canvas ref={spellCanvas} aria-hidden="true" />
          <p className="label">แตะเพื่อข้าม</p>
        </div>,
        document.body,
      )}

      <div aria-live="polite" className="lucky-result">
        {results.length > 1 && (
          <table className="lucky-table lucky-compare">
            <thead><tr><th>ชื่อ</th><th>อักษรกาลกิณี</th><th>ผลรวม</th><th>จำง่าย</th></tr></thead>
            <tbody>
              {results.map((r, i) => (
                <tr key={r.name} aria-selected={r === result}>
                  <td><button type="button" className="u" onClick={() => setOpen(i)}>{r.name}</button></td>
                  <td>{!days.length ? "เลือกวันเกิด" : !r.hasThai ? "ใส่คำอ่านไทย" : r.clashes ? `ชน ${r.clashes} จาก ${days.length} วัน` : "ไม่มี"}</td>
                  <td>{r.total || "–"}{r.meaning && <small className="muted"> {TONES[r.meaning.tone]}</small>}</td>
                  <td>{r.brandOk}/{r.brand.length}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {result && (
          <div className="lucky-out" key={result.name}>
            <section>
              <h2 className="h3">{result.name}: ตามความเชื่อ</h2>
              {result.guessed && (
                <label className="lucky-read">
                  <b>คำอ่านไทย</b>
                  <input value={readings[result.name] ?? thaiReading(result.name)} onChange={(e) => { setReadings({ ...readings, [result.name]: e.target.value }); setCopied(""); }} maxLength={120} autoComplete="off" />
                  <small className="muted">{result.reading ? "เราเดาคำอ่านให้ ถ้าไม่ตรงแก้ได้เลย ผลจะเปลี่ยนตาม" : "เราอ่านชื่อนี้ไม่ได้ พิมพ์คำอ่านเป็นภาษาไทยเพื่อดูผล"}</small>
                </label>
              )}
              {!days.length && <p>เลือกวันเกิดเจ้าของด้านบน เพื่อดูอักษรกาลกิณีและสีมงคล</p>}
              {result.hasThai && result.byDay.map((d) => (
                <div key={d.day} className="lucky-day">
                  <Row ok={!d.avoid.length}>
                    <b>คนเกิด{d.day}: </b>{d.avoid.length ? `มีอักษรกาลกิณี ${showLetters(d.avoid)}` : "ไม่มีอักษรกาลกิณี"}
                  </Row>
                  <ul>{d.roles.map((r) => <li key={r.name}><b>{r.name}</b> ({r.meaning}): {showLetters(r.letters)}</li>)}</ul>
                </div>
              ))}
              {result.meaning && (
                <div className={`lucky-sum is-${result.meaning.tone}`}>
                  <b>{result.total}</b>
                  <p><span className="tag">{TONES[result.meaning.tone]}</span>{result.meaning.text}</p>
                </div>
              )}
              {result.meaning && (
                <p className="lucky-note muted"><Info size={16} /><span>
                  {result.meaning.n !== result.total && `ผลรวมเกิน 100 จึงดูจากเลข ${result.meaning.n} `}ผลรวมคิดจากตัวอักษรที่พิมพ์ แต่ละสำนักให้ความหมายไม่เหมือนกัน
                </span></p>
              )}
            </section>
            <section>
              <h2 className="h3">{result.name}: ตามหลักการตั้งชื่อแบรนด์</h2>
              {result.brand.map((b) => <Row key={b.good} ok={b.ok}>{b.ok ? b.good : b.bad}</Row>)}
              <p className="muted">เป็นการเช็กเบื้องต้น ยังไม่ได้เช็กว่าชื่อซ้ำกับใคร</p>
            </section>
          </div>
        )}
        {shared && (
          <div className="lucky-out">
            <section>
              <h2 className="h3">{days.length > 1 ? "อักษรที่ไม่ชนกับใครเลย" : "อักษรที่ใช้ได้"}</h2>
              <p className="lucky-letters">{shared.consonants.length ? shared.consonants.join(" ") : "ไม่มีพยัญชนะที่ผ่านทุกวันเกิด"}</p>
              <p className="muted">{shared.vowelsOk ? "ใช้สระและ อ ได้" : "ตำราให้เลี่ยงสระและ อ"}</p>
            </section>
            <section>
              <h2 className="h3">สีสำหรับโลโก้และหน้าร้าน</h2>
              {days.map(colorsFor).map((c) => (
                <div key={c.day} className="lucky-day">
                  <p><b>คนเกิด{c.day}</b></p>
                  <ul>
                    {c.use.map((u) => <li key={u.role}><Swatch hex={u.hex} /><b>{u.role}</b> ({u.meaning}): {u.color}</li>)}
                    <li><Swatch hex={c.avoid.hex} /><b>ให้เลี่ยง</b>: {c.avoid.color}</li>
                  </ul>
                </div>
              ))}
            </section>
          </div>
        )}
        {result && (
          <div className="lucky-share">
            <button type="button" className="btn" onClick={copy}>คัดลอกลิงก์ผลนี้</button>
            <span role="status" className="muted">{copied}</span>
          </div>
        )}
      </div>
    </div>
  );
}
