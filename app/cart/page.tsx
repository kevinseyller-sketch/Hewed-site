"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";

export default function CartPage() {
  const { items, updateQuantity, removeItem, totalAud } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleCheckout() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        setError("Couldn't start checkout. Please try again.");
      }
    } catch (e) {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (items.length === 0) {
    return (
      <section className="section-padding py-24 text-center">
        <h1 className="font-display font-bold text-3xl mb-4">
          Your cart is empty
        </h1>
        <p className="text-char/60 mb-8">
          Check out the Hewed collection and find your tee.
        </p>
        <Link href="/" className="btn-primary">
          Back to shop
        </Link>
      </section>
    );
  }

  return (
    <section className="section-padding py-16 max-w-3xl mx-auto">
      <h1 className="font-display font-bold text-3xl mb-10">Your Cart</h1>

      <div className="space-y-6">
        {items.map((item) => (
          <div
            key={item.variantId}
            className="flex items-center gap-6 border-b border-char/10 pb-6"
          >
            <div className="w-20 h-20 bg-sand/40 flex items-center justify-center text-xs text-char/40 shrink-0">
              {item.productName}
            </div>

            <div className="flex-1">
              <p className="font-semibold">{item.productName}</p>
              <p className="text-sm text-char/60">
                {item.color} · {item.size}
              </p>
              <p className="text-sm font-semibold mt-1">
                {item.priceAud.toFixed(2)} AUD
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() =>
                  updateQuantity(item.variantId, item.quantity - 1)
                }
                className="w-8 h-8 border border-char/30 hover:border-char"
              >
                −
              </button>
              <span className="w-8 text-center">{item.quantity}</span>
              <button
                onClick={() =>
                  updateQuantity(item.variantId, item.quantity + 1)
                }
                className="w-8 h-8 border border-char/30 hover:border-char"
              >
                +
              </button>
            </div>

            <button
              onClick={() => removeItem(item.variantId)}
              className="text-sm text-char/50 hover:text-rust underline ml-2"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="mt-10 flex justify-between items-center text-lg font-semibold">
        <span>Total</span>
        <span>{totalAud.toFixed(2)} AUD</span>
      </div>

      <p className="text-xs text-char/50 mt-2">
        Shipping calculated at the next step.
      </p>

      {error && <p className="text-rust text-sm mt-4">{error}</p>}

      <button
        onClick={handleCheckout}
        disabled={loading}
        className="btn-primary w-full mt-8 disabled:opacity-50"
      >
        {loading ? "Redirecting to checkout..." : "Checkout"}
      </button>
    </section>
  );
}
