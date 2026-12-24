"use client";
import { useSyncExternalStore } from "react";

// Colour, sound and motion live on <html> / localStorage; every toggle on the
// page reads the same source, so all copies of a button stay in step.
export const onPrefChange = (cb: () => void) => {
  window.addEventListener("prefchange", cb);
  return () => window.removeEventListener("prefchange", cb);
};
const save = (key: string, value: string) => {
  try { localStorage.setItem(key, value); } catch {}
  window.dispatchEvent(new Event("prefchange"));
};
export const soundOn = () => {
  try { return localStorage.getItem("sound") === "on"; } catch { return false; }
};
// Follows the system's Reduce Motion setting until the visitor picks (see the boot script in layout.tsx).
export const motionOn = () => document.documentElement.classList.contains("motion");
const isDark = () => document.documentElement.dataset.theme === "dark";
const off = () => false;

const flipTheme = () => {
  const next = isDark() ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  save("theme", next);
};
const flipSound = () => save("sound", soundOn() ? "off" : "on");
const flipMotion = (e: React.MouseEvent<HTMLElement>) => {
  // Pinned scenes change the page height, so hold the button where it was.
  const button = e.currentTarget;
  const before = button.getBoundingClientRect().top;
  const next = document.documentElement.classList.toggle("motion");
  save("motion", next ? "on" : "off");
  window.scrollBy({ top: button.getBoundingClientRect().top - before, behavior: "instant" });
};

export default function Toggles() {
  const dark = useSyncExternalStore(onPrefChange, isDark, off);
  const sound = useSyncExternalStore(onPrefChange, soundOn, off);
  const motion = useSyncExternalStore(onPrefChange, motionOn, off);
  return (
    <div className="toggles label" role="group" aria-label="Display settings">
      <button type="button" className="pill" aria-pressed={dark} onClick={flipTheme}>Dark</button>
      <button type="button" className="pill" aria-pressed={sound} onClick={flipSound}>Sound</button>
      <button type="button" className="pill" aria-pressed={motion} onClick={flipMotion}>Motion</button>
    </div>
  );
}
