import { QUOTE_ENDPOINT, arrow } from './lib.mjs';
const x = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M1.5 1.5l9 9M10.5 1.5l-9 9" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
const diag = '<svg class="ar" viewBox="0 0 20 20" aria-hidden="true"><path d="M4.5 15.5 15.5 4.5M6.5 4.5h9v9" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>';
const icon = (d) => `<svg class="ic" viewBox="0 0 34 34" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${d}</svg>`;
// [heading, description, link, icon]
const customers = [
  ['Wholesalers', 'Bulk orders and mixed containers', '#g-wholesale', icon('<path d="M17 3 30 9.5v15L17 31 4 24.5v-15Z"/><path d="M4 9.5 17 16l13-6.5M17 16v15M10.5 6.3l13 6.5v5.4"/>')],
  ['Online sellers', 'Private label and FBA prep', '#g-ecom', icon('<path d="M6 11h22l1.6 19H4.4Z"/><path d="M11.5 15V9a5.5 5.5 0 0 1 11 0v6"/>')],
  ['Equipment projects', 'Complete fit-outs from multiple factories', '#g-equip', icon('<path d="M3 30V15l8.5 5v-5l8.5 5v-5l4 2.4V5h5l2 25Z"/><path d="M9 25h2M16 25h2M23 25h2"/>')],
];
const src = (ext) => `assets/img/hero-campus-800.${ext} 800w, assets/img/hero-campus-1254.${ext} 1254w`;
const sizes = '(max-width:640px) 100vw, (max-width:900px) 560px, min(53vw, 80vh, 820px)';
export const heroHead = `
<link rel="preload" as="image" type="image/avif" imagesrcset="${src('avif')}" imagesizes="${sizes}" fetchpriority="high">`;

const field = (id, label, control, cls = '') => `<div${cls ? ` class="${cls}"` : ''}><label for="${id}">${label}</label>${control}<p class="er" id="${id}-e" aria-live="polite"></p></div>`;
const opt = '<small>(optional)</small>';

const dialog = `
<dialog class="qd-x" id="qd" aria-labelledby="qd-t">
  <div class="qd-h"><h2 id="qd-t" tabindex="-1">Your sourcing request</h2>${QUOTE_ENDPOINT ? '' : '<span class="qd-pv">Preview mode</span>'}<button class="qd-c" id="qd-c" type="button" aria-label="Close">${x}</button></div>
  <form class="qd-f" id="qd-f" novalidate data-endpoint="${QUOTE_ENDPOINT}">
    <ol class="qd-s"><li class="on" aria-current="step">Product</li><li>Delivery</li><li>Contact</li></ol>
    <div class="qd-b">
      <fieldset class="qs"><legend class="vh">Product requirements</legend>
        ${field('qd-p', 'What do you need?', '<textarea id="qd-p" name="product" rows="3" placeholder="Material, size, colour, anything that matters"></textarea>', 'fu')}
        ${field('qd-u', `Product link ${opt}`, '<input id="qd-u" name="product_url" type="text" inputmode="url" autocomplete="off" placeholder="Alibaba, 1688, Amazon or any page">', 'fu')}
        <div class="fu"><span class="lb" id="qd-il">Product images ${opt}</span><div class="dz" id="qd-dz" role="group" aria-labelledby="qd-il"><button type="button" id="qd-add" aria-describedby="qd-l">Add images</button><small id="qd-l">Or drop them here. Up to 8 images, 10&nbsp;MB each. JPG, PNG or WebP.</small><ul class="th" id="qd-th"></ul></div><p class="er" id="qd-m" aria-live="polite"></p></div>
        ${field('qd-q', 'Quantity', '<input id="qd-q" name="quantity" autocomplete="off" placeholder="500 units, or one 40ft container" required>')}
        ${field('qd-tp', `Target price ${opt}`, '<input id="qd-tp" name="target_price" autocomplete="off" placeholder="US$4 per unit">')}
        ${field('qd-br', 'Custom branding', '<select id="qd-br" name="branding"><option>No branding needed</option><option>My logo on the product</option><option>Custom packaging</option><option>Logo and custom packaging</option><option>My own design or mould</option><option>Not sure yet</option></select>', 'fu')}
      </fieldset>
      <fieldset class="qs" hidden><legend class="vh">Delivery requirements</legend>
        <div><label for="qd-co">Destination country</label><div class="cb"><input id="qd-co" name="destination_country" role="combobox" aria-expanded="false" aria-controls="qd-cl" aria-autocomplete="list" autocomplete="off" placeholder="Search countries" required><ul id="qd-cl" role="listbox" aria-label="Countries" hidden></ul></div><p class="er" id="qd-co-e" aria-live="polite"></p></div>
        ${field('qd-ci', 'Destination city', '<input id="qd-ci" name="destination_city" autocomplete="address-level2" required>')}
        ${field('qd-sm', 'Preferred shipping method', '<select id="qd-sm" name="shipping_method"><option>Recommend the best option</option><option>Sea freight</option><option>Air freight</option><option>Rail freight</option><option>Express courier</option></select>')}
        ${field('qd-da', `Needed by ${opt}`, '<input id="qd-da" name="needed_by" type="date">')}
      </fieldset>
      <fieldset class="qs" hidden><legend class="vh">Contact information</legend>
        ${field('qd-n', 'Full name', '<input id="qd-n" name="name" autocomplete="name" required>')}
        ${field('qd-cn', `Company ${opt}`, '<input id="qd-cn" name="company" autocomplete="organization">')}
        ${field('qd-e', 'Email', '<input id="qd-e" name="email" type="email" autocomplete="email" required>')}
        ${field('qd-w', `WhatsApp ${opt}`, '<input id="qd-w" name="phone" type="tel" autocomplete="tel" placeholder="With country code">')}
        ${field('qd-no', `Additional notes ${opt}`, '<textarea id="qd-no" name="notes" rows="3"></textarea>', 'fu')}
        <div class="vh" aria-hidden="true"><label>Leave this empty<input name="trap" tabindex="-1" autocomplete="off"></label></div>
        <p class="er fu" id="qd-err" role="alert"></p>
      </fieldset>
    </div>
    <div class="qd-n"><button class="bk" id="qd-back" type="button" hidden>Back</button><button class="ob" id="qd-next" type="submit"><span>Continue</span>${arrow}</button></div>
  </form>
  <div class="qd-done" id="qd-done" hidden><h3 id="qd-dh" tabindex="-1"></h3><p id="qd-dp"></p><dl id="qd-dl"></dl><button class="ob" id="qd-ok" type="button">Close</button> <button class="bk" id="qd-again" type="button" style="margin-left:6px">Back to the form</button></div>
</dialog>`;

