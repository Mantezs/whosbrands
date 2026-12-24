"use client";
import { useRef } from "react";
import { motionOn } from "./Toggles";

// Tilts toward the pointer in 3D. Values go straight to CSS variables, so moving the pointer doesn't re-render React.
export default function Tilt({
  children,
  className = "",
  max = 14,
}: {
  children: React.ReactNode;
  className?: string;
  /** Strongest tilt in degrees; use less for big cards. */
  max?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const set = (rx: number, ry: number) => {
    ref.current?.style.setProperty("--rx", `${rx}deg`);
    ref.current?.style.setProperty("--ry", `${ry}deg`);
  };
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || e.pointerType === "touch" || !motionOn()) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    set((0.5 - py) * max, (px - 0.5) * max);
  };
  // The outer box stays flat and takes the pointer, so the tilt can't move it away.
  return (
    <div ref={ref} className="tilt" onPointerMove={onMove} onPointerLeave={() => set(0, 0)}>
      <div className={`tilt-in ${className}`}>{children}</div>
    </div>
  );
}
