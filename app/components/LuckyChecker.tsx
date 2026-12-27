"use client";
import { useState } from "react";
import { Check, TriangleAlert } from "lucide-react";
import { DAYS, checkName, type DayId } from "../lib/luckyName";

// A lone vowel or tone mark needs a dotted circle to be readable.
const show = (c: string) => (/[ัิ-ฺ็-๎]/.test(c) ? `◌${c}` : c);

// Runs in the browser only: the name is never sent anywhere.
export default function LuckyChecker() {
  const [name, setName] = useState("");
  const [days, setDays] = useState<DayId[]>([]);
  const ready = name.trim() !== "" && days.length > 0;
  const result = ready ? checkName(name, days) : null;
  const toggle = (id: DayId) => setDays((d) => (d.includes(id) ? d.filter((x) => x !== id) : [...d, id]));

  return (
    <div className="lucky">
      <label className="lucky-name">
        <b>ชื่อร้าน ชื่อแบรนด์ หรือชื่อบริษัท</b>
        <input value={name} onChange={(e) => setName(e.target.value)} maxLength={60} placeholder="เช่น ละไมเล" autoComplete="off" />
        <small className="muted">ไม่ต้องใส่คำว่า บริษัท ร้าน หรือ จำกัด</small>
      </label>
      <fieldset>
        <legend><b>วันเกิดเจ้าของ</b> <small className="muted">มีหุ้นส่วน เลือกได้หลายวัน</small></legend>
        <div className="lucky-days">
          {DAYS.map((d) => (
            <button key={d.id} type="button" aria-pressed={days.includes(d.id)} onClick={() => toggle(d.id)}>{d.day}</button>
          ))}
        </div>
      </fieldset>

      <div aria-live="polite">
        {!result && <p className="muted">พิมพ์ชื่อและเลือกวันเกิด ผลจะขึ้นตรงนี้ทันที</p>}
        {result && (
          <div className="lucky-out">
            <section>
              <h2 className="h3">ตามความเชื่อ</h2>
              {!result.hasThai && <p>ตำราทักษาใช้กับตัวอักษรไทย ลองพิมพ์ชื่อตามคำอ่านภาษาไทยเพื่อดูอักษรกาลกิณี</p>}
              {result.hasThai && result.byDay.map((d) => (
                <div key={d.day} className="lucky-day">
                  <p className={d.avoid.length ? "bad" : "good"}>
                    {d.avoid.length ? <TriangleAlert size={18} /> : <Check size={18} />}
                    <span>
                      <b>คนเกิด{d.day}: </b>
                      {d.avoid.length ? `มีอักษรกาลกิณี ${d.avoid.map(show).join(" ")}` : "ไม่มีอักษรกาลกิณี"}
                    </span>
                  </p>
                  <ul>
                    {d.roles.map((r) => <li key={r.name}><b>{r.name}</b> ({r.meaning}): {r.letters.map(show).join(" ")}</li>)}
                  </ul>
                </div>
              ))}
              <p>ผลรวมเลขศาสตร์: <b className="h2">{result.total}</b></p>
              <p className="muted">ความหมายของผลรวมต่างกันไปในแต่ละสำนัก เราจึงแสดงเฉพาะตัวเลขให้นำไปเทียบกับตำราที่คุณเชื่อ</p>
            </section>
            <section>
              <h2 className="h3">ตามหลักการตั้งชื่อแบรนด์</h2>
              {result.brand.map((b) => (
                <p key={b.good} className={b.ok ? "good" : "bad"}>
                  {b.ok ? <Check size={18} /> : <TriangleAlert size={18} />}<span>{b.ok ? b.good : b.bad}</span>
                </p>
              ))}
              <p className="muted">เป็นการเช็กเบื้องต้น ยังไม่ได้เช็กว่าชื่อซ้ำกับใคร</p>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
