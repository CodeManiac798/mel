# Beleza by Mel

A premium editorial homepage for **Beleza by Mel** — a personal luxury beauty
brand. Built as a high-end demo that elevates the brand's Instagram presence into
a calm, confidence-driven digital experience.

> _Enhancing Beauty, Effortlessly._

## Tech Stack

- **Next.js 14** (App Router)
- **Tailwind CSS** — custom soft-luxury design tokens
- **Framer Motion** — subtle editorial motion + scroll reveals
- **Lucide Icons**
- **TypeScript**

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To create a production build:

```bash
npm run build
npm run start
```

## Homepage Sections

1. **Hero** — full-screen editorial intro with trust indicators
2. **About / Trust** — "Beauty In Trusted Hands"
3. **Services** — Brows · Lashes · Keratin · Beauty Treatments
4. **Results** — draggable before/after transformation sliders
5. **Client Experience** — trust metrics + testimonials
6. **Why Clients Choose Mel** — numbered reasons to book
7. **Booking** — elegant appointment request form
8. **Instagram** — beauty journey gallery
9. **Footer** — minimal luxury contact + links

## Design System

The warm, feminine palette lives in [`tailwind.config.ts`](tailwind.config.ts):
ivory, cream, sand, beige, champagne, taupe, mocha, gold and warm charcoal.
Typography pairs **Cormorant Garamond** (editorial serif headings) with **Jost**
(clean sans body), loaded via `next/font`.

## Customising for Launch

- **Imagery** — photos are Unsplash placeholders referenced by id in
  [`lib/content.ts`](lib/content.ts). Swap each `photo` id for Mel's own
  campaign photography. Every image degrades gracefully to a warm champagne
  gradient if it fails to load (see [`components/ui/SmartImage.tsx`](components/ui/SmartImage.tsx)).
- **Copy, services, testimonials, metrics** — all editable in
  [`lib/content.ts`](lib/content.ts).
- **Booking form** — currently a front-end demo. Wire `handleSubmit` in
  [`components/Booking.tsx`](components/Booking.tsx) to a booking provider or
  email service before launch.
- **Brand contact details** — update `brand` in [`lib/content.ts`](lib/content.ts).
