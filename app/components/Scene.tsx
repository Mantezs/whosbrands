"use client";
import { useEffect, useRef } from "react";
import { motionOn, onPrefChange } from "./Toggles";

// A scroll-driven section. While it is near the screen it writes
//   --p      0..1, eased progress through the section
//   --v     -1..1, eased scroll speed
//   data-at  which of `steps` equal parts we are in
// and CSS does the rest. Nothing runs when motion is off.
//
// Inside a scene, a `data-goto="n"` element scrolls to step n when clicked.
export default function Scene({
  children,
  steps = 1,
  reading = false,
  className = "",
  outside,
  ...rest
}: {
  children: React.ReactNode;
  steps?: number;
  /** Not pinned: progress runs as the block passes through the middle of the screen. */
  reading?: boolean;
  /** Placed in the section itself, not in the pinned part. */
  outside?: React.ReactNode;
} & React.HTMLAttributes<HTMLElement>) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0, last = 0, p = -1, v = 0, y = 0, near = false;

    const target = () => {
      const r = el.getBoundingClientRect(), vh = window.innerHeight;
      const t = reading ? (vh * 0.85 - r.top) / (r.height + vh * 0.35) : -r.top / Math.max(1, r.height - vh);
      return Math.max(0, Math.min(1, t));
    };
    const paint = () => {
      el.style.setProperty("--p", p.toFixed(4));
      el.style.setProperty("--v", v.toFixed(3));
      const at = String(Math.min(steps - 1, Math.floor(p * steps)));
      if (el.dataset.at !== at) el.dataset.at = at;
    };
    const frame = (now: number) => {
      const dt = Math.min(3, (now - last) / 16.7 || 1);
      last = now;
      const t = target();
      const np = Math.abs(t - p) < 0.0002 ? t : p + (t - p) * (1 - Math.pow(0.84, dt));
      const speed = Math.max(-1, Math.min(1, (window.scrollY - y) / dt / 60));
      y = window.scrollY;
      const nv = Math.abs(speed - v) < 0.002 ? speed : v + (speed - v) * 0.1 * dt;
      if (np !== p || nv !== v) { p = np; v = nv; paint(); }
      raf = requestAnimationFrame(frame);
    };
    const run = () => {
      cancelAnimationFrame(raf);
      if (!near || !motionOn()) return;
      p = target(); y = window.scrollY; last = performance.now();
      paint();
      raf = requestAnimationFrame(frame);
    };

    const go = (to: number, behavior: ScrollBehavior) =>
      window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top + to * (el.offsetHeight - window.innerHeight), behavior });
    const click = (e: MouseEvent) => {
      const step = (e.target as Element).closest<HTMLElement>("[data-goto]");
      if (step && motionOn() && el.offsetHeight > window.innerHeight * 1.5) go((Number(step.dataset.goto) + 0.5) / steps, "smooth");
    };
    const io = new IntersectionObserver(([e]) => { near = e.isIntersecting; run(); }, { rootMargin: "20% 0px" });
    io.observe(el);
    const unsub = onPrefChange(run);
    el.addEventListener("click", click);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      unsub();
      el.removeEventListener("click", click);
    };
  }, [steps, reading]);

  return (
    <section ref={ref} className={`scene ${className}`} data-at="0" {...rest}>
      {outside}{reading ? children : <div className="pin">{children}</div>}
    </section>
  );
}
