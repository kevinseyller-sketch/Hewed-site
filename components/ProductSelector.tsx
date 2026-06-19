"use client";

import { useMemo, useState } from "react";
import { useCart } from "@/lib/cart-context";
import type { Product } from "@/lib/products";

export default function ProductSelector({ product }: { product: Product }) {
  const { addItem } = useCart();

  const colors = useMemo(
    () => Array.from(new Set(product.variants.map((v) => v.color))),
    [product]
  );
  const [selectedColor, setSelectedColor] = useState(colors[0]);

  const sizesForColor = useMemo(
    () => product.variants.filter((v) => v.color === selectedColor),
    [product, selectedColor]
  );
  const [selectedSize, setSelectedSize] = useState(sizesForColor[0]?.size);

  const [added, setAdded] = useState(false);

  const selectedVariant = product.variants.find(
    (v) => v.color === selectedColor && v.size === selectedSize
  );

  function handleAdd() {
    if (!selectedVariant) return;
    addItem({
      variantId: selectedVariant.id,
      productSlug: product.slug,
      productName: product.name,
      size: selectedVariant.size,
      color: selectedVariant.color,
      priceAud: selectedVariant.priceAud,
      image: product.images[0] ?? "",
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  }

  return (
    <div>
      <p className="font-display text-2xl text-rust mb-6">
        {selectedVariant?.priceAud.toFixed(2)} AUD
      </p>

      {/* Color */}
      <div className="mb-6">
        <p className="text-sm font-semibold uppercase tracking-wide mb-2">
          Colour — {selectedColor}
        </p>
        <div className="flex gap-3">
          {colors.map((color) => (
            <button
              key={color}
              onClick={() => {
                setSelectedColor(color);
                const firstSize = product.variants.find(
                  (v) => v.color === color
                )?.size;
                if (firstSize) setSelectedSize(firstSize);
              }}
              className={`px-4 py-2 text-sm border ${
                selectedColor === color
                  ? "border-rust bg-rust text-cream"
                  : "border-char/30 hover:border-char"
              }`}
            >
              {color}
            </button>
          ))}
        </div>
      </div>

      {/* Size */}
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-wide mb-2">
          Size
        </p>
        <div className="flex gap-3 flex-wrap">
          {sizesForColor.map((v) => (
            <button
              key={v.id}
              onClick={() => setSelectedSize(v.size)}
              className={`w-12 h-12 text-sm border flex items-center justify-center ${
                selectedSize === v.size
                  ? "border-rust bg-rust text-cream"
                  : "border-char/30 hover:border-char"
              }`}
            >
              {v.size}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={handleAdd}
        disabled={!selectedVariant}
        className="btn-primary w-full md:w-auto"
      >
        {added ? "Added ✓" : "Add to cart"}
      </button>
    </div>
  );
}
