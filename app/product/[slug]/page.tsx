import { notFound } from "next/navigation";
import Image from "next/image";
import { getProductBySlug, products } from "@/lib/products";
import ProductSelector from "@/components/ProductSelector";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProductBySlug(params.slug);
  if (!product) return notFound();

  return (
    <section className="section-padding py-16">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
        {/* Image */}
        <div className="aspect-square bg-sand/40 flex items-center justify-center border border-char/10 p-12">
          <Image
            src="/brand/hewed-logo-cropped.png"
            alt={product.name}
            width={964}
            height={214}
            className="w-full max-w-xs object-contain"
          />
        </div>

        {/* Details + selector */}
        <div>
          <h1 className="font-display font-bold text-3xl mb-3">
            {product.name}
          </h1>
          <p className="text-char/70 mb-6 leading-relaxed">
            {product.tagline}
          </p>
          <p className="leading-relaxed text-char/80 mb-8">
            {product.description}
          </p>

          <ProductSelector product={product} />

          <div className="mt-10 border-t border-char/10 pt-6">
            <h2 className="font-body font-semibold text-sm uppercase tracking-wide mb-3">
              Details
            </h2>
            <ul className="space-y-2 text-sm text-char/70">
              {product.details.map((d) => (
                <li key={d} className="flex gap-2">
                  <span className="text-rust">—</span>
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
