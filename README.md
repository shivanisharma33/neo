# NeoCloudz — Landing Page

A short sign-up landing page: **Hero → Models → About → Get started → Footer**.
Next.js 15 (App Router) + TypeScript, no animation library (native CSS + IntersectionObserver).
Brand tokens come from the live neocloudz.com stylesheet.

## Run

```bash
npm install
npm run dev        # http://localhost:3000  (builds into .next-dev)
npm run build && npm start   # production (builds into .next)
npm run clean      # delete both build folders if a build ever gets stuck
```

Dev and production use separate output folders (`next.config.mjs`), so `npm run build`
never breaks a running `npm run dev`.

## Where things live

| Path | What |
| --- | --- |
| `lib/content.ts` | All copy, model data and prices, links. Edit content here. |
| `app/globals.css` | Design tokens and all styles, one block per section. |
| `components/Header.tsx` | Offer bar, in-page nav (Models / About / Get started), mobile menu. |
| `components/sections/Hero.tsx` | Headline, CTAs, `HeroVisual` (GPU package + offer card). |
| `components/sections/Models.tsx` | Token Factory model cards. |
| `components/sections/About.tsx` | Short intro, three capabilities, stats, partner logos. |
| `components/sections/GetStarted.tsx` | Offer + sign-up CTA. |
| `components/Motion.tsx` | Scroll reveal and deep-link scrolling; respects reduced motion. |

All sign-up buttons go to `console.neocloudz.com/authentication/signup`; Sign In goes to
`/authentication/signin`.

## Offer

The page shows **Spend $500, get $500 in credits** (client decision, 2026-12-07). Don't use
"free credits" or "no credit card required" wording. These terms haven't been confirmed yet:
- what counts as "spend"
- whether Token Factory spend counts
- the time window
- credit expiry
- eligibility
