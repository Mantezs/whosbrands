import type { Metadata } from "next";
import { INQUIRY_FORM_URL, getPlan } from "../lib/plans";
import { getStripe } from "../lib/stripe";

export const metadata: Metadata = {
  title: "Thank you",
  robots: { index: false, follow: false },
};

async function loadSession(sessionId: string | undefined) {
  if (!sessionId) return null;
  try {
    return await getStripe().checkout.sessions.retrieve(sessionId);
  } catch {
    return null;
  }
}

export default async function ThankYou({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { session_id } = await searchParams;
  const session = await loadSession(typeof session_id === "string" ? session_id : undefined);
  const paid = session?.payment_status === "paid";
  const plan = session?.metadata?.plan_id ? getPlan(session.metadata.plan_id) : undefined;
  const email = session?.customer_details?.email;

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
        background: "linear-gradient(180deg, #ffe5e8 0%, #ffd1d6 100%)",
        color: "#1a0a0c",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: 520,
          width: "100%",
          background: "#fff5f0",
          borderRadius: 28,
          padding: "40px 32px",
          textAlign: "center",
          boxShadow: "0 24px 60px rgba(232, 53, 63, 0.18)",
        }}
      >
        <div
          style={{
            width: 64,
            height: 64,
            margin: "0 auto 20px",
            borderRadius: "50%",
            background: "#e8353f",
            color: "#ffd1d6",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 34,
            fontWeight: 900,
          }}
        >
          {paid ? "✓" : "?"}
        </div>

        <h1 style={{ color: "#e8353f", fontSize: 32, fontWeight: 900, margin: "0 0 8px", letterSpacing: "-0.02em" }}>
          {paid ? "Payment received!" : "Payment processing"}
        </h1>
        <p style={{ color: "#b8151f", margin: "0 0 20px" }}>
          {paid ? "ชำระเงินเรียบร้อยแล้ว ขอบคุณค่ะ" : "กำลังตรวจสอบการชำระเงิน"}
        </p>

        <p style={{ lineHeight: 1.6, margin: "0 0 8px" }}>
          {paid ? (
            <>
              Thanks for choosing <strong>{plan?.name ?? "Whosbrand"}</strong>.
              {email ? <> A receipt has been sent to <strong>{email}</strong>.</> : null} We&apos;ll be in touch shortly
              to get started.
            </>
          ) : (
            <>
              If you paid by Thai QR, confirmation can take a moment. If you don&apos;t hear from us soon, contact us
              using the form below.
            </>
          )}
        </p>

        <p style={{ lineHeight: 1.6, margin: "0 0 28px", opacity: 0.8 }}>
          Want a head start? Tell us about your brand using our form.
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <a
            href={INQUIRY_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: "#e8353f",
              color: "#ffd1d6",
              padding: "14px 24px",
              borderRadius: 999,
              fontWeight: 700,
              textDecoration: "none",
            }}
          >
            Open the form · กรอกฟอร์ม
          </a>
          <a href="/" style={{ color: "#b8151f", fontWeight: 600, textDecoration: "none", padding: 8 }}>
            ← Back to whosbrand
          </a>
        </div>
      </div>
    </main>
  );
}
