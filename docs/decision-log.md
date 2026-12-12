# Decision Log

Append-only record of architecture and product decisions. Never edit past entries — supersede them with a new entry.

---

## Entry #001 — Start with a static TypeScript catalog on Next.js + Tailwind CSS before introducing a database

**Date:** 2026-12-11
**Status:** Proposed for governance review; static catalog explicitly requested for this phase
**Owner:** Project founder

### Context

Bbeeyi Layisi is a mobile-first commerce discovery and referral storefront for the UMU Nkozi campus community. Capital and complexity budgets are near-zero: the goal is the smallest maintainable implementation that can manually validate commercial demand (catalogue size remains a hypothesis) before committing to backend infrastructure.

### Decision

Start with a **static, strictly typed TypeScript catalog** (`src/data/products.ts`) as the single source of truth, rendered by a **Next.js (App Router) + TypeScript + Tailwind CSS** application scaffolded with `--src-dir`. Outbound clicks are logged via a lightweight Next.js Route Handler (`src/app/go/[slug]/route.ts`) that writes `slug`, `sellerName`, and a timestamp to server stdout/logs and issues a `302` redirect to the seller's `outboundUrl`.

No database, ORM, auth, cart, checkout, or payment system is introduced at this stage. Listings with `availability === 'paused'` (including the 4 initial `SAMPLE / UNVERIFIED PLACEHOLDER` items) are hidden from all public storefront views.

### Alternatives Considered

| Alternative | Why rejected (for now) |
|---|---|
| Supabase / Postgres + Prisma | Adds cost, ops, auth, and schema migration overhead before demand is proven |
| Medusa / headless commerce | Heavy backend + checkout scope far beyond manual validation needs |
| Stripe / cart / checkout | Bbeeyi Layisi is a referral discovery layer, not a merchant — checkout would misrepresent the model |
| Web scraping / auto price sync | Trust and accuracy risk; manual verification with `lastCheckedAt` is the compliance baseline |

### Consequences

- **Positive:** Near-zero cost, instant deploy, trivially reviewable listings (git history = audit trail), fastest path to G1–G4 validation gates.
- **Negative:** No dynamic inventory, no seller self-service, manual `lastCheckedAt` upkeep. Accepted as the cost of validation.
- **Revisit trigger:** After commercial validation, record a new entry before introducing any database or backend service.

### Related

- `README.md` — project purpose, setup, validation gates
- `.clinerules` — no-database / no-scraping guardrails for future sessions
- UX/UI direction: distinctive-frontend system (bold geometric type, cohesive tokens, scarce lime CTA) with Material Design 3 component patterns used only where convenient

### Linear context and outstanding decisions

