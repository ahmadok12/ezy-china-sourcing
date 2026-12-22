# EzyChinaSourcing website

Static, multi-page site for a China sourcing agent, organised around three buyer groups: wholesalers, Amazon and ecom sellers, and complete equipment sourcing. Each page has its own art direction.

The built site is served straight from the repository root (works with GitHub Pages, Netlify, Cloudflare Pages or any static host). No dependencies.

## Edit and rebuild

- Pages live in `src/pages/*.mjs`. Shared header, footer, JSON-LD and the quote form are in `src/build.mjs` and `src/lib.mjs`. The three buyer groups and their categories are `GROUPS` in `src/lib.mjs`.
- Run `npm run build` (Node 20+). It writes the `.html` pages, `assets/base.css`, `assets/site.js`, `sitemap.xml`, `robots.txt` and `llms.txt` to the root. Don't edit those generated files by hand.
- The home hero (enquiry bar, quote dialog, customer shortcuts) is `src/hero.mjs`, `src/hero.css` and `src/hero.js`, loaded on the home page only.
- The main menu is in `src/nav.mjs`. Its small pictures are in `assets/img/menu/`: when you replace a category photo, replace its small copy there too (WebP, 144x144, or 640x400 for the feature pictures).
- Photos go in `assets/img/`. Add the file's width and height to `src/images.json` and rebuild; until then the slot shows a drawn placeholder. Prompts for the images still to make are in `docs/image-prompts.md`.

## Before launch

- Replace the placeholder domain in `src/lib.mjs`, and add the office address.
- Wire the quote forms: set `QUOTE_ENDPOINT` in `src/lib.mjs` to the Google Apps Script web app link (it ends in `/exec`) and rebuild. The forms post JSON (`id`, `trap`, `fields`, `images` as base64, `page`) as plain text and count a request as sent only when the script answers `{"ok":true}`. Until the link is set, every form shows a preview notice and sends nothing, and visits are not recorded. With the link set, each visit also posts `kind: "visit"` with a country and city looked up at ipwho.is (GeoJS as the backup).
- Add `assets/og-<page>.jpg` share images. The logo is `assets/logo.png` (`logo-light.png` on dark pages) and the icons are `assets/icon-*.png`.
- Hero video prompts are in `docs/hero-video-prompt.md`.
