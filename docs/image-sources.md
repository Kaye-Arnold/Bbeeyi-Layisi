# Image sources

These stock photographs were selected manually, not by an API or scraper. They are general visual illustrations, not exact images of the products being sold. Check the seller's own product page for the actual item. Pexels' [license](https://www.pexels.com/license/) permits e-commerce use but prohibits implying endorsement by people or brands pictured, among other restrictions. Review the current license, source page, depicted brands and relevance before adding or reusing images.

| Use | Photographer | Source |
| --- | --- | --- |
| Storefront hero | Riekus | [Workspace photo](https://www.pexels.com/photo/close-up-shot-of-a-laptop-beside-a-black-headphones-on-a-white-desk-8316281/) |
| Earbuds listing | Puru Raj | [Wireless earbuds stock photo](https://www.pexels.com/photo/minimalist-black-wireless-earbuds-display-33298188/) |
| Laptop stand listing | Karina Finger | [Laptop on stand stock photo](https://www.pexels.com/photo/modern-laptop-on-stand-with-mouse-34502055/) |

The site loads these photos from Pexels directly: browsers contact Pexels and images may be unavailable when that provider is blocked. Product records contain the specific source link and credit. Stock imagery is not evidence of the exact model, colour, accessories, authenticity or features of a seller's listing.

## API research

Pexels currently states on its [API page](https://www.pexels.com/api/) that new key issuance is paused, despite older guidance suggesting immediate approval. Its [documentation](https://www.pexels.com/api/documentation/) describes a server-side `https://api.pexels.com/v1/search` endpoint, authorization header, default limits, and prominent Pexels/photographer attribution guidelines. The example supplied in the request uses the website root rather than that API endpoint. No key was requested or stored and no live API was called. If automation is later approved, use server-side credentials, explicit human selection and attribution, validate response and licensing, handle errors/rate limits, and do not auto-publish the first result. Other providers have their own terms.

## Operator-only scraper candidate workflow

The founder confirmed Pexels permission for this specific use; the permission document, scope and duration have not been independently verified. Follow its conditions and current Pexels terms. Stop if access is blocked, permission expires or is withdrawn. This is not approval to bypass rate limits or access controls. The upstream [Pexels Scraper](https://github.com/omkarcloud/pexels-scraper) is a third-party, MIT-licensed project, not Pexels' official API. Its code licence does not license the underlying images. The adapter is pinned against upstream revision `a354b59dabead02efec5c48ca531b9d2e919cfa7`; inspect the checkout and dependencies before running third-party code. Upstream depends on Python packages and uses internal website endpoints that may change.

On an operator's own machine with authorised Pexels network access, create an isolated checkout and virtual environment outside this repository. For example, after reviewing the exact upstream commit:

```sh
git clone https://github.com/omkarcloud/pexels-scraper.git /path/to/pexels-scraper
cd /path/to/pexels-scraper
git checkout a354b59dabead02efec5c48ca531b9d2e919cfa7
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
cd /path/to/Bbeeyi-Layisi
/path/to/pexels-scraper/.venv/bin/python scripts/pexels_candidates.py --scraper-dir /path/to/pexels-scraper --query 'black wireless earbuds'
```

Only run this in a trusted, isolated environment: upstream dependencies are not pinned by this project, and the adapter imports and executes third-party Python code. It returns at most the first search page as JSON on stdout, marked `unreviewed`, without changing the catalogue. The adapter limits upstream retries to one attempt and removes its PEXELS_PROXY setting; do not work around blocks. There is no service, cron job or browser-side scraper. To inspect a saved scraper response offline, run `python3 scripts/pexels_candidates.py --input response.json`.

For each selected candidate, open the Pexels photo page, independently verify permission, image details, depicted brands or people, and fit. Stock images must never be presented as an exact product photo. Then manually update the product image, `imageRightsBasis`, `imageCredit`, and source records in `src/data/products.ts` and this document; retain the on-site stock-image label. Check the seller page as well. Never paste credentials into code or commit candidate dumps without review. A search failure is not permission to retry around a block or limitation. Live upstream operation has not been tested from this sandbox because external access to Pexels endpoints is restricted.
