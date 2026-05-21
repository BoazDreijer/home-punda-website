# Home Punda

Pre-sale marketing site for six luxury residences in **Punda, Willemstad, Curaçao** — the UNESCO old town.

Built with **Next.js (App Router) + TypeScript + Tailwind CSS + Framer Motion**. Fully static-exportable.

---

## Run locally

```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm start
```

Requires Node 18.17+ (tested on Node 24).

---

## Where to edit content

Everything content-related lives in two files. No code changes needed.

### 1. The residences — `data/residences.ts`

The single source of truth for all 6 units. Each residence is an object:

```ts
{
  slug, name, floor, unitLabel, status,
  beds, baths, sizeSqm, priceUsd,
  balcony, parking, shortDescription,
  features: [ ... ],
  gallery: [ url, url, url ],
  floorPlan: url,
  accent: "coral" | "ochre" | "teal" | "sky"
}
```

- **Change a price** → edit `priceUsd`.
- **Change availability** → edit `status` to `"Available"`, `"Reserved"`, or `"Sold"`.
- **Replace images** → swap the `gallery` URLs (use `next/image`-friendly sources, or drop files into `/public/images/` and reference as `/images/your-file.jpg`).
- **Replace floor plan** → swap the `floorPlan` URL.

The Home page, Residences overview, and individual residence pages all read from this file.

### 2. Brand / project config — `config/site.ts`

- **Rename the project** → change `projectName`.
- **Tagline, contact info, address, social links, broker/architect/developer credits** all live here.
- **Headline price range** is computed from the residences data; no need to edit unless you override `priceRange`.

### Other content

- **Hero copy** → `components/Hero.tsx`
- **Home sections (welcome, news, credits)** → `app/page.tsx`
- **Location highlights** → `app/location/page.tsx`
- **Investment case** → `app/why-punda/page.tsx`

---

## Design system

- **Colors** (Tailwind tokens in `tailwind.config.ts`):
  - Neutrals: `bone`, `cream`, `sand`, `oat`, `ink`, `graphite`, `mist`
  - Punda accents: `coral`, `ochre`, `teal`, `sky` (+ deeper variants `coralDeep`, `tealDeep`, `ochreDeep` for AA-contrast text)
- **Fonts** (loaded via `next/font/google` in `app/layout.tsx`):
  - Display serif → **Fraunces**
  - Body sans → **Inter**
  - Swap them in `app/layout.tsx` — e.g. replace `Fraunces` with `Cormorant` or `Playfair Display`.
- **Motion** → `framer-motion`. `components/Reveal.tsx` is the shared scroll-reveal primitive. Hero uses subtle parallax via `useScroll` + `useTransform`. Reduced motion is respected globally.
- **Arched image frames** → `.arch` utility in `globals.css` (a nod to French + colonial architecture).

---

## Forms — TODO: wire to a real handler

The inquiry form lives in **`components/InquiryForm.tsx`**. It currently fakes submission with a 700 ms delay and shows a thank-you state.

To go live, replace the `onSubmit` body in `InquiryForm.tsx` with one of:

- **Formspree** — set `action="https://formspree.io/f/XXXX"` on the `<form>` and remove the JS handler.
- **Resend / SendGrid via Next.js route handler** — add `app/api/inquiry/route.ts` and `fetch("/api/inquiry", { method: "POST", body: new FormData(form) })`.
- **HubSpot / Pipedrive** — paste their form endpoint into the `action`.

A grep for `TODO` in the repo will surface every placeholder (form, hero image, floor plans, contact details, real domain).

---

## Accessibility & performance

- Semantic landmarks (`<header>`, `<main>`, `<nav>`, `<footer>`), skip link, keyboard-navigable nav, AA-contrast accents (use `coralDeep` / `tealDeep` / `ochreDeep` for accent text on light surfaces).
- All images use `next/image` with explicit `sizes`. Hero uses `priority`.
- Respect `prefers-reduced-motion` (both via CSS and Framer Motion's `useReducedMotion`).
- Per-page metadata + `app/sitemap.ts` + `app/robots.ts` for SEO.

---

## Deploy to Vercel

The fastest path:

```bash
npx vercel              # link & deploy preview
npx vercel --prod       # promote to production
```

Or push the folder to a GitHub repo and import it at <https://vercel.com/new>. No env vars are required for the placeholder build. When you wire the inquiry form, add any service keys as Vercel env vars.

For a static export (e.g. to deploy to Netlify or S3), add `output: "export"` to `next.config.mjs` and run `npm run build` — the static site is emitted to `/out`.

---

## File map

```
app/
  layout.tsx              # root, fonts, nav, footer
  page.tsx                # Home
  residences/
    page.tsx              # Residences overview
    [slug]/page.tsx       # Per-unit detail (gallery, specs, floor plan, inquiry)
  location/page.tsx
  why-punda/page.tsx
  contact/page.tsx
  not-found.tsx
  sitemap.ts, robots.ts
  globals.css
components/
  Hero.tsx                # parallax hero
  Nav.tsx, Footer.tsx
  FeatureStrip.tsx        # elevator · parking · balcony · UNESCO · no transfer tax
  ResidenceCard.tsx
  StatusBadge.tsx
  CTABand.tsx
  InquiryForm.tsx         # TODO: wire to real handler
  Reveal.tsx              # scroll-reveal motion primitive
  Button.tsx, Container.tsx, SectionEyebrow.tsx
config/site.ts            # brand identity — rename here
data/residences.ts        # the 6 residences — edit here
lib/format.ts             # USD formatter
lib/cn.ts                 # className helper
tailwind.config.ts        # color & font tokens
```

---

## Replacing placeholder images

All current imagery uses Unsplash URLs for demonstration. To swap in real renders:

1. Drop files into `public/images/` (e.g. `public/images/1a-living.jpg`).
2. Replace the URL strings in `data/residences.ts` with `"/images/1a-living.jpg"`.
3. The hero image lives in `components/Hero.tsx` — same swap.
4. The location aerial lives in `app/location/page.tsx`.

`next/image` will automatically optimize files served from `/public`.
