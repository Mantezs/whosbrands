"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { createGlass } from "../lib/glass";
import { heroScene } from "../lib/heroScene";
import { WORKS } from "../lib/work";
import Coin from "./Coin";
import Scene from "./Scene";
import Showcase from "./Showcase";
import Toggles, { motionOn, onPrefChange } from "./Toggles";

// Opening scene: "Who's Brand" in extruded letters with the coin as its question
// mark. Scrolling opens the coin up into the showcase behind it. Pointer tilt and
// spin are eased in one rAF loop and written as CSS variables, so nothing here
// re-renders while moving.

const EXTRUDE_LAYERS = 14;
const extrudeShadow = Array.from({ length: EXTRUDE_LAYERS }, (_, i) => {
  const d = `${(((i + 1) / EXTRUDE_LAYERS) * 0.075).toFixed(4)}em`;
  return `calc(var(--ex) * ${d}) calc(var(--ey) * ${d}) 0 var(--side)`;
}).join(", ");

const Word3D = ({ text }: { text: string }) => (
  <span className="word3d" style={{ textShadow: extrudeShadow }}>
    {Array.from(text).map((ch, i) => <span key={i} className="letter3d">{ch}</span>)}
  </span>
);

// The names as one unbroken band of text curved round the coin. The line is cut
// into narrow slices set in a circle (not letter by letter, which would break Thai
// vowels). Each slice is printed on both sides, so the far side reads correctly too.
const SLICES = 40;
const RING_TEXT = WORKS.map((w) => `${w.name} • `).join("");

const Ring = () => (
  <span className="ring3d">
    {Array.from({ length: SLICES * 2 }, (_, i) => {
      const back = i >= SLICES;
      const n = i % SLICES;
      return (
        <span
          key={i}
          className={`slice${back ? " back" : ""}`}
          style={{
            "--n": back ? SLICES - 1 - n : n,
            transform: `rotateY(${(n / SLICES) * 360}deg) translateZ(var(--ring-r))${back ? " rotateY(180deg)" : ""}`,
          } as React.CSSProperties}
        >
          <span>{RING_TEXT}</span>
        </span>
      );
    })}
  </span>
);

const ZOOM = 1.3; // how much the glass magnifies

