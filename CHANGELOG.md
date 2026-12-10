# Changelog

## 1.0.2 (2026-12-02)
- The "more posts" list on post pages shows every card photo (1.0.1 left one card without its photo on three posts).

## 1.0.1 (2026-11-14)
- Adds the 404 page (`src/pages/404.astro`) from the original template's own /404 page: same markup, classes and interactions, with the theme's shared navigation and footer. Unknown URLs now show it instead of the host's plain "not found" page. The original's warning icon (an Icons8 file) is replaced by our own drawing with a Lucide (ISC) warning glyph, same colours and box (`public/assets/images/error.svg`). Lighthouse on the 404: phone 100 / 96 / 100 / 100, desktop 100 / 96 / 100 / 100.

## 1.0.0 (2026-11-14)
- First release of Structa for Astro 7: 20 pages built from the original design, same layout, animations and timing.
- The Webflow Ecommerce checkout is not included (static site): "Add to Cart" / "Buy Now" lead to the Contact page.
- "Webflow" wording in the sample posts replaced by a neutral product name; credit links point to example.com; the video button points to "#" (add your own video link).
- Icons8 slider arrows replaced by our own drawings, same size, colour and box.
- Invisible layout-shift fixes: the menu icon's box and image boxes are reserved before the files arrive.
- Images get measured sizes, lighter copies for phones and lazy loading, videos are re-encoded with posters, the stylesheet is inlined.
