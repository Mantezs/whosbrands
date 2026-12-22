import type { Metadata } from "next";
import "./globals.css";
import { SITE_URL, CONTACT_EMAIL, INSTAGRAM_URL } from "./lib/site";
import { FASTWORK_PROFILE_URL } from "./lib/plans";
import { faqJsonLd, offersJsonLd } from "./lib/faq";

const TITLE = "รับคิดชื่อแบรนด์ ตั้งชื่อแบรนด์ ส่งงานใน 4 วัน | Whosbrand";
const DESCRIPTION =
  "รับคิดชื่อแบรนด์ ตั้งชื่อแบรนด์ ชื่อสินค้า ชื่อร้าน ได้ 5 ชื่อพร้อมคอนเซ็ปต์และความหมาย เช็กชื่อซ้ำ โซเชียล และโดเมนให้ ส่งงานใน 4 วัน เริ่มต้น ฿2,699 คิดชื่อมาแล้วกว่า 370 ชื่อ รีวิว 4.8 ดาว · Brand naming studio in Bangkok.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s | Whosbrand",
  },
  description: DESCRIPTION,
  keywords: [
    "คิดชื่อแบรนด์",
    "ตั้งชื่อแบรนด์",
    "รับคิดชื่อแบรนด์",
    "รับตั้งชื่อแบรนด์",
    "คิดชื่อสินค้า",
    "ตั้งชื่อร้าน",
    "บริการคิดชื่อแบรนด์",
    "ที่ปรึกษาแบรนด์",
    "brand naming",
    "brand naming bangkok",
    "brand naming thailand",
    "whosbrand",
  ],
  authors: [{ name: "Whosbrand" }],
  creator: "Whosbrand",
  publisher: "Whosbrand",
  openGraph: {
    type: "website",
    locale: "th_TH",
    alternateLocale: "en_US",
    url: SITE_URL,
    siteName: "Whosbrand",
    title: "รับคิดชื่อแบรนด์ ตั้งชื่อแบรนด์ที่คนต้องถาม | Whosbrand",
    description:
      "คิดชื่อแบรนด์ที่ทำให้คนต้องหยุดดูและถามว่า 'ใครทำแบรนด์นี้?' ได้ 5 ชื่อ ส่งงานใน 4 วัน เริ่มต้น ฿2,699",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Whosbrand — รับคิดชื่อแบรนด์ ตั้งชื่อแบรนด์",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "รับคิดชื่อแบรนด์ ตั้งชื่อแบรนด์ | Whosbrand",
    description: "คิดชื่อแบรนด์ที่คนต้องถาม ได้ 5 ชื่อ ส่งงานใน 4 วัน",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "/",
  },
  verification: {
    // After adding the site in Google Search Console, paste the HTML-tag code here:
    // google: "your-verification-code-here",
  },
};

const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#business`,
  name: "Whosbrand",
  alternateName: ["Whos Brand", "รับคิดชื่อแบรนด์ Whosbrand"],
  description:
    "รับคิดชื่อแบรนด์และตั้งชื่อแบรนด์ ชื่อสินค้า ชื่อร้าน พร้อมคอนเซ็ปต์ สโลแกน และกลยุทธ์แบรนด์ Brand naming and brand strategy studio in Bangkok, Thailand.",
  url: SITE_URL,
  image: `${SITE_URL}/og-image.jpg`,
  priceRange: "฿2,699 - ฿5,310",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bangkok",
    addressCountry: "TH",
  },
  areaServed: { "@type": "Country", name: "Thailand" },
  knowsLanguage: ["th", "en", "ja"],
  serviceType: ["คิดชื่อแบรนด์", "ตั้งชื่อแบรนด์", "Brand Naming", "Slogan Creation", "Business Plan", "Product Strategy"],
  offers: offersJsonLd,
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.8",
    reviewCount: "38",
  },
  email: CONTACT_EMAIL,
  sameAs: [FASTWORK_PROFILE_URL, INSTAGRAM_URL],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700&family=Archivo+Black&family=Instrument+Serif:ital@0;1&family=Prompt:wght@300;400;500;600;700&display=swap"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify([businessJsonLd, faqJsonLd]) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
