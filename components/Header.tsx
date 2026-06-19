"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/lib/cart-context";

export default function Header() {
  const { totalItems } = useCart();

  return (
    <header className="sticky top-0 z-50 bg-cream/95 backdrop-blur-sm border-b border-char/10">
      <div className="section-padding flex items-center justify-between h-20">
        <Link href="/" className="flex items-center">
          <span className="inline-block leading-none">
            <Image
              src="/brand/hewed-logo-cropped.png"
              alt="Hewed"
              width={964}
              height={214}
              className="h-8 w-auto object-contain"
              priority
            />
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-10 font-body font-medium text-sm uppercase tracking-wide">
          <Link href="/product/hewed-tee-box-logo" className="hover:text-rust transition-colors">
            Natural
          </Link>
          <Link href="/product/hewed-tee-black" className="hover:text-rust transition-colors">
            Black
          </Link>
          <Link href="/about" className="hover:text-rust transition-colors">
            About
          </Link>
        </nav>

        <Link
          href="/cart"
          className="relative flex items-center gap-2 font-body font-semibold text-sm uppercase tracking-wide"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
          <span>Cart</span>
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-3 bg-rust text-cream text-xs w-5 h-5 rounded-full flex items-center justify-center">
              {totalItems}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
}
