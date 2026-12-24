"use client";
import { useEffect, useState } from "react";

export default function BuyButton({ planId, label, className = "" }: { planId: string; label: React.ReactNode; className?: string }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Coming back from Stripe can restore this page as it was left: mid-"Opening…".
  useEffect(() => {
    const reset = (e: PageTransitionEvent) => e.persisted && setLoading(false);
    window.addEventListener("pageshow", reset);
    return () => window.removeEventListener("pageshow", reset);
  }, []);

  const buy = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ planId }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) throw new Error(data.error || "Checkout failed");
      window.location.href = data.url;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Checkout failed");
      setLoading(false);
    }
  };

  return (
    <>
      <button type="button" onClick={buy} disabled={loading} className={`btn ${className}`} data-cursor="Checkout">
        {loading ? "Opening checkout…" : label} <span className="arrow">→</span>
      </button>
      {error && <p className="err" role="alert">{error}</p>}
    </>
  );
}
