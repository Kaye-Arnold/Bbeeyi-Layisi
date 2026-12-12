# Medusa reference and referral baseline

The founder selected the Jumia referral model, not Medusa merchant checkout. We reviewed [Medusa DTC Starter](https://github.com/medusajs/dtc-starter) at commit `a7f4c9c8b5af171dcd87b89e4bd6d5f5a1cb357e` (MIT). The starter is a Medusa/Next.js monorepo with PostgreSQL, a merchant cart, checkout and customer accounts. Those capabilities cannot purchase Jumia marketplace products and are not enabled here. No GitHub fork was created and no upstream code was copied.

The independently implemented baseline includes a shareable `/store` page, GET search, category filters, alphabetical sorting, product detail pages, recommendations, and outbound seller routing. Public listings continue to pass the existing visibility checks. Source pages control price, availability, payments, delivery and returns; links currently have no affiliate tracking. Search is over the local static catalogue and requires no external service.

Before adding any listing, follow `catalogue-validation.md`. Before adding cart, checkout, account, database or Medusa backend, agree a merchant model and record a new architecture decision. A real production launch also requires operational monitoring, privacy/legal review, and independent verification of third-party seller and permission details.
