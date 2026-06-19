import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-char text-cream mt-24">
      <div className="section-padding py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <Image
            src="/brand/hewed-logo-cropped.png"
            alt="Hewed"
            width={964}
            height={214}
            className="h-7 w-auto object-contain"
          />
          <p className="mt-4 text-sm text-cream/70 max-w-xs leading-relaxed">
            Heavyweight apparel for carpenters and tradespeople. Designed in
            Perth, built to last.
          </p>
        </div>

        <div>
          <h3 className="font-body font-semibold text-sm uppercase tracking-wide mb-4">
            Shop
          </h3>
          <ul className="space-y-2 text-sm text-cream/70">
            <li>
              <Link href="/product/hewed-tee-box-logo" className="hover:text-rust transition-colors">
                Natural
              </Link>
            </li>
            <li>
              <Link href="/product/hewed-tee-black" className="hover:text-rust transition-colors">
                Black
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-body font-semibold text-sm uppercase tracking-wide mb-4">
            Info
          </h3>
          <ul className="space-y-2 text-sm text-cream/70">
            <li>
              <Link href="/about" className="hover:text-rust transition-colors">
                About
              </Link>
            </li>
            <li>
              <a href="mailto:contact@hewed.com.au" className="hover:text-rust transition-colors">
                contact@hewed.com.au
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10 py-6 text-center text-xs text-cream/50">
        © {new Date().getFullYear()} Hewed. Perth, Western Australia.
      </div>
    </footer>
  );
}
