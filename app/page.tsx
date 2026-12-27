import Link from "next/link";
import { Check, Compass, Sparkles, Star, User } from "lucide-react";
import { PLANS, DIRECT_DISCOUNT, FASTWORK_PROFILE_URL, INQUIRY_FORM_URL, directPrice, formatTHB } from "./lib/plans";
import { FAQ, faqJsonLd } from "./lib/faq";
import { WORKS } from "./lib/work";
import { getArticles } from "./lib/articles";
import { REVIEWS, REVIEW_SUMMARY } from "./lib/reviews";
import BuyButton from "./components/BuyButton";
import Hero from "./components/Hero";
import Scene from "./components/Scene";
import Tilt from "./components/Tilt";
import Words from "./components/Words";

const STATS = [
  { value: "370+", label: "Names created" },
  { value: "84", label: "Orders delivered" },
  { value: "65", label: "Happy clients" },
  { value: "4.8★", label: "Rating · 38 reviews" },
  { value: "17", label: "Repeat hires" },
  { value: "100%", label: "Completion rate" },
  { value: "~6", label: "Min response" },
];

const SERVICES = [
  {
    title: "Brand Names",
    titleTh: "คิดชื่อแบรนด์ · ตั้งชื่อแบรนด์",
    desc: "Five crafted names, each with a concept sheet: meaning, tone and where it fits. Plus a call to walk you through them.",
    icon: <Sparkles size="0.42em" strokeWidth={1.5} />,
  },
  {
    title: "Availability Checks",
    titleTh: "เช็กชื่อซ้ำ · โดเมน · โซเชียล",
    desc: "Duplicate-name, social handle and domain checks on every name, so you can commit with confidence.",
    icon: <Check size="0.42em" strokeWidth={1.5} />,
  },
  {
    title: "Slogans & Voice",
    titleTh: "สโลแกน + น้ำเสียงแบรนด์",
    desc: "Two slogans that carry the brand forward. Included in Brand Me Better.",
    icon: <Star size="0.42em" strokeWidth={1.5} />,
  },
  {
    title: "Brand Strategy",
    titleTh: "แผนธุรกิจ + กลยุทธ์สินค้า",
    desc: "Beyond the name: business plans, product strategy and customer psychology to help it sell.",
    icon: <Compass size="0.42em" strokeWidth={1.5} />,
  },
];

const STEPS = [
  {
    ghost: "Listen",
    title: "Tell us about your brand",
    titleTh: "เล่าเรื่องแบรนด์ของคุณให้เราฟัง",
    desc: "Product, audience, tone, the feeling you want to leave behind. We ask the right questions so nothing gets lost.",
  },
  {
    ghost: "Name",
    title: "Receive five crafted names",
    titleTh: "รับ 5 ชื่อแบรนด์ที่ใช่",
    desc: "Each with concept, meaning, tone notes, and availability checks for domain and socials. 2 to 4 business days.",
  },
];

const SectionHead = ({ label, title, th }: { label: string; title: string; th?: string }) => (
  <div data-reveal className="g head">
    <p className="kicker label">{label}</p>
    <h2 className="huge"><Words text={title} /></h2>
    {th && <p className="lede fade">{th}</p>}
  </div>
);

// Digits that roll into place, like a counter, when the block is revealed.
const Reels = ({ value }: { value: string }) => (
  <>
    <span className="sr">{value}</span>
    <span className="reels" aria-hidden="true">
      {Array.from(value).map((ch, i) =>
        /\d/.test(ch) ? (
          <span key={i} className="reel">
            <span style={{ "--d": ch, transitionDelay: `${i * 0.08}s` } as React.CSSProperties}>
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => <i key={n}>{n}</i>)}
            </span>
          </span>
        ) : <span key={i}>{ch}</span>
      )}
    </span>
  </>
);

const Stars = ({ rating, size = 16 }: { rating: number; size?: number }) => (
  <span className="stars" role="img" aria-label={`${rating} out of 5 stars`}>
    {[0, 1, 2, 3, 4].map((i) => (
      <span key={i} style={{ width: size, height: size }}>
        <Star size={size} className="star-bg" />
        <span style={{ width: `${Math.max(0, Math.min(1, rating - i)) * 100}%` }}><Star size={size} className="star-on" /></span>
      </span>
    ))}
  </span>
);

const formatThaiDate = (d: string) => new Date(d).toLocaleDateString("th-TH", { year: "numeric", month: "short" });

const ReviewAvatar = ({ name, avatar }: { name: string | null; avatar?: string }) => {
  if (avatar) return <img src={avatar} alt="" className="avatar" />;
  if (!name) return <span className="avatar anon" aria-hidden="true"><User size={18} /></span>;
  return <span className="avatar" aria-hidden="true">{name[0].toUpperCase()}</span>;
};

