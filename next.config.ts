import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

// Every outside host the site loads from is listed here: add new ones or the
// browser blocks them. Scripts need 'unsafe-inline' because pages are static, so
// Next's own inline scripts can't carry a per-request nonce.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data: blob: https://storage.googleapis.com/fastwork-static/",
  // Narrated reels in articles. Uploaded to Buffer for Instagram.
  "media-src 'self' https://buffer-media-uploads.s3.amazonaws.com/6b2cc4a7e5a52c779fd9a3a0/",
  `connect-src 'self'${isDev ? " ws:" : ""}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // next/image isn't used, so keep its public resizing endpoint switched off.
  images: { unoptimized: true },
  // Short address for reels and bios.
  async redirects() {
    return [{ source: "/lucky", destination: "/lucky-name-checker", permanent: false }];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        // The URL holds the Stripe session id.
        source: "/thank-you",
        headers: [
          { key: "Referrer-Policy", value: "no-referrer" },
          { key: "Cache-Control", value: "private, no-store" },
        ],
      },
    ];
  },
};

export default nextConfig;
