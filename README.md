# Bbeeyi Layisi

**Mobile-first commerce discovery & referral storefront for the Uganda Martyrs University (UMU) Nkozi campus community.**

Bbeeyi Layisi helps UMU students and staff discover useful products from traceable sellers, see when price and availability were last checked, and continue to the seller's own page to buy. Bbeeyi Layisi itself does not sell, deliver, or handle returns — it is a trusted discovery layer with transparent referral disclosure.

> **Referral disclosure:** Current outbound links are ordinary, non-affiliate links; Bbeeyi Layisi does not currently earn referral commissions through them. Prices and availability are set by the seller and can change at the seller's source. We never claim products are "always cheaper" and never promise delivery or returns handled by Bbeeyi Layisi.

---

## 1. Purpose

- Give the UMU Nkozi community one fast, mobile-first place to find campus-relevant gear (power & mobile, computing, hostel essentials, audio).
- Make every listing traceable: named seller/source, working outbound link, last-checked timestamp, and observed availability.
- Validate commercial demand manually with near-zero capital before investing in any backend, database, or checkout system.

## 2. Brand Identity

| Token | Value | Usage |
|---|---|---|
| Warm White (background) | `#F7F8F3` | Page background, surfaces |
| Near-Black (ink) | `#0C1014` | Primary text, wordmark body |
| Lime (accent / CTA) | `#BEFB02` | Primary CTA highlight only — use sparingly to preserve emphasis |

**Wordmark:** Stacked two-line bold geometric sans-serif — `Bbeeyi` above `Layisi`. In `Layisi`, the first `i` dot is lime `#BEFB02` and the final `i` dot is near-black `#0C1014`. The supplied artwork also has a lime dot on the final `i` of `Bbeeyi`. The site uses the original transparent PNG through `src/components/BrandWordmark.tsx`; the supplied 4× version is retained alongside it in `public/brand/`.

**Design direction:** Distinctive-frontend system (see `docs/decision-log.md`): extreme weight contrast (900 display / 400 body), cohesive token system, orchestrated but lightweight load motion. Material Design 3 patterns (filter chips, search bar, cards, filled buttons) are used only where convenient — they do not override the brand system. Mobile-first, high contrast, minimum 44px touch targets, fast on budget Android devices and variable campus connections.

## 3. Tech Stack

- **Next.js** (App Router) + **TypeScript** + **Tailwind CSS**, using `src/`
- **Single source of truth:** `src/data/products.ts` — a strictly typed local catalog (catalogue size is a hypothesis, not a launch requirement; planned initial data includes 4 `SAMPLE / UNVERIFIED PLACEHOLDER` items that are hidden from public views)
- **Outbound tracking:** `src/app/go/[slug]/route.ts` — logs the click (`slug`, `sellerName`, timestamp) to server stdout/logs, then issues a `302` redirect to the seller's `outboundUrl` (redirects home if the listing is paused or missing)

**Explicitly NOT in scope yet:** Medusa, Prisma, Supabase, Stripe, shopping cart/checkout, database, web scraping. See `.clinerules` and `docs/decision-log.md` Entry #001.

## 4. Local Setup

**Prerequisites:** Node.js 20+ (verified: Node 22 / npm 10), npm.

```bash
# 1. Install dependencies (after scaffolding)
npm install

# 2. Run the dev server
npm run dev
# → http://localhost:3000

# 3. Production build (must pass before any PR)
npm run build

# 4. Lint
npm run lint
```

Run the catalogue freshness tests with `node --test tests/catalogue-freshness.test.mjs` (Node 22.18+ for native TypeScript imports).

> **Status:** All four sample listings remain paused. The public catalogue can be empty when no manual checks are fresh. Verified listings and commercial arrangements are still required before launch.

## 5. Data & Compliance Rules

Every listing in `src/data/products.ts` MUST include:

- `sellerName` — traceable seller/source name
- `outboundUrl` — working outbound URL to the seller
- `lastCheckedAt` — ISO timestamp of the last manual price/availability check
- `availability` — `in-stock` | `limited` | `paused`
- Accurate specs and `imageRightsBasis` (why we are allowed to show the image)

**Visibility rule:** Any product with `availability === 'paused'` is hidden from all public storefront views automatically. Sample/placeholder listings ship as `paused` so they never appear publicly until replaced with verified listings.