const STATEMENT = "We craft brand names that make people stop, pause, and ask who made this?".split(" ");

const Statement = () => (
  <Scene reading className="sec statement">
    <div className="g">
      <p className="kicker label">Whosbrand · Bangkok</p>
      <div className="wide">
        <p className="huge fill" style={{ "--n": STATEMENT.length } as React.CSSProperties}>
          {STATEMENT.map((w, i) => (
            <span key={i}><span className={i > STATEMENT.length - 4 ? "hit" : ""} style={{ "--i": i } as React.CSSProperties}>{w}</span>{" "}</span>
          ))}
        </p>
        <div className="btns">
          <a href="#pricing" className="btn" data-cursor="Let’s go">Start your brand · เริ่มสร้างแบรนด์ <span className="arrow">→</span></a>
          <a href="#work" className="btn ghost">See our work</a>
        </div>
      </div>
    </div>
  </Scene>
);

const Portfolio = () => (
  <Scene id="work" className="gallery">
    <div className="track">
      <div className="panel lead" data-panel>
        <p className="label muted">Selected work · ผลงาน</p>
        <div>
          <h2 className="huge">Names we’ve made</h2>
          <p className="lede">Every brand below started as a conversation. Here’s what came out the other side.</p>
        </div>
        <p className="label muted">{WORKS.length} names</p>
      </div>
      {WORKS.map((w, i) => (
        <Link key={w.slug} href={`/work/${w.slug}`} className="panel" data-panel data-cursor="The story">
          <div className="info label">
            <span>{String(i + 1).padStart(2, "0")} / {w.category}</span>
            <span className="muted">{w.categoryTh}</span>
          </div>
          <div className="bend">
            <Tilt className="cover" max={9}>
              <img src={w.img} alt={`${w.name} — ตัวอย่างงานตั้งชื่อแบรนด์${w.categoryTh} โดย Whosbrand`} loading="lazy" />
              <span className="cover-tag label">{w.tag}</span>
            </Tilt>
          </div>
          <div className="panel-foot">
            <h3 className="h1">{w.name}</h3>
            <p className="muted">{w.story}</p>
            <span className="label go">Read the story <span className="arrow">→</span></span>
          </div>
        </Link>
      ))}
      <div className="panel lead" data-panel>
        <p className="label muted">Next</p>
        <h3 className="huge">Yours?</h3>
        <a href="#pricing" className="btn" data-cursor="Let’s go">Start your brand <span className="arrow">→</span></a>
      </div>
    </div>
  </Scene>
);

const Services = () => (
  <Scene id="services" className="services red" steps={SERVICES.length} data-tone="red">
    <div className="svc-copy">
      <p className="label">What we do · บริการของเรา</p>
      <h2 className="h1">Names that stick.</h2>
      <p className="body">ชื่อที่คนจำ ไม่ใช่แค่ชื่อที่ฟังดูดี</p>
      <ul className="svc">
        {SERVICES.map((s, i) => (
          <li key={s.title} data-goto={i}>
            <h3>{s.title}</h3>
            <div className="svc-more"><div>
              <p className="label">{s.titleTh}</p>
              <p className="body">{s.desc}</p>
            </div></div>
          </li>
        ))}
      </ul>
    </div>
    <div className="cube-box" aria-hidden="true">
      <Tilt max={24}>
        <div className="cube">
          {SERVICES.map((s, i) => (
            <div key={s.title} className="cube-face" style={{ transform: `rotateY(${i * 90}deg) translateZ(0.5em)` }}>{s.icon}</div>
          ))}
          <div className="cube-face cap" style={{ transform: "rotateX(90deg) translateZ(0.5em)" }} />
        </div>
      </Tilt>
    </div>
  </Scene>
);

const Process = () => (
  <Scene id="process" className="process" steps={STEPS.length}>
    <div className="proc-head">
      <p className="label muted">How it works · ขั้นตอนการทำงาน</p>
      <h2 className="huge">Two steps. Done.</h2>
    </div>
    <div className="ghosts" aria-hidden="true">
      {STEPS.map((s) => <span key={s.ghost}>{s.ghost}</span>)}
    </div>
    <div className="flip">
      {STEPS.map((s, i) => (
        <div key={s.title} className="step">
          <span className="step-n" aria-hidden="true">{i + 1}</span>
          <div>
            <h3 className="h2">{s.title}</h3>
            <p className="th-sub">{s.titleTh}</p>
            <p className="body">{s.desc}</p>
          </div>
        </div>
      ))}
    </div>
    <div className="rail label" aria-hidden="true">
      {STEPS.map((s, i) => <span key={s.title} data-goto={i}>{i + 1}. {s.title}</span>)}
    </div>
  </Scene>
);

