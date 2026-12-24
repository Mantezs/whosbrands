import type { Metadata } from "next";
import Link from "next/link";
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

// Anyone holding this page's link can open it, so never show the full address.
const maskEmail = (email?: string | null) => email?.replace(/^(.).*(?=@)/, "$1•••");

export default async function ThankYou({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { session_id } = await searchParams;
  const session = await loadSession(typeof session_id === "string" ? session_id : undefined);
  const paid = session?.payment_status === "paid";
  const plan = session?.metadata?.plan_id ? getPlan(session.metadata.plan_id) : undefined;
  const email = maskEmail(session?.customer_details?.email);

  return (
    <div className="doc thanks">
      <p className="label muted">{paid ? "ชำระเงินเรียบร้อยแล้ว ขอบคุณค่ะ" : "กำลังตรวจสอบการชำระเงิน"}</p>
      <h1 className="disp">{paid ? "Payment received!" : "Payment processing"}</h1>
      <div className="intro-copy">
        <p>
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
        <p className="muted">Want a head start? Tell us about your brand using our form.</p>
      </div>
      <div className="btns">
        <a href={INQUIRY_FORM_URL} target="_blank" rel="noopener noreferrer" className="btn">Open the form · กรอกฟอร์ม ↗</a>
        <Link href="/" className="btn ghost">Back to whosbrand</Link>
      </div>
    </div>
  );
}
