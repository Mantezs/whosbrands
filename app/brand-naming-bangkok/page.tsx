import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { DIRECT_DISCOUNT, FASTWORK_PROFILE_URL, INQUIRY_FORM_URL, directPrice, formatTHB, getPlan } from "../lib/plans";
import { REVIEW_SUMMARY } from "../lib/reviews";
import { SITE_URL } from "../lib/site";
import { WORKS } from "../lib/work";

// The one page fully in English, for people who search in English for naming help in Thailand.

const TITLE = "Brand Naming Studio in Bangkok, Thailand | Whosbrand";
const DESCRIPTION =
  "Whosbrand is a brand naming studio in Bangkok. Get 5 names in Thai, English or Japanese, with meanings and availability checks, in 4 days.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/brand-naming-bangkok" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/brand-naming-bangkok",
    siteName: "Whosbrand",
    locale: "en_US",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Whosbrand" }],
  },
};

const now = getPlan("name-me-now")!;
const better = getPlan("brand-me-better")!;
const { rating, count, orders, repeatHires, namesCreated } = REVIEW_SUMMARY;

const FAQ = [
  {
    q: "How much does brand naming cost at Whosbrand?",
    a: `${now.name} costs ฿${formatTHB(directPrice(now))} and includes 5 names. ${better.name} costs ฿${formatTHB(directPrice(better))} and adds 2 slogans. These are the prices for buying direct on this website, ${DIRECT_DISCOUNT * 100}% below our Fastwork prices.`,
  },
  {
    q: "How long does it take?",
    a: `${now.days} days after we have your full brief. Most clients get their names in 2 to 4 days.`,
  },
  {
    q: "Can you create a name that works in both Thai and English?",
    a: "Yes. We name in Thai, English and Japanese, or a mix. Tell us who your customers are and where you sell, and we will suggest the language that fits.",
  },
  {
    q: "Do you design logos too?",
    a: "Yes. Logo design is a separate service from the naming packages, so we can continue with the logo once you have chosen a name. Ask us for the scope and price.",
  },
  {
    q: "Do you register trademarks?",
    a: "No. We check for duplicate names, domains and social handles before delivery. This is a first check and not legal advice, so ask a trademark specialist before you file.",
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Brand naming",
    serviceType: "Brand naming",
    description: DESCRIPTION,
    url: `${SITE_URL}/brand-naming-bangkok`,
    provider: { "@id": `${SITE_URL}/#business` },
    areaServed: { "@type": "Country", name: "Thailand" },
    offers: [now, better].map((p) => ({
      "@type": "Offer",
      name: p.name,
      price: String(directPrice(p)),
      priceCurrency: "THB",
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: "en",
    mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  },
];

export default function BrandNamingBangkok() {
  return (
    <article className="doc" lang="en">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav aria-label="Breadcrumb" className="crumbs label">
        <Link href="/">Home</Link><span className="sep">/</span><span className="muted">Brand naming in Bangkok</span>
      </nav>
      <h1 className="h1">Brand naming studio in Bangkok</h1>
      <p className="lede">
        Whosbrand creates names for brands, products and shops in Thailand. You get 5 names in Thai, English or Japanese,
        each with its meaning, and we check duplicates, domains and social handles before delivery.
      </p>

      <section className="about" style={{ marginTop: 48 }}>
        <h2 className="h3">What you get</h2>
        <ul className="checks">
          {now.features.map((f) => <li key={f}><Check size={18} />{f}</li>)}
        </ul>
      </section>

      <section className="about">
        <h2 className="h3">Naming for the Thai market</h2>
        <div>
          <p>
            A name in Thailand often lives in two scripts. Customers may hear it in Thai, then type it in English to find you.
            So we look at how a name sounds, how Thai speakers will read it, and how it will be spelled in a domain or handle.
          </p>
          <p style={{ marginTop: 16 }}>
            For example, <Link href="/work/tam-lan-thong" className="u">ตำลานทอง (Tam Lan Thong)</Link> plays on Thai words for a premium somtum brand,
            while <Link href="/work/bye-blem" className="u">Bye Blem</Link> shortens “goodbye blemishes” for skincare.
          </p>
        </div>
      </section>

      <section className="about">
        <h2 className="h3">Track record</h2>
        <p>
          {namesCreated}+ names created, {orders} orders and {repeatHires} repeat hires. Rated {rating} out of 5 from {count} reviews
          on <a href={FASTWORK_PROFILE_URL} target="_blank" rel="noopener noreferrer" className="u">Fastwork</a>, a Thai freelance marketplace, where you can read every review. Figures from December 2026.
        </p>
      </section>

      <section className="about">
        <h2 className="h3">Names we have made</h2>
        <ul className="links">
          {WORKS.map((w) => <li key={w.slug}><Link href={`/work/${w.slug}`}>{w.name}, {w.category} →</Link></li>)}
        </ul>
      </section>

      <section className="about">
        <h2 className="h3">Common questions</h2>
        <div className="prose" style={{ margin: 0 }}>
          {FAQ.map((f) => (
            <div key={f.q}>
              <h3 className="h3">{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="cta-box">
        <p className="h2">Ready to make them ask?</p>
        <p>Five names, each with its story. Delivered in {now.days} days.</p>
        <div className="btns">
          <Link href="/#pricing" className="btn on-red">See packages <span className="arrow">→</span></Link>
          <a href={INQUIRY_FORM_URL} target="_blank" rel="noopener noreferrer" className="btn ghost">Ask a question ↗</a>
        </div>
      </div>
    </article>
  );
}
