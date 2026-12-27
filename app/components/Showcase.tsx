"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { WORKS } from "../lib/work";
import Tilt from "./Tilt";
import { motionOn } from "./Toggles";

const EVERY = 3400; // ms between automatic turns

// The names we've made, on a card that turns over to show the next one.
export default function Showcase() {
  const root = useRef<HTMLDivElement>(null);
  // `turn` counts half turns; the side facing us is turn % 2.
  const [{ turn, sides }, setCard] = useState({ turn: 0, sides: [0, 1] });
  const at = sides[turn % 2];
  const work = WORKS[at];

  const show = (next: number) =>
    setCard((c) => {
      if (next === c.sides[c.turn % 2]) return c;
      const sides = [...c.sides];
      sides[(c.turn + 1) % 2] = next;
      return { turn: c.turn + 1, sides };
    });

  // Turns by itself while on screen, unless someone is using it.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let seen = false;
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; });
    io.observe(el);
    const t = setTimeout(() => {
      if (seen && motionOn() && !document.hidden && !el.matches(":has(.screen:hover, .guide:hover, :focus-visible)")) show((at + 1) % WORKS.length);
      else setCard((c) => ({ ...c })); // look again later
    }, EVERY);
    return () => { clearTimeout(t); io.disconnect(); };
  }, [turn, sides, at]);

  return (
    <div ref={root} className="show">
      <div className="marquee" aria-hidden="true">
        <div className="marquee-in">
          {[0, 1, 2, 3].map((i) => <span key={i}>Make them ask<i>?</i>Whosbrand<i>?</i></span>)}
        </div>
      </div>
      <div className="show-row">
        <div className="guide label">
          <h2>Names we’ve made · ผลงาน</h2>
          <ol>
            {WORKS.map((w, i) => (
              <li key={w.slug}>
                <Link href={`/work/${w.slug}`} aria-current={i === at ? "true" : undefined} onPointerEnter={(e) => e.pointerType === "mouse" && show(i)} onFocus={() => show(i)}>
                  <span>{String(i + 1).padStart(2, "0")}</span>{w.name}
                </Link>
              </li>
            ))}
          </ol>
        </div>
        <Link href={`/work/${work.slug}`} className="screen" data-cursor="The story" aria-label={`${work.name}, read the story`}>
          <Tilt max={10}>
            <div className="turner" style={{ transform: `rotateY(${turn * -180}deg)` }}>
              {sides.map((s, i) => (
                <div key={i} className={`side side-${i}`}>
                  <img src={WORKS[s].img} alt={`${WORKS[s].name}, ตัวอย่างงานตั้งชื่อแบรนด์${WORKS[s].categoryTh} โดย Whosbrand`} />
                </div>
              ))}
            </div>
          </Tilt>
        </Link>
        <div className="show-now">
          <p className="label muted">{work.category} · {work.categoryTh}</p>
          <p className="h3">{work.name}</p>
          <p className="muted show-story">{work.story}</p>
          <div className="show-btns label">
            <Link href={`/work/${work.slug}`} className="chip">Read the story →</Link>
            <button type="button" className="pill" onClick={() => show((at + 1) % WORKS.length)}>Next name</button>
          </div>
        </div>
      </div>
    </div>
  );
}