export default function Hero() {
  const root = useRef<HTMLDivElement>(null);
  const kick = useRef<(v: number) => void>(() => {});
  const [pick, setPick] = useState<number | null>(null);

  const ask = () => {
    kick.current(26);
    setPick((p) => (p === null ? Math.floor(Math.random() * WORKS.length) : (p + 1) % WORKS.length));
  };
  const askRef = useRef(ask);
  useEffect(() => { askRef.current = ask; });

  useEffect(() => {
    const el = root.current;
    const grab = el?.querySelector<HTMLElement>(".grab");
    if (!el || !grab) return;
    let tx = 0, ty = 0, x = 0, y = 0; // pointer target and eased position, -1..1
    // The glass slab: it draws a magnified, bent view of the scene under it.
    const first = el.querySelector<HTMLElement>(".hero-first")!;
    const lens = el.querySelector<HTMLCanvasElement>(".lens")!;
    const glass = createGlass(lens);
    const view = heroScene(first, RING_TEXT);
    const lift = view.letterEls.map(() => 0);
    let over = -1; // letter under the pointer
    let spin = 0, spinTo = 0; // extra turn while the coin is hovered
    let size = lens.offsetWidth;
    let words = { x: 0, y: 0, w: 0, h: 0 };
    let held = false; // following the pointer, or drifting over the words by itself
    let lx = 0, ly = 0, gx = 0, gy = 0;
    let coin = 0, ring = 0, vel = 0;
    let raf = 0, last = 0, visible = true;
    let drag: { id: number; x: number; moved: number } | null = null;
    let lastScroll = window.scrollY;

    // Screen position to the opening scene's own pixels (it grows while scrolling).
    const local = (x: number, y: number) => {
      const r = first.getBoundingClientRect(), k = r.width / first.offsetWidth || 1;
      return [(x - r.left) / k, (y - r.top) / k];
    };
    const paintLens = () => {
      lens.style.setProperty("--lx", `${lx.toFixed(1)}px`);
      lens.style.setProperty("--ly", `${ly.toFixed(1)}px`);
      if (Number(el.closest<HTMLElement>(".scene")!.dataset.at) > 6) return; // covered by the next scene
      const pose = { mx: x, my: y, ex: 0.6 - x * 0.7, ey: 0.7 - y * 0.7, coin: coin + spin, ring, lift };
      glass?.(lx, ly, size, ZOOM, view.tint, view.dark, (ctx) => view.paint(ctx, pose, lx, ly, size / ZOOM / 2));
    };
    const drift = (t: number) => {
      gx = words.x + words.w * (0.5 + 0.38 * Math.sin(t / 2900));
      gy = words.y + words.h * (0.5 + 0.26 * Math.sin(t / 2100));
    };

    // Where the coin sits, so the opening circle grows out of it.
    const place = () => {
      const a = el.getBoundingClientRect(), b = grab.getBoundingClientRect();
      el.style.setProperty("--cx", `${(b.left - a.left + b.width / 2).toFixed(1)}px`);
      el.style.setProperty("--cy", `${(b.top - a.top + b.height / 2).toFixed(1)}px`);
      // Length of the names in em, so the band can be sized to close exactly.
      const band = el.querySelector<HTMLElement>(".slice > span")!;
      el.style.setProperty("--len", (band.offsetWidth / parseFloat(getComputedStyle(band).fontSize)).toFixed(3));
      const [top, bottom] = [...first.querySelectorAll(".word3d")].map((w) => w.getBoundingClientRect());
      const [x0, y0] = local(top.left, top.top), [x1, y1] = local(Math.max(top.right, bottom.right), bottom.bottom);
      words = { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
      size = lens.offsetWidth;
      view.measure();
      if (!held && !lx) { drift(0); lx = gx; ly = gy; }
      paintLens();
    };
    const paint = () => {
      const s = el.style;
      s.setProperty("--mx", x.toFixed(3));
      s.setProperty("--my", y.toFixed(3));
      s.setProperty("--ex", (0.6 - x * 0.7).toFixed(2));
      s.setProperty("--ey", (0.7 - y * 0.7).toFixed(2));
      s.setProperty("--coin", `${(coin % 360).toFixed(2)}deg`);
      s.setProperty("--ring", `${(ring % 360).toFixed(2)}deg`);
    };
    const frame = (now: number) => {
      const dt = Math.min(3, (now - last) / 16.7 || 1); // in 60fps frames
      last = now;
      const ease = 1 - Math.pow(0.9, dt);
      x += (tx - x) * ease;
      y += (ty - y) * ease;
      if (!drag) {
        coin += vel * dt;
        ring += (vel * 0.35 + 0.12) * dt;
        vel *= Math.pow(0.95, dt);
        // Once slow, settle back to showing a face.
        if (Math.abs(vel) < 1.2) coin += (Math.round(coin / 180) * 180 - coin) * 0.05 * dt;
      }
      paint();
      if (!held) drift(now);
      const chase = 1 - Math.pow(held ? 0.74 : 0.95, dt);
      lx += (gx - lx) * chase;
      ly += (gy - ly) * chase;
      lift.forEach((l, i) => { lift[i] = l + ((i === over ? 1 : 0) - l) * (1 - Math.pow(0.82, dt)); });
      spin += (spinTo - spin) * (1 - Math.pow(0.92, dt));
      paintLens();
      raf = requestAnimationFrame(frame);
    };
    const run = () => {
      cancelAnimationFrame(raf);
      if (visible && motionOn()) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    kick.current = (v) => {
      if (motionOn()) vel += v;
      else { coin += 180; paint(); paintLens(); }
    };

    const look = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const t = e.target as Element;
      held = first.contains(t) || !!t.closest(".header");
      // Out of the way of anything you can press.
      lens.classList.toggle("off", !!t.closest("a, button"));
      over = view.letterEls.indexOf(t as HTMLElement);
      spinTo = t.closest(".grab") ? 360 : 0;
      if (!held) return;
      [gx, gy] = local(e.clientX, e.clientY);
      if (!motionOn()) { lx = gx; ly = gy; paintLens(); }
    };
    const aim = (e: PointerEvent) => {
      look(e);
      if (!motionOn()) return;
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const rest = () => { tx = 0; ty = 0; held = false; over = -1; spinTo = 0; };
    const down = (e: PointerEvent) => {
      if (e.button !== 0) return;
      drag = { id: e.pointerId, x: e.clientX, moved: 0 };
      vel = 0;
      grab.setPointerCapture(e.pointerId);
      grab.classList.add("dragging");
    };
    const move = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.x;
      drag.x = e.clientX;
      drag.moved += Math.abs(dx);
      coin += dx * 0.9;
      ring += dx * 0.35;
      vel = dx * 0.9;
      if (!motionOn()) { paint(); paintLens(); }
    };
    const up = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      const tapped = drag.moved < 5 && e.type === "pointerup";
      drag = null;
      grab.classList.remove("dragging");
      if (!motionOn()) vel = 0;
      if (tapped) askRef.current();
    };
    const scroll = () => {
      const d = window.scrollY - lastScroll;
      lastScroll = window.scrollY;
      if (!drag && motionOn()) vel = Math.max(-22, Math.min(22, vel + d * 0.012));
    };

    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; run(); });
    io.observe(el);
    const ro = new ResizeObserver(place);
    ro.observe(el);
    document.fonts.ready.then(place);
    // The small text and buttons in the glass follow the real ones.
    let settle = 0;
    const mo = new MutationObserver(() => { clearTimeout(settle); place(); settle = window.setTimeout(place, 600); });
    mo.observe(first.querySelector(".hero-foot")!, { subtree: true, childList: true, characterData: true, attributes: true });
    const unsub = onPrefChange(() => { run(); place(); });
    window.addEventListener("pointermove", aim);
    window.addEventListener("scroll", scroll, { passive: true });
    document.documentElement.addEventListener("pointerleave", rest);
    grab.addEventListener("pointerdown", down);
    grab.addEventListener("pointermove", move);
    grab.addEventListener("pointerup", up);
    grab.addEventListener("pointercancel", up);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      mo.disconnect();
      clearTimeout(settle);
      unsub();
      window.removeEventListener("pointermove", aim);
      window.removeEventListener("scroll", scroll);
      document.documentElement.removeEventListener("pointerleave", rest);
      grab.removeEventListener("pointerdown", down);
      grab.removeEventListener("pointermove", move);
      grab.removeEventListener("pointerup", up);
      grab.removeEventListener("pointercancel", up);
    };
  }, []);

  const work = pick === null ? null : WORKS[pick];

  return (
    <Scene id="top" className="hero" steps={12} data-tone="clear" outside={<span id="work" className="work-at" data-spy />}>
      <div ref={root} className="hero-in">
        <div className="hero-first">
          <div className="front">
            <div className="hero-intro">
              <h1 className="label">รับคิดชื่อแบรนด์ · ตั้งชื่อแบรนด์<br />Brand Naming Studio Bangkok</h1>
              <p className="muted">เรารับคิดชื่อแบรนด์และตั้งชื่อแบรนด์ ที่ทำให้คนต้องหยุดดู จดจำ และอยากรู้จักคุณ</p>
              <Link href="/lucky-name-checker" className="pill new-tool" data-cursor="Try it">
                <span className="chip">ใหม่</span>ตรวจชื่อร้านมงคลตามวันเกิด ฟรี<span className="arrow">→</span>
              </Link>
            </div>
            <div className="badges" aria-hidden="true"><i>?</i><i>?</i><i>?</i></div>
            <div className="words" role="img" aria-label="Who's Brand?">
              <Word3D text="Who's" />
              <span className="line2">
                <Word3D text="Brand" />
                <span className="grab" data-cursor="Spin me" aria-hidden="true">
                  <span className="world"><Ring /><Coin /></span>
                </span>
              </span>
            </div>
            <div className="hero-foot">
              <p className="h1">Make them ask.</p>
              <div className="ask label" aria-live="polite">
                <button type="button" onClick={ask} className="chip">{work ? "Another" : "Flip"}</button>
                {work ? (
                  <Link key={work.slug} href={`/work/${work.slug}`} className="ask-name" data-cursor="The story">
                    <b>{work.name}</b> <span className="muted">{work.category} →</span>
                  </Link>
                ) : (
                  <span className="muted">Drag the coin, or flip it for a name</span>
                )}
              </div>
              <Toggles />
            </div>
          </div>
          <canvas className="glass lens" aria-hidden="true" />
        </div>
        <Showcase />
      </div>
    </Scene>
  );
}