const Stats = () => (
  <section className="sec stats-sec" aria-label="Whosbrand in numbers">
    <dl className="stats" data-reveal>
      {STATS.map((s) => (
        <div key={s.label}><dt className="label muted">{s.label}</dt><dd><Reels value={s.value} /></dd></div>
      ))}
    </dl>
  </section>
);

const Reviews = () => {
  const { rating, count, orders, repeatHires, namesCreated } = REVIEW_SUMMARY;
  const stats = [
    { value: `${namesCreated}+`, label: "Names created", th: "ชื่อที่คิดให้ลูกค้า" },
    { value: orders, label: "Orders", th: "ออเดอร์" },
    { value: repeatHires, label: "Repeat hires", th: "จ้างซ้ำ" },
  ];
  return (
    <section id="reviews" className="sec">
      <SectionHead label="Reviews · รีวิวจากลูกค้า" title="Don’t take our word for it." />
      <div className="score" data-reveal>
        <div className="score-main fade">
          <span className="score-n"><Reels value={String(rating)} /></span>
          <div>
            <Stars rating={rating} size={22} />
            <p>คะแนนเฉลี่ยจาก {count} รีวิวบน Fastwork</p>
          </div>
        </div>
        <dl className="score-stats fade">
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="label muted">{s.label}<br />{s.th}</dt>
              <dd className="h2">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="reviews">
        {REVIEWS.map((r, i) => (
          <div key={`${r.name}-${r.date}-${i}`} data-reveal className="review-wrap">
            <div className="fade">
              <Tilt className="card review" max={8}>
                <figure>
                  <Stars rating={r.rating} />
                  <blockquote>{r.textTh}</blockquote>
                  <p className="muted">{r.textEn}</p>
                  <figcaption>
                    <ReviewAvatar name={r.name} avatar={r.avatar} />
                    <span>
                      <b>{r.name ?? "ลูกค้า (ไม่ระบุชื่อ)"}</b>
                      <small className="muted">{r.note ? `${r.note} · ` : ""}Fastwork · {formatThaiDate(r.date)}</small>
                    </span>
                  </figcaption>
                </figure>
              </Tilt>
            </div>
          </div>
        ))}
      </div>
      <a href={FASTWORK_PROFILE_URL} target="_blank" rel="noopener noreferrer" className="more">
        อ่านรีวิวทั้งหมด {count} รีวิวบน Fastwork ↗
      </a>
    </section>
  );
};

const Pricing = () => (
  <section id="pricing" className="sec">
    <SectionHead
      label="Packages · แพ็กเกจ"
      title="Pick your pace."
      th={`Buy direct and save ${DIRECT_DISCOUNT * 100}%. ซื้อตรงกับเว็บไซต์ ลด ${DIRECT_DISCOUNT * 100}% จากราคา Fastwork · ชำระด้วยบัตรหรือ QR พร้อมเพย์`}
    />
    <div className="two" data-reveal>
      {PLANS.filter((p) => p.group === "naming").map((p, i) => (
        <div key={p.id} className="fade" style={{ transitionDelay: `${i * 0.1}s` }}>
          <Tilt className={`plan${p.recommended ? " hot" : ""}`} max={7}>
            <div className="card-top label">
              <span>{p.nameTh}</span>
              {p.recommended && <span className="tag">★ Most popular</span>}
            </div>
            <h3 className="h2">{p.name}</h3>
            <p className="price"><b>฿{formatTHB(directPrice(p))}</b> <s>฿{formatTHB(p.fastworkPrice)}</s></p>
            <p className="body">{p.days} days turnaround · ส่งงานใน {p.days} วัน</p>
            <ul>
              {p.features.map((f) => <li key={f}><Check size={16} />{f}</li>)}
            </ul>
            <BuyButton planId={p.id} label="Buy now · ซื้อเลย" className={p.recommended ? "on-red" : ""} />
            <a href={p.fastworkUrl} target="_blank" rel="noopener noreferrer" className="alt">
              or hire on Fastwork · ฿{formatTHB(p.fastworkPrice)} ↗
            </a>
          </Tilt>
        </div>
      ))}
    </div>

    <div className="g sub-head" data-reveal>
      <p className="kicker label">Beyond the name · บริการอื่นๆ</p>
      <h3 className="h1"><Words text="Strategy that sells." /></h3>
    </div>
    <ul className="rows">
      {PLANS.filter((p) => p.group === "strategy").map((p) => (
        <li key={p.id} className="row">
          <div>
            <h4 className="h3">{p.name}</h4>
            <p className="th-sub">{p.nameTh}</p>
          </div>
          <p className="muted">{p.summary}</p>
          <div className="row-buy">
            <p className="price"><b>฿{formatTHB(directPrice(p))}</b> <s>฿{formatTHB(p.fastworkPrice)}</s></p>
            <BuyButton planId={p.id} label="Buy now" className="small" />
            <a href={p.fastworkUrl} target="_blank" rel="noopener noreferrer" className="alt">Fastwork ↗</a>
          </div>
        </li>
      ))}
    </ul>
    <p className="ask-first">
      Not sure which one fits?{" "}
      <a href={INQUIRY_FORM_URL} target="_blank" rel="noopener noreferrer" className="u">Ask us first</a> · สอบถามก่อนได้เลย
    </p>
    <p className="ask-first">ถือเรื่องชื่อมงคล? <Link href="/lucky-name-checker" className="u">ตรวจชื่อร้านตามวันเกิดฟรี</Link></p>
  </section>
);

