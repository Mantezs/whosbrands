"use client";
import { useEffect, useState } from "react";
import { Check, TriangleAlert } from "lucide-react";
import { DAYS, checkName, colorsFor, dayFromBirth, sharedLetters, showLetters, type DayId } from "../lib/luckyName";

const MAX = 5;
const Row = ({ ok, children }: { ok: boolean; children: React.ReactNode }) => (
  <p className={ok ? "good" : "bad"}>{ok ? <Check size={18} /> : <TriangleAlert size={18} />}<span>{children}</span></p>
);
const Swatch = ({ hex }: { hex: string }) => <i className="swatch" style={{ background: hex }} aria-hidden="true" />;

// Runs in the browser only. A name leaves the page only if the visitor copies the link,
// and it sits after the # there, which browsers don't send to the server.
export default function LuckyChecker() {
  const [text, setText] = useState("");
  const [days, setDays] = useState<DayId[]>([]);
  const [open, setOpen] = useState(0);
  const [birth, setBirth] = useState({ date: "", time: "" });
  const [copied, setCopied] = useState("");

  useEffect(() => {
    const q = new URLSearchParams(location.hash.slice(1));
    const known = (q.get("d") ?? "").split(",").filter((d): d is DayId => DAYS.some((x) => x.id === d));
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the link is only readable in the browser
    if (q.get("n")) setText(q.get("n")!.slice(0, 200));
    if (known.length) setDays(known);
  }, []);

  const names = [...new Set(text.split(/[,\n]/).map((n) => n.trim()).filter(Boolean))].slice(0, MAX);
  const results = days.length ? names.map((n) => checkName(n, days)) : [];
  const result = results[Math.min(open, results.length - 1)];
  const shared = days.length ? sharedLetters(days) : null;
  const born = dayFromBirth(birth.date, birth.time);
  const toggle = (id: DayId) => setDays((d) => (d.includes(id) ? d.filter((x) => x !== id) : [...d, id]));

  const copy = async () => {
    const url = `${location.origin}${location.pathname}#${new URLSearchParams({ n: names.join(","), d: days.join(",") })}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied("คัดลอกลิงก์แล้ว ส่งให้หุ้นส่วนได้เลย");
    } catch {
      setCopied(url);
    }
  };

  return (
    <div className="lucky">
      <label className="lucky-name">
        <b>ชื่อร้าน ชื่อแบรนด์ หรือชื่อบริษัท</b>
        <input value={text} onChange={(e) => { setText(e.target.value); setOpen(0); setCopied(""); }} maxLength={200} placeholder="เช่น ละไมเล, ตำลานทอง" autoComplete="off" />
        <small className="muted">เทียบได้ {MAX} ชื่อ คั่นด้วยเครื่องหมาย , ไม่ต้องใส่คำว่า บริษัท หรือ จำกัด</small>
      </label>
      <fieldset>
        <legend><b>วันเกิดเจ้าของ</b> <small className="muted">มีหุ้นส่วน เลือกได้หลายวัน</small></legend>
        <div className="lucky-days">
          {DAYS.map((d) => (
            <button key={d.id} type="button" aria-pressed={days.includes(d.id)} onClick={() => { toggle(d.id); setCopied(""); }}>{d.day}</button>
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

      <div aria-live="polite" className="lucky-result">
        {!result && !shared && <p className="muted">พิมพ์ชื่อและเลือกวันเกิด ผลจะขึ้นตรงนี้ทันที</p>}
        {results.length > 1 && (
          <table className="lucky-table lucky-compare">
            <thead><tr><th>ชื่อ</th><th>อักษรกาลกิณี</th><th>ผลรวม</th><th>จำง่าย</th></tr></thead>
            <tbody>
              {results.map((r, i) => (
                <tr key={r.name} aria-selected={r === result}>
                  <td><button type="button" className="u" onClick={() => setOpen(i)}>{r.name}</button></td>
                  <td>{!r.hasThai ? "ใช้คำอ่านไทย" : r.clashes ? `ชน ${r.clashes} จาก ${days.length} วัน` : "ไม่มี"}</td>
                  <td>{r.total}</td>
                  <td>{r.brandOk}/{r.brand.length}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {result && (
          <div className="lucky-out">
            <section>
              <h2 className="h3">{result.name}: ตามความเชื่อ</h2>
              {!result.hasThai && <p>ตำราทักษาใช้กับตัวอักษรไทย ลองพิมพ์ชื่อตามคำอ่านภาษาไทยเพื่อดูอักษรกาลกิณี</p>}
              {result.hasThai && result.byDay.map((d) => (
                <div key={d.day} className="lucky-day">
                  <Row ok={!d.avoid.length}>
                    <b>คนเกิด{d.day}: </b>{d.avoid.length ? `มีอักษรกาลกิณี ${showLetters(d.avoid)}` : "ไม่มีอักษรกาลกิณี"}
                  </Row>
                  <ul>{d.roles.map((r) => <li key={r.name}><b>{r.name}</b> ({r.meaning}): {showLetters(r.letters)}</li>)}</ul>
                </div>
              ))}
              <p>ผลรวมเลขศาสตร์: <b className="h2">{result.total}</b>{result.meaning && ` ${result.meaning}`}</p>
              {!result.meaning && <p className="muted">ผลรวมนี้ไม่อยู่ในรายการเลขคู่มงคลที่เราใช้อ้างอิง ไม่ได้แปลว่าไม่ดี แต่ละสำนักให้ความหมายไม่เหมือนกัน</p>}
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
