import { BRAND, GROUPS, TOP, arrow } from './lib.mjs';
// Main navigation: five menus with rich panels, FAQ and the quote button. Below 1240px the same list becomes an accordion.
// Panel pictures are small copies in assets/img/menu/ (144x144 thumbnails, 640x400 features), made from the photo of the same name in assets/img/.
const url = (h) => h.replace(/&/g, '&amp;');
const pic = (f, big) => `<img src="assets/img/menu/${f.replace(/\.\w+$/, '')}.webp" alt="" width="${big ? 640 : 144}" height="${big ? 400 : 144}" loading="lazy" decoding="async">`;
const down = '<svg class="cv" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4.5 6 8.5 10 4.5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>';
const icon = (d) => `<svg class="ti" viewBox="0 0 34 34" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${d}</svg>`;

// Menu label, feature link text, and the two shortcuts under each buyer group
const BUYERS = {
  wholesale: ['Wholesalers', 'How we work with wholesalers', [['See how much fits in one container', 'wholesalers.html#load'], ['Send your buying list', 'wholesalers.html#rfq']]],
  ecom: ['Online sellers', 'How we work with online sellers', [['Work out your landed cost per unit', 'ecommerce-sellers.html#calc'], ['Send a product link', 'ecommerce-sellers.html#rfq']]],
  equip: ['Equipment projects', 'How complete fit-outs work', [['See what ships in one project', 'complete-equipment.html#list'], ['Send your floor plan', 'complete-equipment.html#rfq']]],
};
const STEPS = [
  ['Find', 'home-market.jpg', 'Send your brief and target price. We search factories, markets and trade fairs, then send comparable quotes side by side.'],
  ['Check', 'home-inspection.jpg', 'You approve a sample first. We follow production and inspect the finished goods before you pay the balance.'],
  ['Ship', 'home-loading.jpg', 'Goods from several factories are loaded into one container, with export documents and freight to your door.'],
];
const TOOLS = [
  ['Order timeline', 'See when an order could land', 'index.html#planner', '<path d="M5 8h24v21H5ZM5 14h24M11 4v6M23 4v6M11 20h5M11 24.500h11"/>'],
  ['Container load', 'Check what fits in 20 or 40 ft', 'wholesalers.html#load', '<path d="M3 9h28v17H3ZM9 9v17M15 9v17M21 9v17M27 9v17"/>'],
  ['Landed cost', 'Unit cost with freight and duty', 'ecommerce-sellers.html#calc', '<path d="M7 3h20v28H7ZM12 8h10v5H12ZM12 18.500h.1M17 18.500h.1M22 18.500h.1M12 24.500h.1M17 24.500h.1M22 24.500h.1"/>'],
  ['Trial order', 'Mix homeware for a first run', 'kitchen-home.html#mx', '<path d="M4 12h26l-2.500 18h-21ZM11 12l4-8M23 12l-4-8M13 18v6M21 18v6"/>'],
  ['Product marks', 'Which certificates electronics need', 'electronics.html#certs', '<path d="M17 3 29 7.500V17c0 7-5 11.500-12 14C10 28.500 5 24 5 17V7.500ZM11.500 17l4 4 7.500-8"/>'],
  ['Medical documents', 'Paperwork by product and market', 'medical-supplies.html#docs', '<path d="M8 3h13l6 6v22H8ZM21 3v6h6M17.500 14v10M12.500 19h10"/>'],
  ['Gym planner', 'Equipment list for your floor area', 'gym-equipment.html#builder', '<path d="M3 13v8M8 9v16M26 9v16M31 13v8M8 17h18"/>'],
  ['Container home planner', 'Combine modules into a layout', 'container-homes.html#planner', '<path d="M3 17 17 5l14 12M7 14v15h20V14M14 29v-9h6v9"/>'],
];

const foot = (links) => `<div class="mp-f">${links.map(([t, h]) => `<a href="${h}">${t} ${arrow}</a>`).join('')}</div>`;
const buyers = (g) => {
  const [, cta, links] = BUYERS[g.id], rest = g.cats.slice(TOP);
  return `<div class="mp-g">
        <a class="mp-a" href="${g.hub}">${pic(g.img, true)}<b>${cta} ${arrow}</b><span>${g.sub}</span></a>
        <ul class="mp-c">${g.cats.slice(0, TOP).map(([n, h, f]) => `<li><a href="${url(h)}">${pic(f)}<span>${n.replace(/fit-outs/, "fit-&#8288;outs")}</span></a></li>`).join('')}</ul>
        <div class="mp-r"><p>More categories</p><ul>${rest.map(([n, h]) => `<li><a href="${url(h)}">${n}</a></li>`).join('')}</ul></div>
      </div>${foot([[`All ${g.cats.length} categories`, `index.html#g-${g.id}`], ...links])}`;
};
const how = `<ul class="mp-s">${STEPS.map(([n, f, d]) => `<li><a href="index.html#process">${pic(f, true)}<b>${n}</b><span>${d}</span></a></li>`).join('')}</ul>${foot([['See every step', 'index.html#process'], ['Shipping options', 'index.html#shipping'], ['Fees, minimums and payment', 'index.html#faq']])}`;
const tools = `<ul class="mp-t">${TOOLS.map(([n, d, h, i]) => `<li><a href="${h}">${icon(i)}<span><b>${n}</b>${d}</span></a></li>`).join('')}</ul>${foot([['Prefer to ask a person? Request a quote', 'quote.html']])}`;

export const header = (p) => {
  const file = p.slug + '.html', home = p.slug === 'index';
  const mine = GROUPS.find((g) => g.hub === file) || GROUPS.find((g) => g.cats.some(([, h]) => h.split('#')[0] === file));
  const item = (id, label, body, on) => `<li class="ni"><button class="nb${on ? ' cur' : ''}" type="button" aria-expanded="false" aria-controls="mp-${id}">${label}${down}</button>
      <div class="mp" id="mp-${id}" hidden><div class="mp-in">${body}</div></div></li>`;
  const html = `<a class="skip" href="#main">Skip to content</a>
<header class="hd"><div class="hd-in">
  <a class="brand" href="index.html"><img class="logo" src="assets/logo-light.png" alt="${BRAND} home" width="900" height="207"></a>
  <nav aria-label="Main">
    <ul class="nav-l" id="nav-list">
    ${GROUPS.map((g) => item(g.id, BUYERS[g.id][0], buyers(g), g === mine)).join('\n    ')}
    ${item('how', 'How it works', how)}
    ${item('tools', 'Planning tools', tools)}
    <li class="ni"><a class="nb" href="index.html#faq">FAQ</a></li>
    </ul>
    <a class="nq" href="quote.html">Get a quote <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5.5 14.5 14.5 5.5M7 5.5h7.5V13" fill="none" stroke="currentColor" stroke-width="2"/></svg></a>
    <button class="nm" type="button" aria-expanded="false" aria-controls="nav-list" aria-label="Menu"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="a" d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" stroke-width="2.2"/><path class="b" d="M5 5l14 14M19 5 5 19" stroke="currentColor" stroke-width="2.2"/></svg></button>
  </nav>
</div></header>`;
  return home ? html : html.replaceAll(`href="${file}"`, `href="${file}" aria-current="page"`);
};
