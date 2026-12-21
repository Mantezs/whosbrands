import Stripe from "stripe";

let client: Stripe | null = null;

// Created lazily so the site still builds when STRIPE_SECRET_KEY isn't set.
export const getStripe = () => {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("STRIPE_SECRET_KEY is not set");
  client ??= new Stripe(key);
  return client;
};
