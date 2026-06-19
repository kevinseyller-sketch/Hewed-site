export type ProductVariant = {
  id: string;
  size: "S" | "M" | "L" | "XL" | "XXL";
  color: string;
  priceAud: number;
  stripePriceId?: string; // to fill in once Stripe prices are created
};

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  details: string[];
  images: string[];
  variants: ProductVariant[];
};

export const products: Product[] = [
  {
    slug: "hewed-tee-box-logo",
    name: "Box Logo Tee — Natural",
    tagline: "Heavyweight build. Straight cut. Made for the site, worn everywhere.",
    description:
      "The tee that started Hewed. 220gsm heavyweight cotton, straight cut, chest logo screen printed to last. Built to hold up — on the job and off it.",
    details: [
      "220gsm heavyweight cotton (AS Colour Heavy Tee)",
      "Chest screen print, single colour",
      "Straight, slightly boxy cut",
      "Machine washable, won't shrink",
      "Designed and printed in Western Australia",
    ],
    images: ["/products/box-logo-tan.jpg"],
    variants: [
      { id: "blt-s-tan", size: "S", color: "Natural", priceAud: 45 },
      { id: "blt-m-tan", size: "M", color: "Natural", priceAud: 45 },
      { id: "blt-l-tan", size: "L", color: "Natural", priceAud: 45 },
      { id: "blt-xl-tan", size: "XL", color: "Natural", priceAud: 45 },
    ],
  },
  {
    slug: "hewed-tee-black",
    name: "Box Logo Tee — Black",
    tagline: "Same build, same logo. Just in black.",
    description:
      "Same 220gsm heavyweight cotton and chest screen print as the original Hewed tee, in black. Built to hold up — on the job and off it.",
    details: [
      "220gsm heavyweight cotton (AS Colour Heavy Tee)",
      "Chest screen print, single colour",
      "Straight, slightly boxy cut",
      "Machine washable, won't shrink",
      "Designed and printed in Western Australia",
    ],
    images: ["/products/box-logo-black.jpg"],
    variants: [
      { id: "blt-s-black", size: "S", color: "Black", priceAud: 45 },
      { id: "blt-m-black", size: "M", color: "Black", priceAud: 45 },
      { id: "blt-l-black", size: "L", color: "Black", priceAud: 45 },
      { id: "blt-xl-black", size: "XL", color: "Black", priceAud: 45 },
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
