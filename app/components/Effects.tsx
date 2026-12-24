"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { soundOn } from "./Toggles";

// Cursor, scroll reveals and hover sound. The intro loader is pure CSS.
export default function Effects() {
  const path = usePathname();
  const cur = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = cur.current;
    if (!el || !window.matchMedia("(hover: hover)").matches) return;
    let x = 0, y = 0, tx = 0, ty = 0, raf = 0, shown = false;
    const loop = () => {
      x += (tx - x) * 0.24;
      y += (ty - y) * 0.24;
      el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(14px, 14px)`;
      // Sleep once it has caught up; the next pointermove wakes it.
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.2 ? requestAnimationFrame(loop) : 0;
    };
    const move = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!shown) { shown = true; x = tx; y = ty; el.classList.add("on"); }
      const label = (e.target as Element).closest<HTMLElement>("[data-cursor]")?.dataset.cursor ?? "";
      if (label) el.textContent = label;
      el.classList.toggle("has-label", !!label);
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const leave = () => { shown = false; el.classList.remove("on"); };
    window.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Reveal on scroll (re-run on each page)
  useEffect(() => {
    cur.current?.classList.remove("has-label"); // its link belonged to the last page
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        io.unobserve(e.target);
      }),
      { rootMargin: "0px 0px -8% 0px" }
    );
    document.querySelectorAll("[data-reveal]:not(.in)").forEach((i) => io.observe(i));
    return () => io.disconnect();
  }, [path]);

  // Soft blip on hovering links when sound is on
  useEffect(() => {
    let ctx: AudioContext | null = null;
    let lastTarget: Element | null = null;
    const blip = (e: PointerEvent) => {
      const target = (e.target as Element).closest("a, button");
      const entered = target && target !== lastTarget;
      lastTarget = target;
      if (!entered || !soundOn()) return;
      ctx ??= new AudioContext();
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.value = 880 + Math.random() * 220;
      g.gain.setValueAtTime(0.04, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.08);
      o.connect(g).connect(ctx.destination);
      o.start();
      o.stop(ctx.currentTime + 0.09);
    };
    document.addEventListener("pointerover", blip);
    return () => { document.removeEventListener("pointerover", blip); ctx?.close(); };
  }, []);

  return (
    <>
      <div ref={cur} className="cursor label" aria-hidden="true" />
      <div className="loader" aria-hidden="true">
        <i /><i /><span>whosbrand?</span>
      </div>
    </>
  );
}