**Freshness rule:** A listing whose `lastCheckedAt` is more than 24 hours old at request time (or more than 5 minutes in the future) is also hidden from every public view, and `/go/[slug]` sends it to the home page. This is a visibility gate, not a refresh: nothing is re-checked automatically. To restore a listing, re-verify it at the seller's source and update `lastCheckedAt`.

The catalogue size is a planning hypothesis, not a quota. Verify product data and image usage rights, purchase routes and permissions before publication; pause stale, inaccurate or unauthorised offers. Record the actual seller and who handles payment, delivery, returns and support.

**Trust rules (non-negotiable):**

- Disclose affiliate/referral relationships on every view (header strip + footer).
- State that prices/availability can change at the seller's source.
- Never claim products are "always cheaper."
- Never promise delivery or returns handled by Bbeeyi Layisi.

## Commercial evidence and open decisions

Marketplace affiliate links require verified eligibility, permitted promotion and asset use, attribution and payout terms; independent supplier referrals require a documented agreement. Jumia Uganda KOL eligibility and payout conditions are unverified ([ARN-71](https://linear.app/arnoldsprojects/issue/ARN-71/verify-jumia-uganda-affiliatekol-enrolment-tracking-and-pre-payout)). Do not claim affiliation, invent tracking parameters, or treat test clicks as orders or commissions. JForce assisted ordering is a separate model and is excluded from the initial offer.

[ARN-72](https://linear.app/arnoldsprojects/issue/ARN-72/static-catalogue-freshness-gate-and-outbound-click-filtering-supabase) was rescoped: Supabase is deferred until post-pilot validation, and a static 24-hour freshness gate is implemented (see section 5). Outbound click logs skip known bots, link previews and prefetch requests on a best-effort basis; they are indicative traffic data, not evidence of orders or commissions.

UGX 300,000 net monthly income is a founder target, not a forecast. Measure earned and paid commissions separately from clicks, after attributable costs and reversals.

## 6. Validation Gates

The project advances only when each gate passes:

| Gate | Criterion |
|---|---|
| **G0 — Docs** | README, decision log Entry #001, and `.clinerules` reviewed and approved |
| **G1 — Build** | `npm run build` passes with zero TypeScript/ESLint errors |
| **G2 — Compliance** | Every listing has all required fields; paused/sample listings hidden from public views; referral disclosure visible |
| **G3 — UX** | Mobile-first catalog (filter pills + search) usable on a budget Android viewport; CTA links route through `/go/[slug]`; 44px+ touch targets |
| **G4 — Manual validation** | Evidence of student demand and a permitted revenue pathway or documented supplier agreement; listings manually verified, accurate and maintainable, with working outbound links |

## 7. Planned Project Structure

```
src/
  app/
    page.tsx                  # Home page and product catalogue
    store/page.tsx            # Searchable, filterable and sortable store
    product/[slug]/page.tsx   # Product detail (specs, seller route, trust notice)
    go/[slug]/route.ts        # Click log + 302 outbound redirect
    globals.css               # Design tokens (#F7F8F3 / #0C1014 / #BEFB02)
  components/
    BrandWordmark.tsx         # Supplied stacked wordmark artwork
    Catalog.tsx               # Client-side home catalogue filters and search
    Header.tsx                # Wordmark + referral disclosure strip
    ProductCard.tsx           # Image, UGX price, seller badge, checked date, CTA
    TrustFooter.tsx           # Referral model, timestamps, privacy notice
  data/products.ts            # Single source of truth (typed catalog)
  types/product.ts            # Strict Product interface
docs/decision-log.md          # Architecture decisions
.clinerules                   # Agent/session guardrails
```

## 8. Roadmap

1. **Now:** Static typed catalog + storefront UI + outbound click logging (this milestone).
2. **Next (only after commercial validation):** Revisit database, auth, or seller dashboard — recorded as a new decision-log entry.
3. **Later:** Consider checkout/affiliate network integrations only if manual validation proves demand.

## 9. Editing Listings

1. Open `src/data/products.ts` and add/update a listing with all required compliance fields.
2. Set `availability: 'paused'` for anything unverified, out of stock, or pending re-check — it disappears from public views instantly.
3. Update `lastCheckedAt` (ISO) every time you verify price/availability at the seller's source.
4. Run `npm run build` and confirm G1–G2 before committing.
