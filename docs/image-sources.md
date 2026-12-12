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
