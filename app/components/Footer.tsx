import Link from "next/link";
import { CONTACT_EMAIL, INSTAGRAM_URL } from "../lib/site";
import { DIRECT_DISCOUNT, FASTWORK_PROFILE_URL, INQUIRY_FORM_URL } from "../lib/plans";
import RollCoin from "./RollCoin";
import Toggles from "./Toggles";
import Words from "./Words";

export default function Footer() {
  return (
    <footer className="footer red" id="start" data-tone="red">
      <div className="g">
        <p className="kicker label">Contact</p>
        <h2 className="huge wide" data-reveal><Words text="Ready to make them ask?" /></h2>
        <div className="foot-copy">
          <p className="h3">พร้อมทำให้คนต้องถามชื่อแบรนด์ของคุณรึยัง?</p>
          <p className="body">
            Buy direct and save {DIRECT_DISCOUNT * 100}%, or hire us through Fastwork with escrow protection. Questions first? Just ask.
          </p>
          <Link href="/#pricing" className="bar" data-cursor="Let’s go">Start your brand · เริ่มสร้างแบรนด์ <span className="arrow">→</span></Link>
          <p className="label body">Card or Thai QR (PromptPay) · ปรึกษาฟรีก่อนจ้างงาน</p>
        </div>
        <nav className="linklist label" aria-label="Contact">
          <Link href="/about">About · เกี่ยวกับเรา <i>→</i></Link>
          <Link href="/lucky-name-checker">ตรวจชื่อร้านมงคล ฟรี <i>→</i></Link>
          <Link href="/brand-naming-bangkok" lang="en">Brand naming in English <i>→</i></Link>
          <a href={INQUIRY_FORM_URL} target="_blank" rel="noopener noreferrer">Ask a question <i>↗</i></a>
          <a href={FASTWORK_PROFILE_URL} target="_blank" rel="noopener noreferrer">Fastwork · replies in ~6 min <i>↗</i></a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Instagram <i>↗</i></a>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL} <i>↗</i></a>
        </nav>
      </div>
      <RollCoin />
      <div className="foot label">
        <span>© {new Date().getFullYear()} Whosbrand · ฮูสแบรนด์ · รับคิดชื่อแบรนด์ ตั้งชื่อแบรนด์</span>
        <Toggles />
      </div>
    </footer>
  );
}
