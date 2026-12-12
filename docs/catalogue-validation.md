# Catalogue validation: candidate queue

This is an **internal working queue, not the public product catalogue**. All 15 candidates below are **paused / unverified**. Names and category assignments are founder-supplied hypotheses, not confirmed offer titles, campus demand, stock, seller identity or permission to publish. Do not copy them into `src/data/products.ts` as active offers until all applicable checks below pass. The four existing demonstration records remain paused.

The current static catalogue requires fields unsuitable for unknown offers (such as a numeric price and last-checked timestamp). This queue deliberately leaves unknowns blank rather than inventing placeholder seller names, dates or affiliate links. No credentials or private tracking URLs should be committed here. Twelve to sixteen products is a hypothesis, not a publication quota.

## Candidate queue

| # | Category | Candidate (unverified) | Source lead | Publication status |
|---|---|---|---|---|
| 1 | Power & Mobile | Oraimo PowerNova QF1 27,000mAh | [Oraimo category](https://www.jumia.ug/oraimo/) — identify exact offer | Paused |
| 2 | Power & Mobile | Oraimo PowerNova L11 10,000mAh | Exact offer not established | Paused |
| 3 | Power & Mobile | Oraimo BraidLine 100W Type-C cable | Exact offer not established | Paused |
| 4 | Power & Mobile | Oraimo 3-in-1 charging cable | Exact offer not established | Paused |
| 5 | Computing | Toshiba 64GB flash drive | Exact offer not established | Paused |
| 6 | Computing | Aluminium adjustable laptop stand | Exact offer not established | Paused |
| 7 | Computing | Dell Slim wireless mouse | Exact offer not established | Paused |
| 8 | Computing | Duslang laptop school bag | Exact offer not established | Paused |
| 9 | Hostel | SPJ 1.8L electric kettle | Exact offer not established | Paused |
| 10 | Hostel | Mythco rechargeable study lamp | Exact offer not established | Paused |
| 11 | Hostel | Wardrobe storage bins | Exact offer not established | Paused |
| 12 | Audio | Oraimo SpaceBuds Lite | [Candidate product page](https://www.jumia.ug/oraimo-spacebuds-lite-sound360-anti-lost-true-wireless-earbuds-black-259321600.html) — check redirect and exact offer | Paused |
| 13 | Audio | Oraimo Air Buds 4 ENC | Exact offer not established | Paused |
| 14 | Audio | Oraimo SpaceBox 8W Bluetooth speaker | [Jumia mobile category](https://www.jumia.ug/mobile-phones/) — identify exact offer | Paused |
| 15 | Audio | Oraimo BoomPop Lite headphones | [Jumia mobile category](https://www.jumia.ug/mobile-phones/) — identify exact offer | Paused |

### Research limits

The SpaceBuds product page was opened during research and identified a possible individual product and marketplace seller. This is only a lead: the page may redirect to another offer, and its price, stock and seller can change. It did not establish Nkozi delivery, a current affiliate agreement, attribution, or rights to republish its images or data. Search results for the category pages varied in date and price, so they are not used as current price checks. The illustrative product images supplied with the candidate list include third-party images and must not be assumed licensed or to depict the same marketplace offers.

## Verification checklist — repeat for each exact offer

Record the following in an operator-controlled verification record before making a listing public. Do not store identity documents, passwords, payout details, Mobile Money PINs, or private tracking links in this repository.

- [ ] Exact product title and variant, canonical individual source URL, actual marketplace seller and purchase destination verified.
- [ ] Current price in UGX, observed availability, accurate specifications, checker and ISO date/time recorded from the same offer. Recheck after any material change; pause stale or inaccurate listings.
- [ ] Nkozi/Mpigi destination and pickup or delivery options, cost, estimate and time checked, if a delivery claim will be made. Do not extrapolate from Kampala or another offer. Check hostel restrictions when relevant.
- [ ] Image **and product data** usage rights documented with a permission/terms reference; image matches the offer. Do not copy or scrape without authorisation.
- [ ] Commercial route verified. For affiliate links: programme eligibility, permitted channels, link generation, attribution, payout and territory terms confirmed with the partner. Use the complete partner-issued link; do not guess parameters. JForce assisted purchasing is a different model and is not enabled by this project.
- [ ] A link resolves to the intended offer. A click is **not** evidence of an attributed order; confirm a genuine qualifying customer's order in the partner dashboard, subject to programme rules. Do not use prohibited self-referrals.
- [ ] Seller, price-check time, availability, referral disclosure and seller-handled payment, delivery, returns and support are clear on the site. Confirm final price and stock at source.
- [ ] Pause or remove the offer if permission, product facts, link or price freshness is uncertain. Do not publish an unverified sample to fill a target count.

**Implementation gap:** the current static product type has one `outboundUrl`, no separately verified partner/source link or publication approval record, and serializes product objects to the client. Runtime click logs are not durable business analytics. Resolve these limitations before enabling a live partner route. [ARN-72](https://linear.app/arnoldsprojects/issue/ARN-72/static-catalogue-freshness-gate-and-outbound-click-filtering-supabase) now hides any listing whose `lastCheckedAt` is more than 24 hours old at request time; Supabase remains deferred. Each active listing must therefore be re-verified and its `lastCheckedAt` updated at least every 24 hours to stay public. [ARN-71](https://linear.app/arnoldsprojects/issue/ARN-71/verify-jumia-uganda-affiliatekol-enrolment-tracking-and-pre-payout) tracks unverified Jumia Uganda affiliate eligibility and terms. No live Jumia affiliate route is authorised by this document.

## Pilot measurement

Use permission-based outreach and product-specific links. Record visitors, product views and outbound clicks separately from partner-attributed orders, approved and paid commissions, reversals and costs. A 14-day review should consider exposure as well as conversion; a product with few views has insufficient evidence to reject. Do not claim that the existing server logs provide durable visitor or conversion analytics.

## Initial manual checks — 2026-12-12

User attested permission to use product data and approved product-matched placeholder illustrations; no specific rights document or programme agreement was supplied. The illustrations for these records are AI-generated and explicitly labelled, not Jumia images. No affiliate route is active. Both records store the literal inactive `[]` tracking placeholder and use their ordinary source URL for navigation. No delivery claim is made. The site shows neither recorded prices nor stock as current.

| Offer checked | Source and seller at check | Observation (UTC, 2026-12-12) |
|---|---|---|
| Oraimo SpaceBuds Lite Sound360, black, SKU OR212EA3BFTIJNAFAMZ | [Jumia](https://www.jumia.ug/spacebuds-lite-sound360-anti-lost-true-wireless-earbuds-black-oraimo-mpg7317411.html), Oraimo KE Flagship store-COD | Around 06:46: UGX 35,000 flash sale, 28 in stock; Bluetooth 5.4. Flash price may expire quickly. |
| EAGEAT 10 Speed Adjustable Laptop Stand + Phone Stand, SKU GE779EA35IJDQNAFAMZ | [Jumia](https://www.jumia.ug/eageat-10-speed-adjustable-laptop-standphone-stand-143516609.html), DangBa-cod | Around 06:46: UGX 9,799, in stock; 10 adjustment levels. |

These observations are historical, not a guarantee of current price, stock, seller, delivery or link availability. Recheck before relying on them. Other queue items remain paused. The above supersedes the earlier implementation-gap note as to separate inactive tracking placeholders and price suppression; no live partner route is authorised.
