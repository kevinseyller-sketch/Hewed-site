# Hewed — E-commerce site

Next.js site for Hewed (heavyweight apparel for carpenters/tradespeople).
Stack: Next.js 14 (App Router) + TypeScript + Tailwind CSS + Stripe Checkout.

## 1. Install the project locally

Requires Node.js 18+.

```bash
cd hewed-site
npm install
```

## 2. Set up Stripe

1. Create an account at https://dashboard.stripe.com if you don't have one.
2. In the dashboard, grab your **test mode** secret key (Developers → API keys):
   it starts with `sk_test_...`
3. Copy the example env file:
   ```bash
   cp .env.local.example .env.local
   ```
4. Open `.env.local` and paste your Stripe key into `STRIPE_SECRET_KEY`.

You can test payments with a fake card: `4242 4242 4242 4242`,
any future expiry date, any CVC.

When you're ready to accept real payments, switch Stripe to **live mode**
and swap `sk_test_...` for `sk_live_...`.

## 3. Run the site locally

```bash
npm run dev
```

The site runs at http://localhost:3000

## 4. Deploy on Vercel (free to start)

1. Create an account at https://vercel.com (you can sign in with GitHub).
2. Push this project to a GitHub repo (`git init`, `git add .`, `git commit`,
   then push to a new GitHub repo).
3. On Vercel: "Add New Project" → import your GitHub repo.
4. In the Vercel project settings, add the environment variables
   (Settings → Environment Variables):
   - `STRIPE_SECRET_KEY`
   - `NEXT_PUBLIC_SITE_URL` (use the Vercel URL, e.g. `https://hewed.vercel.app`,
     then your final domain once it's connected)
5. Deploy. Vercel gives you a working `https://hewed.vercel.app` URL
   immediately.

## 5. Connect your domain (hewed.com.au)

Once the domain is purchased (Namecheap, auDA, etc.):
1. In Vercel → Settings → Domains → add `hewed.com.au`
2. Vercel gives you DNS records to add at your domain registrar
3. Once it propagates (a few hours), the site is live on your real domain

## 6. Next steps (not done yet)

- **Real product photos**: replace the placeholders in `lib/products.ts`
  (the `images` field) with your real photos, placed in `public/products/`
- **Printful integration**: to automatically send the order to the printer
  once a Stripe payment goes through (via a Stripe webhook + the Printful
  API). Happy to help add this when you're ready.
- **Stripe webhook**: right now, the site redirects to a confirmation page
  after payment, but there's no server-side webhook yet to confirm the
  payment was actually received (useful for triggering the confirmation
  email and the order to the printer automatically). Worth adding before
  the real launch.

## Brand assets

The Hewed wordmark logo lives in `public/brand/`:
- `hewed-logo.png` — original square export
- `hewed-logo-cropped.png` — cropped wordmark, used across the site (header,
  footer, product placeholders)

Brand colours (`tailwind.config.js`):
- `rust` (#DD7011) — primary orange, from the logo background
- `moss` (#2F3E2A) — dark green, from the logo type
- `cream` (#EDE7DA) — site background
- `char` (#2A2723) — body text / dark sections

## Project structure

```
app/
  page.tsx                  → homepage
  product/[slug]/page.tsx   → dynamic product page
  cart/page.tsx             → cart page
  order-confirmed/          → page shown after successful payment
  about/page.tsx            → brand story
  api/checkout/route.ts     → creates the Stripe checkout session
lib/
  products.ts               → product catalog (to connect to Printful later)
  cart-context.tsx          → cart logic (React Context + localStorage)
components/
  Header.tsx, Footer.tsx, ProductSelector.tsx
public/
  brand/                    → logo files
  products/                 → product photos (currently empty, placeholders in use)
```