const AboutFaq = () => (
  <section id="faq" className="sec">
    <div className="g about-home" data-reveal>
      <p className="kicker label">About · เกี่ยวกับเรา</p>
      <div className="wide fade">
        <h2 className="h1">รับคิดชื่อแบรนด์ ตั้งชื่อแบรนด์ ให้คนจำได้ตั้งแต่ครั้งแรก</h2>
        <div className="cols">
        <p>
          Whosbrand คือทีมครีเอทีฟในกรุงเทพฯ ที่รับคิดชื่อแบรนด์ ตั้งชื่อสินค้า และตั้งชื่อร้าน
          ให้ตรงกับคาแรกเตอร์ของธุรกิจ จดจำง่าย มีความหมาย และไม่เหมือนใคร
          ไม่ว่าจะเป็นแบรนด์อาหาร สกินแคร์ เสื้อผ้า รีสอร์ท หรือสินค้าออนไลน์
        </p>
        <p>
          ทุกโปรเจกต์ตั้งชื่อแบรนด์ คุณจะได้ 5 ชื่อที่คิดมาเพื่อแบรนด์คุณโดยเฉพาะ พร้อมคอนเซ็ปต์
          ความหมาย และอารมณ์ของแต่ละชื่อ เราเช็กชื่อซ้ำ ชื่อบัญชีโซเชียล และโดเมนให้ก่อน
          เพื่อให้คุณนำชื่อไปใช้ได้ทันที คิดชื่อได้ทั้งภาษาไทย อังกฤษ และญี่ปุ่น
        </p>
        <p>
          ที่ผ่านมาเราคิดชื่อแบรนด์ให้ลูกค้าไปแล้วกว่า 370 ชื่อ จากกว่า 84 ออเดอร์ ได้คะแนนรีวิวเฉลี่ย 4.8 ดาว และมีลูกค้ากลับมาจ้างซ้ำ 17 ครั้ง{" "}
          <Link href="/about" className="u">อ่านเพิ่มเติมเกี่ยวกับ Whosbrand</Link>
        </p>
        </div>
      </div>
    </div>
    <div className="g">
      <p className="kicker label">FAQ</p>
      <div className="wide">
        <h2 className="h1">คำถามที่พบบ่อยเกี่ยวกับการคิดชื่อแบรนด์</h2>
        <div className="faq">
          {FAQ.map(({ q, a }) => (
            <details key={q}>
              <summary><h3>{q}</h3><span className="plus" aria-hidden="true">+</span></summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const ArticlesTeaser = () => (
  <section id="articles" className="sec">
    <div className="g head" data-reveal>
      <p className="kicker label">Articles · บทความ</p>
      <h2 className="h1 wide"><Words text="เคล็ดลับการตั้งชื่อแบรนด์" /></h2>
    </div>
    <ul className="cards">
      {getArticles().slice(0, 3).map((a) => (
        <li key={a.slug}>
          <Link href={`/articles/${a.slug}`} data-cursor="Read">
            {a.thumb && <img className="thumb" src={a.thumb} alt="" width={800} height={500} loading="lazy" />}
            <span className="label muted">อ่าน {a.readMinutes} นาที</span>
            <h3 className="h2"><span className="liquid">{a.title}</span></h3>
            <p className="muted">{a.description}</p>
            <span className="arrow">→</span>
          </Link>
        </li>
      ))}
    </ul>
    <Link href="/articles" className="more">ดูบทความทั้งหมด →</Link>
  </section>
);

// Articles made with a reel appear by themselves at their release time.
export const revalidate = 300;

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Hero />
      <Statement />
      <Portfolio />
      <Services />
      <Process />
      <Stats />
      <Reviews />
      <Pricing />
      <AboutFaq />
      <ArticlesTeaser />
    </>
  );
}
