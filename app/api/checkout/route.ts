import { directPrice, getPlan } from "../../lib/plans";
import { getStripe } from "../../lib/stripe";

export async function POST(request: Request) {
  // Browsers won't send JSON cross-site without permission we never give, so this
  // stops other websites from opening checkouts through their visitors.
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return Response.json({ error: "Expected JSON" }, { status: 415 });
  }

  const body = await request.json().catch(() => null);
  const planId = body?.planId;
  const plan = typeof planId === "string" ? getPlan(planId) : undefined;
  if (!plan) return Response.json({ error: "Unknown plan" }, { status: 400 });

  const origin = process.env.NEXT_PUBLIC_SITE_URL || new URL(request.url).origin;

  try {
    const session = await getStripe().checkout.sessions.create({
      mode: "payment",
      // Card + Thai QR (PromptPay). Both must be enabled in the Stripe dashboard.
      allowed_payment_method_types: ["card", "promptpay"],
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "thb",
            unit_amount: directPrice(plan) * 100, // satang
            product_data: {
              name: `${plan.name} · ${plan.nameTh}`,
              description: plan.summary,
            },
          },
        },
      ],
      phone_number_collection: { enabled: true },
      billing_address_collection: "auto",
      metadata: { plan_id: plan.id },
      success_url: `${origin}/thank-you?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/#pricing`,
    });

    return Response.json({ url: session.url });
  } catch (err) {
    console.error("Stripe checkout failed", err);
    return Response.json({ error: "Could not start checkout. Please try again." }, { status: 500 });
  }
}
