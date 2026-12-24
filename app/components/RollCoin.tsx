"use client";
import { useEffect, useRef } from "react";
import { createGlass } from "../lib/glass";
import Coin from "./Coin";
import { motionOn, onPrefChange } from "./Toggles";

// The giant footer wordmark, with a coin that rolls along it after the pointer.
export default function RollCoin() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    const area = el?.closest("footer");
    if (!el || !area) return;
    let raf = 0, seen = false, x = 0.5, tx = 0.5, touched = -1e9;
    const lens = el.querySelector<HTMLCanvasElement>(".word-lens")!;
    const glass = createGlass(lens);
    const word = el.querySelector("span")!;
    let font = "", spacing = "";
    const paint = () => {
      const d = el.querySelector<HTMLElement>(".roller")!.offsetWidth;
      const px = x * (el.offsetWidth - d);
      el.style.setProperty("--x", `${px.toFixed(1)}px`);
      el.style.setProperty("--roll", `${((px / (Math.PI * d)) * 360 - 180).toFixed(1)}deg`); // rolls without slipping
      const size = lens.offsetWidth, cx = px + d / 2, cy = lens.offsetTop + size / 2;
      glass?.(cx, cy, size, 1.25, "#ffd1d6", false, (ctx) => {
        ctx.font = font;
        ctx.letterSpacing = spacing;
        ctx.fillStyle = "#d92632";
        const m = ctx.measureText("w");
        ctx.fillText("whosbrand", word.offsetLeft, word.offsetTop + word.offsetHeight / 2 + (m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2);
      });
    };
    const frame = (now: number) => {
      if (now - touched > 2500) tx = 0.5 + Math.sin(now / 2600) * 0.42; // wander when left alone
      x += (tx - x) * 0.05;
      paint();
      raf = requestAnimationFrame(frame);
    };
    const run = () => {
      cancelAnimationFrame(raf);
      if (seen && motionOn()) raf = requestAnimationFrame(frame);
    };
    const move = (e: PointerEvent) => {
      touched = performance.now();
      tx = Math.max(0, Math.min(1, e.clientX / window.innerWidth));
    };
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; run(); });
    io.observe(el);
    const fit = () => {
      const s = getComputedStyle(word);
      font = `${s.fontWeight} ${s.fontSize} ${s.fontFamily}`;
      spacing = s.letterSpacing;
      paint();
    };
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    document.fonts.ready.then(fit);
    const unsub = onPrefChange(run);
    area.addEventListener("pointermove", move);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      unsub();
      area.removeEventListener("pointermove", move);
    };
  }, []);
  return (
    <div ref={ref} className="bigword" aria-hidden="true">
      <span>whosbrand</span>
      <canvas className="glass word-lens" />
      <div className="roller"><Coin /></div>
    </div>
  );
}
