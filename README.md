# Lord Real Estate website

A complete, static corporate real estate website (HTML, CSS and JavaScript, no build tools needed to host it).

## Broker portal

Agents register, upload their photo and MahaRERA proof, and add listings with photos. Nothing goes live until an admin approves it. It runs in demo mode (browser only) until you connect Supabase: follow `BROKER-PORTAL-SETUP.md` and run `supabase/schema.sql`.

## What's in this folder

- `site/` — the website. Upload the contents of this folder to GitHub Pages or any web host. `index.html` is the home page.
- `site/assets/brand/` — the logo set: stacked and horizontal logos (navy for light backgrounds, white for dark), the mark on its own, and favicons, as SVG and PNG. `original/` holds the first logo that was supplied.
- `src/build.py` — regenerates every HTML page from one shared header, footer and brand settings.
- `src/logo.py` — regenerates the logo files (needs `pip install fonttools cairosvg`).

## Pages (21)

Home, Properties (search), Property detail, Compare, Saved, Projects, Commercial and investors, Agricultural land (listings, area converter and buying guide), Services (with valuation), Calculators, Insights, Article, About, Careers, Contact, List your property, Broker login and Agent / Broker registration, Admin approvals, Privacy policy, Terms of use, 404.

## Before going live

1. **Replace sample content.** Listings, projects, prices, figures, reviews, office addresses, phone and email are placeholders. Edit them in `site/assets/js/data.js` (listings, projects, jobs, articles, offices) and `src/build.py` (`BRAND` phone and email, page text), then run `python3 src/build.py`.
2. **Add your registration numbers.** The footer says "MahaRERA agent registration number: to be added". Add yours in `src/build.py`.
3. **Connect the forms.** Forms validate and show a confirmation, but send nothing. Connect them to a form service (for example Formspree, Getform or Google Apps Script) or your CRM by replacing the submit handler in `KE.form` in `site/assets/js/core.js`.
4. **Add real photos.** The big landscape on the Agricultural land page and the home page band is a drawing too (`data-art="landscape:7"` in `src/build.py`). To use your own photo, save it as `site/assets/img/farmland.jpg` and replace that `<div class="art" ...></div>` with `<div class="art"><img src="assets/img/farmland.jpg" alt="" style="width:100%;height:100%;object-fit:cover"></div>`. For listings: Property pictures are drawn illustrations from `site/assets/js/art.js`. To use photos, put image paths in each listing and change `KE.card` and the gallery in `pages.js` to use `<img>` tags.
5. **Add a real map.** Replace the illustrative maps with a Google Maps embed or Leaflet with OpenStreetMap.
6. **Check stamp duty defaults** in the calculators against the current IGR Maharashtra rates for your area.
7. **Have a lawyer review** the privacy policy and terms.
8. **Confirm the business name.** Check company-name and trademark availability before you register or print anything.

## Renaming the business

Change `BRAND` in `src/build.py` and `KE.brand` in `site/assets/js/data.js`, regenerate the logo with `src/logo.py` (edit the wordmark text there), then run `python3 src/build.py`.

## Home page hero image

The home page hero shows a modern villa at dusk with a lit pool (`site/assets/img/hero-villa.jpg` and `hero-villa-1400.jpg`). It is a computer-made image drawn by `src/villa.py` (Python with numpy and Pillow), not a photograph. It follows the style of a villa reference photo, which is not used anywhere on the site.

A second made image, a night skyline over water, is also included (`hero-skyline.jpg` and `hero-skyline-1400.jpg`, drawn by `src/hero.py`). To use it instead, change `hero-villa` to `hero-skyline` in the home page hero in `src/build.py` (or in `site/index.html`).

To use your own photo, save it over the two hero-villa files (about 2400 px and 1400 px wide, JPG). Use only a photo you own or one with a licence that allows commercial use. Run `python3 src/villa.py` or `python3 src/hero.py` to redraw the made images.

## Ideas taken from property portals

Following 99acres and NoBroker as references (their layout ideas only, none of their names, text, images or designs):
- Home page search tabs for Buy, Rent, Plots, Agricultural land, Commercial and New projects, with popular-search links.
- A row of quick services under the hero (post a property free, EMI, title check, valuation, area converter, price trends).
- Explore by property type tiles with live counts, and trust figures worked out from the listings.
- "Post your property free" for owners and "Join as a partner" for brokers.
- Every listing card shows Verified, who posted it (Lord advisor, owner or partner broker) and when. The search page has a Posted by filter.
- A Price trends page (trends.html) with city rates, five-year charts and a locality price table. The yearly figures in KE.trends (data.js) are samples.
- A Popular searches block in the footer. Search links can combine words in the address, for example properties.html#buy-akot-2bhk or #plot-akola.
