import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { INQUIRY_FORM_URL, FASTWORK_PROFILE_URL, DIRECT_DISCOUNT } from "../lib/plans";
import { CONTACT_EMAIL, INSTAGRAM_URL } from "../lib/site";

const Badge = ({ size = 22 }: { size?: number }) => (
  <span
    className="inline-flex items-center justify-center rounded-full"
    style={{
      width: size,
      height: size,
      backgroundColor: "var(--red)",
      color: "var(--pink-bg)",
      fontFamily: '"Archivo Black", sans-serif',
      fontSize: size * 0.5,
      lineHeight: 1,
    }}
  >
    ?
  </span>
);

export const Breadcrumbs = ({ items }: { items: { name: string; href?: string }[] }) => (
  <nav aria-label="Breadcrumb" className="thai text-sm mb-6" style={{ color: "var(--red-dark)" }}>
    {items.map((item, i) => (
      <span key={i}>
        {i > 0 && <span className="mx-2 opacity-50">/</span>}
        {item.href ? (
          <Link href={item.href} className="hover:underline underline-offset-4">
            {item.name}
          </Link>
        ) : (
          <span className="opacity-70">{item.name}</span>
        )}
      </span>
    ))}
  </nav>
);

export const CtaBox = () => (
  <div
    className="mt-16 p-8 md:p-10 rounded-3xl text-center"
    style={{ backgroundColor: "var(--red)", color: "var(--pink-bg)" }}
  >
    <p className="display" style={{ fontSize: "clamp(28px, 4vw, 40px)" }}>
      Ready to make them ask?
    </p>
    <p className="thai mt-3 text-base md:text-lg">
      ให้เราคิดชื่อแบรนด์ให้คุณ ได้ 5 ชื่อ พร้อมคอนเซ็ปต์ ส่งงานใน 4 วัน · ซื้อตรงลด {DIRECT_DISCOUNT * 100}%
    </p>
    <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
      <Link
        href="/#pricing"
        className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-bold transition-transform hover:scale-[1.03]"
        style={{ backgroundColor: "var(--pink-bg)", color: "var(--red-dark)" }}
      >
        ดูแพ็กเกจ <ArrowRight size={16} />
      </Link>
      <a
        href={INQUIRY_FORM_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold"
        style={{ border: "2px solid var(--pink-bg)" }}
      >
        สอบถามก่อน <ArrowUpRight size={16} />
      </a>
    </div>
  </div>
);

export default function SubpageShell({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <header
        className="sticky top-0 z-40"
        style={{ backgroundColor: "rgba(255, 209, 214, 0.85)", backdropFilter: "blur(14px)", borderBottom: "1px solid rgba(232, 53, 63, 0.15)" }}
      >
        <div className="max-w-5xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span style={{ fontFamily: '"Archivo Black"', color: "var(--red)", fontSize: 20, letterSpacing: "-0.04em" }}>
              whosbrand
            </span>
            <Badge />
          </Link>
          <nav className="flex items-center gap-5 md:gap-8">
            <Link href="/#work" className="hidden md:inline text-sm font-medium hover:opacity-60">Work</Link>
            <Link href="/articles" className="text-sm font-medium hover:opacity-60">Articles</Link>
            <Link href="/#pricing" className="hidden md:inline text-sm font-medium hover:opacity-60">Pricing</Link>
            <Link
              href="/#pricing"
              className="inline-flex items-center gap-1.5 text-sm font-semibold px-4 py-2 rounded-full transition-transform hover:scale-105"
              style={{ backgroundColor: "var(--red)", color: "var(--pink-bg)" }}
            >
              Buy <ArrowRight size={14} />
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="py-12 px-6 md:px-10" style={{ backgroundColor: "var(--ink)", color: "var(--pink-bg)" }}>
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span style={{ fontFamily: '"Archivo Black"', fontSize: 22, letterSpacing: "-0.04em" }}>whosbrand</span>
              <Badge size={24} />
            </div>
            <p className="thai text-sm opacity-70">รับคิดชื่อแบรนด์ ตั้งชื่อแบรนด์ · Bangkok</p>
          </div>
          <ul className="space-y-2 text-sm">
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex items-center gap-2 hover:opacity-80">
                <Mail size={14} /> {CONTACT_EMAIL}
              </a>
            </li>
            <li>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="hover:opacity-80">
                Instagram @whosbrand.bkk
              </a>
            </li>
            <li>
              <a href={FASTWORK_PROFILE_URL} target="_blank" rel="noopener noreferrer" className="hover:opacity-80">
                Fastwork
              </a>
            </li>
          </ul>
        </div>
        <p className="max-w-5xl mx-auto mt-8 text-xs opacity-50">© {new Date().getFullYear()} Whosbrand</p>
      </footer>
    </div>
  );
}
