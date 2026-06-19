"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";

export default function OrderConfirmedPage() {
  const { clearCart } = useCart();

  useEffect(() => {
    clearCart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section className="section-padding py-32 text-center max-w-xl mx-auto">
      <h1 className="font-display font-bold text-3xl mb-4">
        Thanks for your order
      </h1>
      <p className="text-char/70 mb-10 leading-relaxed">
        Your order is confirmed. You&apos;ll get an email with the details and
        tracking info as soon as it leaves the workshop.
      </p>
      <Link href="/" className="btn-primary">
        Back to shop
      </Link>
    </section>
  );
}
