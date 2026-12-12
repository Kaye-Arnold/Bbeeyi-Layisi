#!/usr/bin/env python3
"""Generate review-only candidates from an authorised Pexels Scraper search.

This tool never changes the catalogue or publishes images. With --input it
normalizes a previously saved scraper response without network access.
"""
import argparse
import json
import os
import sys
from pathlib import Path
from urllib.parse import urlsplit


def valid_url(value, host, prefix):
    if not isinstance(value, str) or len(value) > 2048 or any(ord(c) < 32 for c in value):
        return False
    try:
        url = urlsplit(value)
        return (url.scheme == "https" and url.hostname == host and url.port in (None, 443)
                and url.username is None and url.password is None and url.path.startswith(prefix))
    except ValueError:
        return False


def candidates(payload):
    if not isinstance(payload, dict) or not isinstance(payload.get("results"), list):
        raise ValueError("Expected a scraper response containing a results array")
    found = []
    for item in payload["results"][:24]:
        if not isinstance(item, dict) or item.get("type") != "photo":
            continue
        image = item.get("image") if isinstance(item.get("image"), dict) else {}
        photographer = item.get("photographer") if isinstance(item.get("photographer"), dict) else {}
        name = photographer.get("name")
        image_url = image.get("medium")
        photo_url = item.get("link")
        if not (valid_url(image_url, "images.pexels.com", "/photos/")
                and valid_url(photo_url, "www.pexels.com", "/photo/")
                and isinstance(name, str) and name.strip() and len(name) <= 200
                and not any(ord(c) < 32 for c in name)):
            continue
        found.append({
            "reviewStatus": "unreviewed",
            "notice": "Stock photo; not the actual product. Verify image and rights before use.",
            "id": item.get("id"),
            "title": item.get("title"),
            "image": image_url,
            "imageCredit": {"photographer": name.strip(), "photoUrl": photo_url},
            "licenseReportedByScraper": item.get("license"),
        })
    return found


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    group = parser.add_mutually_exclusive_group(required=True)
    group.add_argument("--query", help="Search term; use only within your Pexels authorisation")
    group.add_argument("--input", type=Path, help="Read a saved scraper JSON response offline")
    parser.add_argument("--scraper-dir", type=Path, help="Path to the pinned scraper checkout (required with --query)")
    args = parser.parse_args()
    try:
        if args.input:
            with args.input.open(encoding="utf-8") as f:
                payload = json.load(f)
        else:
            query = args.query.strip()
            if not query or len(query) > 200:
                raise ValueError("Query must contain 1–200 characters")
            if not args.scraper_dir or not (args.scraper_dir / "pexels" / "api.py").is_file():
                raise ValueError("--query requires --scraper-dir pointing to the pinned scraper checkout")
            # The operator explicitly installs and trusts this separate checkout.
            sys.path.insert(0, str(args.scraper_dir.resolve()))
            os.environ.pop("PEXELS_PROXY", None)
            import config  # type: ignore[import-not-found]  # noqa: PLC0415
            config.MAX_RETRIES = 1  # Stop on blocks and transport failures.
            from pexels import api, schemas  # type: ignore[import-not-found]  # noqa: PLC0415
            payload = api.photos_search(**schemas.PhotosSearchSchema().load({"query": query, "page": 1}))
        print(json.dumps({"status": "review_required", "candidates": candidates(payload)}, ensure_ascii=False, indent=2))
    except (ValueError, OSError, ImportError, json.JSONDecodeError) as exc:
        print(f"Image search failed: {exc}", file=sys.stderr)
        return 1
    except Exception as exc:  # third-party upstream may raise transport or schema errors
        print(f"Image search failed ({type(exc).__name__}); check the scraper and its authorization.", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
