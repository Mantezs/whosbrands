"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { DIRECT_DISCOUNT, INQUIRY_FORM_URL } from "../lib/plans";
import Toggles from "./Toggles";

const LINKS = [
  { href: "/#work", label: "Work" },
  { href: "/#services", label: "Services" },
  { href: "/#process", label: "Process" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#faq", label: "FAQ" },
  { href: "/articles", label: "Articles" },
  { href: "/lucky-name-checker", label: "Lucky name", isNew: true },
  { href: "/about", label: "About" },
];

// Which nav link is current: the section on screen at home, else the page.
function useCurrent() {
  const path = usePathname();
  const [section, setSection] = useState("");
  useEffect(() => {
    if (path !== "/") return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) setSection(e.target.id);
        // Back up out of the names, which sit inside the opening scene.
        else if (e.target.hasAttribute("data-spy") && e.boundingClientRect.top > 0) setSection("top");
      }),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    document.querySelectorAll("section[id], [data-spy]").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [path]);
  if (path === "/") return `/#${section}`;
  return path.startsWith("/work") ? "/#work" : path.startsWith("/articles") ? "/articles" : path === "/about" || path === "/lucky-name-checker" ? path : "";
}

export default function Header() {
  const path = usePathname();
  const current = useCurrent();
  const bar = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);

  // Takes the colour of the section under it, and steps aside while scrolling down.
  useEffect(() => {
    const el = bar.current;
    if (!el) return;
    let y = window.scrollY, raf = 0;
    const read = () => {
      raf = 0;
      const line = el.offsetHeight / 2;
      let tone = "white";
      document.querySelectorAll<HTMLElement>("[data-tone]").forEach((s) => {
        const r = s.getBoundingClientRect();
        if (r.top <= line && r.bottom > line) tone = s.dataset.tone!;
      });
      el.dataset.on = tone;
      const d = window.scrollY - y;
      if (window.scrollY < 80 || d < -4) el.classList.remove("away");
      else if (d > 4) el.classList.add("away");
      y = window.scrollY;
    };
    const queue = () => { raf ||= requestAnimationFrame(read); };
    read();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, [path]);

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const wide = window.matchMedia("(min-width: 900px)");
    const close = () => setOpen(false);
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", esc);
    wide.addEventListener("change", close);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", esc);
      wide.removeEventListener("change", close);
    };
  }, [open]);

  return (
    <>
      <header ref={bar} className={`header label${open ? " open" : ""}`}>
        <Link href="/" className="brand" onClick={() => setOpen(false)}>whosbrand?</Link>
        <nav className="nav" aria-label="Main">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={l.isNew ? "wide-only" : undefined} aria-current={current === l.href ? "true" : undefined}>{l.label}{l.isNew && <sup>New</sup>}</Link>
          ))}
          <a href={INQUIRY_FORM_URL} target="_blank" rel="noopener noreferrer" data-cursor="Say hi">Inquire ↗</a>
        </nav>
        <Link href="/#pricing" className="buy" onClick={() => setOpen(false)}>Buy direct −{DIRECT_DISCOUNT * 100}%</Link>
        <button type="button" className="menu-btn" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
      </header>
      <div id="menu" className={`menu red${open ? " open" : ""}`}>
        <nav aria-label="Menu">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}{l.isNew && <sup>New</sup>}</Link>
          ))}
          <a href={INQUIRY_FORM_URL} target="_blank" rel="noopener noreferrer">Inquire ↗</a>
        </nav>
        <Toggles />
      </div>
    </>
  );
}
