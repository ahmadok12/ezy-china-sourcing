# Ezy China Sourcing website

Static site with 57 indexable pages (8 in Arabic, in `ar/`), live at https://www.ezychinasourcing.online, served by Vercel from the root of this repository.

The `.html`, `site.css`, `site.js`, `config.js`, `img/`, `sitemap.xml`, `robots.txt` and `llms.txt` files in the root are generated. Edit the files in `source/` and rebuild.

## Rebuild
```
pip install pillow   # needs Python 3.12 or newer
python3 source/build.py
```

## Where things are
- `source/build.py`: web address (DOMAIN), brand, phone, email, offices, menu, photo labels.
- `source/src/config.js`: WhatsApp, email and the Google Apps Script link that records quote requests.
- `source/src/pages/*.html`: one file per page. The first line holds the title, description, top section, products and FAQ.
- `source/src/site.css`, `source/src/site.js`: shared styles and scripts.
- `source/markets.py`: the 10 country pages (duty, tax, documents, sailing times). Re-check the official links and change CHECKED when rates move.
- `source/arabic.py`, `source/arabic_products.py`: text of the Arabic pages. Keep its rates in step with `markets.py`.
- `source/google-apps-script/Code.gs`: Google script for the visitor log, quote requests and email alerts. Set up steps are at the top of the file.
- `source/src/track.js`: sends each visit to that script. Set `trackVisitors: false` in config.js to turn it off.
- `source/static/`: fonts, favicon and logo, copied as they are. `logo-on-dark.svg` is in the header and footer, `logo.svg` is for light backgrounds, `logo-512.png` is for Google.
- `source/photos/`: original photos. Replace a file under the same name, then rebuild. `source/photo-list.html` lists every name.

- `source/photos/menu/`: small pictures for the main menu.
- `source/src/enquiry.js`, `enquiry.css`: homepage enquiry bar and three step dialog.

## Homepage scroll journey
- `source/src/journey.js`: text, route bar and scrolling. It works at once with the still pictures in `source/static/journey/`, then loads `film.js`.
- `source/src/film.js`: the live 3D scene, drawn with three.js. Camera shots and light are lists at the top of the file. Its text is in `source/src/pages/index.html`.
- `source/static/vendor/`: three.js 0.170.0, served from this site.
- `source/static/journey.webp`, `journey-phone.webp`: the still picture shown while it loads, or when 3D cannot run. Take new ones if the first scene changes.
- `source/src/categories.js`: the homepage rows that move by themselves: "What are you importing?" (slow drift) and the two category sections with a dock (one card at a time). `DRIFT` and `REST` at the top set the speeds. Dock icons are 3D models: `source/dock3d/models.py` describes them, `spin.py` renders them with Blender, and the pictures go in `source/static/dock/`. They use PBR materials and are lit by `studio.exr`, a photographed studio from Poly Haven (CC0). Short names are `DOCKNAME` in `source/build.py`.
- The homepage cost calculator (`homecost` in `source/build.py`) uses the rates in `source/markets.py`, the same as the country pages.

## Quote forms
The forms post to the Apps Script and show "Request sent" only when it answers `{"ok":true}`. Otherwise the visitor gets WhatsApp, email and copy buttons with the request filled in.

## Web address
DOMAIN in `source/build.py` sets every canonical, sitemap and share address. If the site moves, change it, rebuild and push to `main`.
- Arabic homepage: `arhome()` in `source/build.py`, words in `source/arabic.py`. It takes styles, map and rows from the English homepage. Its hero pictures are in `source/static/journey-ar/`.
- Arabic category pages: `source/arabic_categories.py` and `source/arabic_categories2.py`. Arabic product and project pages: `source/arabic_products.py` and `source/arabic_products2.py`. Arabic overview pages, import guide, country table and privacy: `source/arabic_guides.py`; its `TABLE` copies the rates in `source/markets.py`, so change both. Ramadan dates in the seasonal page are estimates; extend `RM` after 2031. `source/photos/ar/` holds copies of top photos whose printed names still read correctly after mirroring.