The [Linear decision register](https://linear.app/arnoldsprojects/document/bbeeyi-layisi-project-decision-register-55723b5d3277) treats stack and catalogue size as provisional. The present user request selects a static TypeScript catalog for this phase; [ARN-72](https://linear.app/arnoldsprojects/issue/ARN-72/build-supabase-catalogue-price-freshness-controls-and-referral-routing) proposes Supabase and 24-hour price suppression, which are not approved by this entry. The freshness rule needs separate review.

[ARN-71](https://linear.app/arnoldsprojects/issue/ARN-71/verify-jumia-uganda-affiliatekol-enrolment-tracking-and-pre-payout) records unresolved Uganda affiliate eligibility and terms. Use mock links for testing; do not claim a live commission relationship until verified. The Linear register calls for preserving supplied logo artwork; compare it with the requested custom SVG before implementation. Some Linear material carries a December 12 date, later than this entry; verify its date rather than assuming its chronology.

## 2026-12-12 — Initial ordinary Jumia links

The user requested Jumia research and publication, attested that permission was granted, and approved product-matched placeholder illustrations. The specific permission instrument and programme enrolment were not supplied: this records the user's attestation, not independent confirmation of an affiliate agreement. Individual pages were manually checked; no automated sync was introduced. Two candidate offers may be shown with AI-generated category illustrations clearly labelled as such and ordinary non-affiliate Jumia links. `[]` is an inactive partner-link placeholder, never a redirect destination. Affiliate tracking must not be claimed until independently verified.

To avoid stale or flash-sale prices and stock, the storefront directs shoppers to check both on Jumia instead of displaying recorded values. Seller is labelled as observed at the last check; verify current seller, delivery and final terms at source. No Nkozi delivery claim is made. Product facts, route, and permission should be rechecked and listings paused when uncertain. This does not approve databases or automatic price synchronization.

## 2026-12-12 — Medusa starter patterns for referral baseline

The founder requested the Medusa DTC starter and then explicitly chose to retain the Jumia referral model rather than adopt a merchant backend, cart and checkout. We reviewed the MIT-licensed starter at commit `a7f4c9c8b5af171dcd87b89e4bd6d5f5a1cb357e` as a reference, not a running Medusa installation or a GitHub fork. Its dedicated store and URL-based search informed an independently implemented, shareable store page, category filters and product discovery. No upstream source files were copied. Existing static catalogue, publication checks, non-affiliate routing, and current-price warnings remain in force; the earlier no-database/no-checkout decision is unchanged.

## 2026-12-12 — Stock photography instead of generated product illustrations

The founder prefers real photography to AI-generated visuals. Use manually selected Pexels stock photos for the hero and the two active listings, with visible photographer/source credits and explicit notices that product images do not depict the actual offered item. Image and source links, attribution and licensing basis are recorded with each listing. These are category illustrations, not exact product or seller photos, and do not imply endorsement. Visitors must verify product appearance at the source. Images are loaded from Pexels' CDN, so image requests disclose visitors' IP addresses to Pexels and depend on its availability.

No API integration, automatic publication or price sync has been introduced. API use would require a valid key, review of provider terms and human image approval; Pexels reports new API key issuance is paused. Existing manually checked offer and seller-link safeguards are unchanged.

## 2026-12-12 — Operator-only Pexels candidate discovery

The founder requested integration of `omkarcloud/pexels-scraper` and confirmed that Pexels has granted permission for this specific automated access. This is the founder's attestation; the permission instrument, scope and duration were not independently reviewed. The tool may only be used within that permission and the applicable Pexels terms. The image-search exception does not authorise Jumia scraping, automated publication, automatic price sync, or bypassing provider blocks or limits. Stop if permission or access is withdrawn.

An operator-run adapter searches through a separately installed, pinned upstream checkout and prints unreviewed image candidates; it never modifies the catalogue or publishes results. Every image still requires human review of exact-item mismatch, people/brands, rights and attribution. No scraper service, credentials or Python dependencies are deployed with the storefront. GitHub source code is MIT licensed but that does not grant rights to Pexels content or endpoints.

## 2026-12-12 — Defer Supabase; static freshness gate and click filtering (ARN-72)

**Status:** Accepted by the founder; implementation pending under [ARN-72](https://linear.app/arnoldsprojects/issue/ARN-72/build-supabase-catalogue-price-freshness-controls-and-referral-routing)

Supabase, and any other database, remains deferred until post-pilot validation, consistent with Entry #001 and its revisit trigger. ARN-72 is rescoped to controls that work with the static catalogue in `src/data/products.ts`:

- **24-hour freshness gate.** `isPublicProduct` will treat a listing as non-public when its `lastCheckedAt` is more than 24 hours old (or implausibly in the future), hiding it from the home catalogue, `/store`, product detail, related products and `/go/[slug]` through the shared helper. Every public view must evaluate this at request time so cached pages cannot show an expired listing. This is a visibility gate, not a refresh mechanism: nothing is re-checked or synced automatically, and a hidden listing returns only after a person re-verifies it at source and updates `lastCheckedAt`. Recorded prices are still not displayed as current. This supersedes earlier notes that the 24-hour rule was not adopted, in this limited sense only.
- **Bot/prefetch click filtering.** `src/app/go/[slug]/route.ts` will skip logging requests that identify as prefetch/prerender or as known bots and link-preview crawlers, while still redirecting allowlisted destinations. Filtering is best-effort; logs remain indicative traffic data, not evidence of orders, attribution or commissions.

### Consequences

- With manual checks only, each listing leaves public view 24 hours after its last check, and the catalogue may become empty. This is accepted as safer than showing stale offers. The two listings checked at `2026-12-12T06:46:57Z` will be hidden from `2026-12-13T06:46:57Z` once the gate ships unless re-verified ([ARN-73](https://linear.app/arnoldsprojects/issue/ARN-73/revalidate-active-offers-and-image-permissions-for-the-pilot)).
- Visibility depends on the server clock.
- `.clinerules`, README and `docs/catalogue-validation.md` should be updated to describe the gate when it is implemented.
- Not approved by this entry: Supabase or any database, RLS, price-observation history, sync runs, durable click storage, automated price sync, scraping, or partner tracking URLs (still blocked on [ARN-71](https://linear.app/arnoldsprojects/issue/ARN-71/verify-jumia-uganda-affiliatekol-enrolment-tracking-and-pre-payout)).


## 2026-12-12 — ARN-72 static controls implemented

The static freshness gate, per-request product detail rendering, and best-effort bot/prefetch click-log filtering described in the preceding entry are implemented in the working tree. Five Node tests pass, covering the 24-hour boundary, invalid/future timestamps, paused and sample visibility, catalogue re-evaluation, and unchanged redirects for filtered requests. The implementation does not refresh offers or alter their check times. Build and lint were started but their completion could not be observed in this environment; ARN-72 remains In Progress pending those checks and manual offer re-verification under ARN-73.