const glow = (l, t, w, d) => `<i class="gl" style="left:${l}%;top:${t}%;width:${w}%;height:${w}%;--d:${d}s"></i>`;
const route = (d, delay) => [0, 1.4].map((o) => `<path class="rt" pathLength="100" d="${d}" stroke="#ff9a3c" stroke-opacity=".45" stroke-width="16" style="--d:${delay + o}s"/><path class="rt" pathLength="100" d="${d}" stroke="#fff" stroke-width="7" style="--d:${delay + o}s"/>`).join('');

export const hero = `<section class="hx" aria-labelledby="h1">
  <div class="hx-g">
    <div class="hx-t">
      <h1 id="h1"><span class="ln"><span style="--i:0">Your sourcing </span></span><span class="ln"><span style="--i:1">team in <em>China.</em></span></span></h1>
      <p class="hx-d">We find factories, negotiate prices and inspect your goods before combining them into one shipment.</p>
      <form class="eq" id="eq" action="quote.html" method="get" aria-label="Start a sourcing enquiry">
        <div class="eq-r">
          <button class="eq-a" id="eq-a" type="button" aria-label="Attach product images" aria-describedby="eq-l"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m20 11.5-8.2 8.2a5.3 5.3 0 0 1-7.5-7.5l8.6-8.6a3.5 3.5 0 0 1 5 5l-8.6 8.6a1.8 1.8 0 0 1-2.5-2.5l7.9-7.9" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
          <div class="eq-i"><label class="vh" for="eq-p">Describe a product or paste a product link</label><input id="eq-p" name="product" type="text" autocomplete="off" enterkeyhint="go" placeholder="Describe a product or paste a link"><div class="eq-ph" id="eq-ph" aria-hidden="true" hidden><span>Describe a product or paste a link</span></div></div>
          <button class="ob" type="submit">Start sourcing ${arrow}</button>
        </div>
        <input id="eq-file" type="file" accept="image/jpeg,image/png,image/webp,image/gif,image/avif,image/bmp" multiple hidden>
        <ul class="th" id="eq-th" aria-label="Attached images"></ul>
        <p class="eq-m" id="eq-m" aria-live="polite"></p>
      </form>
      <p class="eq-l" id="eq-l">Attach up to 8 images, 10&nbsp;MB each. JPG, PNG or WebP.</p>
      <p class="hx-c"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="10" r="7.6"/><path d="M10 5.8V10l2.8 1.8"/></svg>Free enquiry · Reply within one working day</p>
    </div>
    <div class="hx-v" role="img" aria-label="Chinese flag above three factories whose goods travel to one warehouse, where a forklift loads them into a single orange container"><div class="hx-p"><div class="hx-z">
      <picture><source type="image/avif" srcset="${src('avif')}" sizes="${sizes}"><img class="bs" src="assets/img/hero-campus-1254.webp" srcset="${src('webp')}" sizes="${sizes}" alt="" width="1254" height="1254" fetchpriority="high" decoding="async"></picture>
      <img class="fl" src="assets/img/hero-flag.webp" alt="" width="836" height="465" fetchpriority="high" decoding="async">
      ${glow(31, 58, 24, 0)}${glow(49, 57, 22, -3)}${glow(22, 44, 14, -2)}${glow(47, 42, 13, -4)}${glow(68, 44, 14, -1)}
      <svg viewBox="0 0 1400 1400" fill="none" aria-hidden="true">${route('M416 799C428 813 455 817 490 818.5L530 819.5C590 821 650 828 673 857', 0)}${route('M733 726C735 765 730 775 712 795C692 817 682 830 680.5 857', -.9)}${route('M1002 805C985 815 960 818 900 820.5L820 822C750 824 710 833 692 857', -1.8)}</svg>
    </div></div></div>
  </div>
  <nav class="cu" aria-label="Who are you buying for?">
    ${customers.map(([h, d, l, ic], i) => `<a href="${l}" style="--i:${i}">${ic}<span style="margin:0;color:inherit"><b>${h}</b><span>${d}</span></span>${diag}</a>`).join('\n    ')}
  </nav>
</section>${dialog}`;
