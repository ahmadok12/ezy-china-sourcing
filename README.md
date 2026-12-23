# Ezy China Sourcing website

Static site with 36 indexable pages, served by GitHub Pages from the root of this repository.

The `.html`, `site.css`, `site.js`, `config.js`, `img/`, `sitemap.xml`, `robots.txt` and `llms.txt` files in the root are generated. Edit the files in `source/` and rebuild.

## Rebuild
```
pip install pillow
python3 source/build.py
```

## Where things are
- `source/build.py`: web address (DOMAIN), brand, phone, email, offices, menu, photo labels.
- `source/src/config.js`: WhatsApp, email and the Google Apps Script link that records quote requests.
- `source/src/pages/*.html`: one file per page. The first line holds the title, description, top section, products and FAQ.
- `source/src/site.css`, `source/src/site.js`: shared styles and scripts.
- `source/photos/`: original photos. Replace a file under the same name, then rebuild. `source/photo-list.html` lists every name.

- `source/photos/menu/`: small pictures for the main menu.
- `source/photos/step-brief`, `step-shortlist`, `step-sample`, `step-production`, `step-inspection`, `step-shipping`: homepage stage photos. A stage shows its picture as soon as the file exists.
- `source/src/enquiry.js`, `enquiry.css`: homepage enquiry bar and three step dialog.

## Quote forms
The forms post to the Apps Script and show "Request sent" only when it answers `{"ok":true}`. Otherwise the visitor gets WhatsApp, email and copy buttons with the request filled in.

## Moving to your own domain
Change DOMAIN in `source/build.py`, rebuild, and set the custom domain under Settings > Pages.
