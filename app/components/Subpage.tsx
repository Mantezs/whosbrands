import Link from "next/link";
import { INQUIRY_FORM_URL, DIRECT_DISCOUNT } from "../lib/plans";

// Pieces shared by the work, article and thank-you pages.

export const Breadcrumbs = ({ items }: { items: { name: string; href?: string }[] }) => (
  <nav aria-label="Breadcrumb" className="crumbs label">
    {items.map((item, i) => (
      <span key={i}>
        {i > 0 && <span className="sep">/</span>}
        {item.href ? <Link href={item.href}>{item.name}</Link> : <span className="muted">{item.name}</span>}
      </span>
    ))}
  </nav>
);

export const CtaBox = () => (
  <div className="cta-box">
    <p className="h2">Ready to make them ask?</p>
    <p>ให้เราคิดชื่อแบรนด์ให้คุณ ได้ 5 ชื่อ พร้อมคอนเซ็ปต์ ส่งงานใน 4 วัน · ซื้อตรงลด {DIRECT_DISCOUNT * 100}%</p>
    <div className="btns">
      <Link href="/#pricing" className="btn on-red">ดูแพ็กเกจ <span className="arrow">→</span></Link>
      <a href={INQUIRY_FORM_URL} target="_blank" rel="noopener noreferrer" className="btn ghost">สอบถามก่อน ↗</a>
    </div>
  </div>
);
