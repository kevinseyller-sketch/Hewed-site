import Link from "next/link";
import Image from "next/image";
import { products } from "@/lib/products";

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="section-padding pt-16 pb-24 md:pt-24 md:pb-32 bg-cream">
        <div className="max-w-3xl">
          <p className="font-body font-semibold text-sm uppercase tracking-widest2 text-rust mb-4">
            Designed in Perth, Western Australia
          </p>
          <h1 className="font-display font-bold text-4xl md:text-6xl leading-tight text-char">
            Built for the work.
            <br />
            Worn for life.
          </h1>
          <p className="mt-6 text-lg text-char/70 max-w-xl leading-relaxed">
            Hewed makes heavyweight apparel for carpenters and tradespeople —
            screen printed locally, made to outlast the job.
          </p>
          <div className="mt-10 flex gap-4">
            <Link href="/product/hewed-tee-box-logo" className="btn-primary">
              Shop the collection
            </Link>
            <Link href="/about" className="btn-outline">
              Our story
            </Link>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="bg-char text-cream section-padding py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-5xl mx-auto text-center">
          <div>
            <h3 className="font-display text-xl text-rust mb-2">220gsm</h3>
            <p className="text-sm text-cream/70">
              Heavyweight cotton, built to handle the daily wear of the job
              site.
            </p>
          </div>
          <div>
            <h3 className="font-display text-xl text-rust mb-2">
              Screen Printed
            </h3>
            <p className="text-sm text-cream/70">
              Ink that holds the fibre — won&apos;t crack or fade after a few
              washes.
            </p>
          </div>
          <div>
            <h3 className="font-display text-xl text-rust mb-2">
              Western Australia
            </h3>
            <p className="text-sm text-cream/70">
              Designed and printed in small runs, out of Perth.
            </p>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="section-padding py-24">
        <h2 className="font-display font-bold text-3xl text-center mb-12">
          The Collection
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {products.map((product) => (
            <Link
              key={product.slug}
              href={`/product/${product.slug}`}
              className="group block bg-sand/30 border border-char/10 hover:border-rust transition-colors p-8"
            >
              <div className="aspect-square bg-sand/50 mb-6 flex items-center justify-center p-8">
                <Image
                  src="/brand/hewed-logo-cropped.png"
                  alt={product.name}
                  width={964}
                  height={214}
                  className="w-full max-w-[220px] object-contain"
                />
              </div>
              <h3 className="font-display font-bold text-xl mb-2 group-hover:text-rust transition-colors">
                {product.name}
              </h3>
              <p className="text-sm text-char/60 mb-4">{product.tagline}</p>
              <p className="font-body font-semibold">
                {product.variants[0].priceAud.toFixed(2)} AUD
              </p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
