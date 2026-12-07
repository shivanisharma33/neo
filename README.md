# NeoCloudz — $500 Credit Landing Page

A single-goal sign-up landing page: every call to action leads to
`console.neocloudz.com/authentication/signup`. Built with Next.js 15 (App Router),
TypeScript and GSAP. Brand tokens come from the live neocloudz.com stylesheet.

## Run

```bash
npm install
npm run dev        # http://localhost:3000  (builds into .next-dev)
npm run build && npm start   # production (builds into .next)
npm run clean      # delete both build folders if a build ever gets stuck
```

Dev and production use separate output folders (see `next.config.mjs`), so running
`npm run build` while `npm run dev` is open no longer breaks the dev server with
"Cannot find module './NNN.js'".

## Page flow

Offer bar → header (same nav as neocloudz.com) → hero with Compute Pass + sign-up →
platform stats → GPUs vs Token Factory → model pricing (filter/sort) → 3 steps →
infrastructure + partners → FAQ → final CTA → footer. A sticky sign-up bar appears on
phones once the hero CTA scrolls away.

## Where things live

| Path | What |
| --- | --- |
| `lib/content.ts` | All copy, nav links, prices, FAQ. Edit content here. |
| `app/globals.css` | Design tokens and all styles, organized by section. |
| `components/Header.tsx` | Offer bar, desktop dropdowns, mobile drawer. |
| `components/CreditPass.tsx` | Interactive $500 Compute Pass card in the hero. |
| `components/HeroConsole.tsx` | Interactive provisioning console in the GPU panel. |
| `components/sections/*` | One component per section. |
| `components/Motion.tsx` | GSAP reveals, cursor spotlight; respects reduced motion. |

## Open items before launch

- **API base URL** — code samples read `NEOCLOUDZ_BASE_URL` and use
  `<model-id-from-console>` because neither value is published yet.
- **Verification step** — step 2 doesn't yet say what verification requires or how long it takes.
- **Do credits apply to Token Factory?** Unconfirmed, so the page only says
  "≈125 B200 hours" and never says the credits cover tokens.
- **Google / Microsoft sign-in** is mentioned as text only. Add direct buttons once
  the console exposes direct OAuth URLs.
