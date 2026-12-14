import { rfq, arrow, faqHTML, GROUPS, TOP } from '../lib.mjs';
const C = { bg: '#e2dccf', sf: '#d7d0c1', ink: '#2a1110', soft: '#5e4640', red: '#dc1928', mar: '#952625', mus: '#e0a912', sl: '#4a6f84' };

// Drawn tiles for the masthead: one object per category, cropped large
const T = {
  container: `<svg viewBox="0 0 200 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="200" height="240" fill="${C.red}"/><rect x="18" y="34" width="190" height="230" fill="${C.mar}"/>${Array.from({length:9},(_,i)=>`<rect x="${30+i*20}" y="44" width="9" height="210" fill="${C.red}"/>`).join('')}<rect x="104" y="34" width="6" height="230" fill="${C.ink}"/><rect x="62" y="40" width="6" height="220" fill="${C.bg}"/><rect x="150" y="40" width="6" height="220" fill="${C.bg}"/><rect x="54" y="140" width="22" height="10" fill="${C.bg}"/><rect x="142" y="140" width="22" height="10" fill="${C.bg}"/></svg>`,
  carton: `<svg viewBox="0 0 200 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="200" height="240" fill="${C.sf}"/><path d="M28 92 100 62 186 92 186 220 28 220Z" fill="#b98a55"/><path d="M28 92 100 62 186 92 114 122Z" fill="#cfa06a"/><path d="M114 122 186 92 186 220 114 240Z" fill="#9c7243"/><path d="M28 92 114 122 114 240 28 220Z" fill="#b98a55"/><path d="M64 77 150 107 150 132 64 102Z" fill="#e9dcc6"/><rect x="48" y="150" width="46" height="30" fill="${C.bg}"/><path d="M56 172h8M68 172h4M76 172h10M56 162h30" stroke="${C.ink}" stroke-width="3"/></svg>`,
  phone: `<svg viewBox="0 0 200 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="200" height="240" fill="${C.sl}"/><rect x="56" y="30" width="96" height="190" rx="16" fill="${C.ink}"/><rect x="64" y="42" width="80" height="166" rx="8" fill="${C.bg}"/><rect x="64" y="42" width="80" height="60" fill="${C.mus}"/><path d="M104 220v10c0 14-60 4-60 24" fill="none" stroke="${C.bg}" stroke-width="7"/><rect x="96" y="214" width="16" height="12" fill="${C.bg}"/></svg>`,
  kettle: `<svg viewBox="0 0 200 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="200" height="240" fill="${C.mus}"/><path d="M40 210 54 92h92l14 118Z" fill="${C.bg}"/><path d="M54 92 24 74 30 66 64 86Z" fill="${C.bg}"/><path d="M146 104c40 0 44 70 6 82" fill="none" stroke="${C.ink}" stroke-width="12"/><rect x="74" y="74" width="52" height="18" fill="${C.ink}"/><rect x="40" y="200" width="120" height="14" fill="${C.ink}"/><rect x="62" y="130" width="14" height="50" fill="${C.red}"/></svg>`,
  dumbbell: `<svg viewBox="0 0 200 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="200" height="240" fill="${C.mar}"/><g transform="rotate(-24 100 120)"><rect x="-10" y="112" width="220" height="16" fill="${C.bg}"/><rect x="18" y="60" width="30" height="120" fill="${C.ink}"/><rect x="50" y="76" width="18" height="88" fill="${C.ink}"/><rect x="152" y="60" width="30" height="120" fill="${C.ink}"/><rect x="132" y="76" width="18" height="88" fill="${C.ink}"/><rect x="26" y="68" width="6" height="104" fill="${C.mus}"/></g></svg>`,
  house: `<svg viewBox="0 0 200 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="200" height="240" fill="${C.sf}"/><rect x="0" y="200" width="200" height="40" fill="${C.ink}" opacity=".12"/><rect x="10" y="150" width="200" height="54" fill="${C.sl}"/><rect x="-30" y="96" width="180" height="54" fill="${C.red}"/>${Array.from({length:10},(_,i)=>`<rect x="${-24+i*18}" y="100" width="5" height="46" fill="${C.mar}"/>`).join('')}<rect x="60" y="106" width="64" height="34" fill="${C.bg}"/><rect x="30" y="160" width="40" height="44" fill="${C.ink}"/><rect x="98" y="160" width="80" height="30" fill="${C.bg}"/><rect x="4" y="148" width="200" height="4" fill="${C.ink}"/></svg>`,
};
const tiles = [
  ['wholesalers', 'Wholesale containers', T.container], ['ecommerce-sellers', 'Amazon and online sellers', T.carton], ['electronics', 'Electronics and components', T.phone],
  ['kitchen-home', 'Kitchen and home', T.kettle], ['gym-equipment', 'Complete gym fit-outs', T.dumbbell], ['container-homes', 'Container homes', T.house],
];
// Inline picture-word slots
const S = {
  factory: `<svg viewBox="0 0 76 40" aria-hidden="true"><rect width="76" height="40" fill="${C.mus}"/><path d="M6 40V20l14-8v8l14-8v8l14-8v28Z" fill="${C.ink}"/><rect x="54" y="4" width="8" height="36" fill="${C.ink}"/><rect x="12" y="28" width="6" height="6" fill="${C.mus}"/><rect x="26" y="28" width="6" height="6" fill="${C.mus}"/><rect x="40" y="28" width="6" height="6" fill="${C.mus}"/></svg>`,
  batch: `<svg viewBox="0 0 76 40" aria-hidden="true"><rect width="76" height="40" fill="${C.red}"/><rect x="10" y="12" width="20" height="18" fill="#cfa06a"/><rect x="32" y="12" width="20" height="18" fill="#cfa06a"/><path d="M56 22l5 5 10-12" fill="none" stroke="#fff" stroke-width="4"/></svg>`,
  ship: `<svg viewBox="0 0 76 40" aria-hidden="true"><rect width="76" height="40" fill="${C.sl}"/><path d="M4 26h66l-8 10H12Z" fill="${C.ink}"/><rect x="14" y="16" width="12" height="10" fill="${C.red}"/><rect x="27" y="16" width="12" height="10" fill="${C.mus}"/><rect x="40" y="16" width="12" height="10" fill="${C.bg}"/><rect x="27" y="6" width="12" height="10" fill="${C.mar}"/><rect x="56" y="8" width="6" height="18" fill="${C.bg}"/></svg>`,
};
// Many into one: scattered suppliers, compressed shortlist, ordered container rows
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const sq = [];
for (let i = 0; i < 64; i++) sq.push(`<rect x="${(rnd() * 380).toFixed(1)}" y="${(10 + rnd() * 240).toFixed(1)}" width="12" height="12" fill="${rnd() > .5 ? '#c9bfac' : '#b5a993'}"/>`);
for (let i = 0; i < 39; i++) sq.push(`<rect x="${440 + (i % 13) * 22}" y="${104 + Math.floor(i / 13) * 18}" width="12" height="12" fill="${C.mus}"/>`);
const cols = [C.red, C.sl, C.mar];
for (let i = 0; i < 48; i++) sq.push(`<rect x="${800 + (i % 12) * 28}" y="${38 + Math.floor(i / 12) * 50}" width="22" height="12" fill="${cols[Math.floor(i / 12) % 3]}"/>`);
const flow = `<svg class="flow" viewBox="0 0 1140 270" role="img" aria-label="Diagram: many scattered suppliers are narrowed to a tight shortlist, then leave as neat container rows">${sq.join('')}</svg>`;
// Port yard used across the mosaic board
const yard = (() => { const r = []; const pal = [C.red, C.mar, C.mus, C.sl, '#c9bfac', C.red, C.sl]; let s2 = 3; const R = () => (s2 = (s2 * 16807) % 2147483647) / 2147483647;
  r.push(`<rect width="600" height="400" fill="#8d8579"/>`);
  for (let y = 0; y < 400; y += 34) { if (y % 136 === 102) { r.push(`<rect x="0" y="${y}" width="600" height="34" fill="#6f685e"/>`); continue; }
    for (let x = -10; x < 610; x += 62) if (R() > .12) r.push(`<rect x="${x + 2}" y="${y + 3}" width="58" height="28" fill="${pal[Math.floor(R() * pal.length)]}"/>`); }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice">${r.join('')}</svg>`; })();
const yardURI = `url("data:image/svg+xml,${encodeURIComponent(yard)}")`;
const board = (() => { const facts = { 0: ['h', 'Shipped your way'], 7: ['f', 'Full containers (FCL) or shared space (LCL), booked from the port closest to your factories'], 15: ['f', 'Air, express and rail when an order is urgent or light'], 20: ['f', 'Cartons, labels and barcodes checked against your spec before the doors close'], 10: ['a', 'Get a shipping quote'] };
  return Array.from({ length: 24 }, (_, i) => { const c = i % 6, r = Math.floor(i / 6); const f = facts[i];
    if (!f) return `<div class="tl" style="--c:${c};--r:${r};--pc:${i % 3};--pr:${(i / 3 | 0) % 8}"></div>`;
    if (f[0] === 'h') return `<div class="tl cf red"><h2>${f[1]}</h2></div>`;
    if (f[0] === 'a') return `<a class="tl cf mus" href="quote.html"><span>${f[1]}</span>${arrow}</a>`;
    return `<div class="tl cf ${i === 15 ? 'sl' : 'bone'}"><p>${f[1]}</p></div>`; }).join(''); })();

const ports = [['Los Angeles, USA', 16, 22], ['New York, USA', 30, 38], ['Vancouver, Canada', 14, 20], ['Manzanillo, Mexico', 18, 25], ['Santos, Brazil', 35, 42], ['Felixstowe, UK', 30, 38], ['Rotterdam, Netherlands', 30, 36], ['Hamburg, Germany', 32, 38], ['Jebel Ali, UAE', 16, 22], ['Jeddah, Saudi Arabia', 20, 26], ['Karachi, Pakistan', 16, 22], ['Nhava Sheva, India', 14, 20], ['Lagos, Nigeria', 35, 45], ['Mombasa, Kenya', 22, 30], ['Durban, South Africa', 24, 30], ['Sydney, Australia', 14, 20], ['Auckland, New Zealand', 18, 24]];

// Drawn stand-in for a category thumbnail until its photo exists
const thumb = (g, i) => { const pal = [[C.red, C.mar, C.mus], [C.sl, C.ink, C.mus], [C.mar, C.red, C.bg]][g]; const k = (i * 7) % 3;
  return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="400" height="300" fill="${C.sf}"/><rect x="0" y="230" width="400" height="70" fill="${pal[k]}"/><rect x="${70 + (i * 37) % 80}" y="${120 - (i * 13) % 40}" width="${110 + (i * 17) % 60}" height="${110 + (i * 13) % 40}" fill="${pal[(k + 1) % 3]}"/><circle cx="${270 - (i * 23) % 60}" cy="${170}" r="${40 + (i * 11) % 25}" fill="${pal[(k + 2) % 3]}"/></svg>`; };
const card = (gi, n, h, img, i) => `<li class="rv" style="--i:${i % 5}"><a href="${h}"><span class="ct slot" data-img="assets/img/${img}" data-alt="">${thumb(gi, i + 1)}</span><h3>${n}</h3>${arrow}</a></li>`;
const faq = [
  ['How do you charge for sourcing?', 'You get our fee in writing before you commit to anything. It is usually a percentage of the order value, and inspections or factory visits are priced per visit. Telling us what you need and getting a first plan costs nothing.'],
  ['Is there a minimum order?', 'Minimums are set by each factory, not by us. We often negotiate a smaller first run for a trial, and we can combine goods from several factories into one shipment so each supplier’s minimum stays low.'],
  ['Do I pay the factory or you?', 'We recommend paying the factory’s company bank account directly, after we have checked that its business licence and bank details match. Product money never needs to pass through a personal account.'],
  ['What if the goods fail inspection?', 'They do not ship. You get the inspection report with photos and measurements the same day, the factory reworks or replaces the faulty units, and we inspect again before the balance is paid.'],
  ['Can you deliver to my door, in my country?', 'Yes. We ship by sea, air, rail or express to most countries, either to your own freight forwarder or door to door with duties paid (DDP) where that is available.'],
  ['Can you make my own design or brand?', 'Yes. We handle custom products (OEM and ODM), your logo, retail packaging and barcodes, and arrange lab tests for the marks your market requires, such as CE, FCC or UKCA.'],
];

export default {
  slug: 'index', crumb: 'Home', h1: 'Your buying office in China', theme: C.red, chopFill: C.red, chopInk: '#fff',
  title: 'China Sourcing Agent for Importers Worldwide | EzyChinaSourcing',
  desc: 'China sourcing agent for wholesalers, Amazon sellers and turnkey projects. We find verified factories, inspect every order and ship door to door worldwide.',
  search: 'Landing page for EzyChinaSourcing, a China sourcing agent for business buyers. Visitors see how the service works, plan an order timeline to their port, browse product categories and send a quote request. Editorial print look in red, mustard and slate on bone.',
  fonts: 'family=Inter+Tight:wght@400;500;600;700',
  service: { name: 'China sourcing agent', type: 'Product sourcing, supplier verification, quality inspection and shipping from China', offers: ['Supplier search and verification', 'Price negotiation', 'Samples and product development', 'Production follow-up', 'Quality inspection', 'Shipping and logistics'] },
  faq,
  css: `
body{--bg:${C.bg};--sf:${C.sf};--ink:${C.ink};--soft:${C.soft};--accent:${C.sl};--accent-ink:#fff;--f-display:'Inter Tight',system-ui,sans-serif;--f-text:'Inter Tight',system-ui,sans-serif;--track-display:-.04em;--w-display:600;--radius:0;--ax:42%;--ft-bg:${C.red};--ft-ink:#fff;--sel-bg:${C.mus};--sel-ink:${C.ink}}
.hero{position:relative;padding:0;min-height:min(calc(100svh - 250px),700px);display:flex;align-items:center;background:#e3ddd1;overflow:hidden}
.h3d{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:70% 50%}
.hvid{display:none}
@media (prefers-reduced-motion:no-preference){.hvid{display:block}.hstill{display:none}}
@media (min-width:901px){.hero{background:#0d1b26;color:#f4f1ea}.hero::before{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;background:linear-gradient(90deg,rgba(8,16,24,.82) 0%,rgba(8,16,24,.6) 32%,rgba(8,16,24,.18) 62%,rgba(8,16,24,0) 80%)}.hero .h-in{z-index:2}.hero .stand{color:#e9e4da}.hero .tlink{color:#f4f1ea}.hero{--btn-hover:#f4f1ea;--btn-hover-ink:#2a1110}}
.h-in{position:relative;width:100%;padding-block:clamp(48px,7vh,96px)}
.hero h1{font-size:clamp(3rem,6.4vw,7rem);line-height:.92;letter-spacing:-.05em}
.stand{font-size:var(--step-lead,1.375rem);line-height:1.38;max-width:34ch;margin-top:24px;letter-spacing:-.01em}
.acts{display:flex;flex-wrap:wrap;align-items:center;gap:14px 28px;margin-top:30px}
section{padding-block:clamp(72px,8.5vw,120px)}
.gsw{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;padding-block:20px 0}
.gs{display:grid;grid-template-columns:96px 1fr 22px;gap:16px;align-items:center;background:${C.sf};padding:12px 18px 12px 12px;text-decoration:none;transition:background-color 200ms ease,transform 160ms var(--ease-out)}
.gs-i{display:block;aspect-ratio:4/3;overflow:hidden}
.gs-t b{display:block;font-size:clamp(1.0625rem,1.4vw,1.3125rem);line-height:1.15;letter-spacing:-.02em}
.gs-t span{display:block;margin-top:4px;font-size:.9375rem;color:var(--soft)}
.gs>svg{width:22px;height:22px;transition:transform 200ms var(--ease-out)}
.gs:active{transform:scale(.98)}
@media (hover:hover){.gs:hover{background:${C.mus}}.gs:hover>svg{transform:translateY(4px) rotate(90deg)}}
.grp{scroll-margin-top:40px}
.grp-h{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:clamp(24px,4vw,64px);align-items:end}
.grp-i{display:block;aspect-ratio:16/10;overflow:hidden}
.grp-i .slot-img,.ct .slot-img{transition:transform 700ms var(--ease-out)}
.grp h2{font-size:clamp(2.6rem,5.4vw,5.5rem);line-height:.92;letter-spacing:-.05em;max-width:12ch}
.grp-h p{margin-top:18px;font-size:clamp(1.125rem,1.5vw,1.375rem);max-width:34ch}
.grp-h .tlink{display:inline-block;margin-top:18px}
.cg{list-style:none;margin:clamp(40px,5vw,64px) 0 0;padding:0;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:24px 16px}
.cg a{display:block;text-decoration:none;position:relative}
.ct{display:block;aspect-ratio:4/3;overflow:hidden}
.cg h3{margin-top:12px;font-size:1.125rem;line-height:1.2;letter-spacing:-.01em;padding-right:28px}
.cg a>svg{position:absolute;right:0;bottom:2px;width:20px;height:20px;transition:transform 200ms var(--ease-out)}
@media (hover:hover){.cg a:hover .slot-img,.grp-i:hover .slot-img{transform:scale(1.05)}.cg a:hover>svg{transform:translateX(5px)}.cg a:hover h3{text-decoration:underline}}
.grp-ecom{background:${C.sl};color:#fff}
.grp-ecom h2,.grp-ecom .tlink,.grp-ecom h3{color:#fff}
.grp-ecom .grp-h{grid-template-columns:minmax(0,7fr) minmax(0,5fr)}
.grp-ecom .grp-i{order:2}
.grp-ecom .cg{grid-template-columns:repeat(2,minmax(0,1fr));gap:4px}
.grp-ecom .cg a{display:grid;grid-template-columns:120px 1fr 24px;gap:18px;align-items:center;background:#3f6075;padding:10px 16px 10px 10px;transition:background-color 200ms ease}
.grp-ecom .ct{aspect-ratio:4/3}
.grp-ecom .cg h3{margin:0;font-size:1.25rem;padding:0}
.grp-ecom .cg a>svg{position:static}
@media (hover:hover){.grp-ecom .cg a:hover{background:${C.ink}}}
.grp-equip{background:${C.mar};color:#fff}
.grp-equip h2,.grp-equip .tlink,.grp-equip h3{color:#fff}
.grp-equip .cg{grid-template-columns:repeat(4,minmax(0,1fr))}
.grp-equip .cg:not(.cg-more) li:nth-child(-n+2){grid-column:span 2}
.cg-more{margin-top:24px}
.js .cg-more:not(.open){display:none}
.more-b{display:none}
.js .more-b{display:inline-flex;align-items:center;gap:12px;margin-top:36px;min-height:52px;padding:0 22px;border:0;background:var(--ink);color:var(--bg);font:inherit;font-weight:600;cursor:pointer;transition:transform 160ms var(--ease-out),background-color 200ms ease}
.more-b svg{width:20px;height:20px;transform:rotate(90deg);transition:transform 260ms var(--ease-out)}
.more-b[aria-expanded=true] svg{transform:rotate(-90deg)}
.more-b:active{transform:scale(.97)}
.grp-ecom .more-b,.grp-equip .more-b{background:#fff;color:${C.ink}}
@media (prefers-reduced-motion:no-preference){.cg-more.open li{animation:pop 420ms var(--ease-out) both;animation-delay:calc(var(--i,0)*45ms)}@keyframes pop{from{opacity:0;transform:translateY(14px)}}}
.grp-equip .cg:not(.cg-more) li:nth-child(-n+2) .ct{aspect-ratio:16/9}
.grp-equip .cg:not(.cg-more) li:nth-child(-n+2) h3{font-size:1.5rem}
.intro{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px;row-gap:40px}
.intro>p.big{grid-column:7/13;font-size:clamp(1.375rem,2.1vw,2rem);line-height:1.25;letter-spacing:-.02em;text-indent:3em}
.intro .ph{grid-column:1/5;grid-row:2;aspect-ratio:1;margin-top:-8vw;background:${C.sf}}
.intro .note{grid-column:6/10;grid-row:2;align-self:end;font-size:1rem;color:var(--soft);max-width:34ch}
.feat{background:${C.sf}}
.pw{font-size:clamp(1.375rem,2.5vw,2.25rem);line-height:1.28;font-weight:500;letter-spacing:-.025em;max-width:30ch}
.pw .sl{display:inline-block;height:1em;width:1.9em;vertical-align:-.14em;border-radius:.12em;overflow:hidden}
.pw .sl svg{width:100%;height:100%}
.f-low{display:grid;grid-template-columns:var(--ax) 1fr;margin-top:72px}
.svc{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:36px 40px}
.svc dt{font-size:1.25rem;font-weight:600;letter-spacing:-.015em}
.svc dd{margin:6px 0 0;max-width:40ch}
.proc-top{display:grid;grid-template-columns:var(--ax) 1fr;align-items:end}
.proc h2,.sec-h{font-size:clamp(2.25rem,4.4vw,4rem);line-height:.98}
.proc-top p{max-width:44ch;font-size:1.0625rem}
.flow{width:100%;height:auto;margin-top:64px}
.phases{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:32px;margin-top:40px}
.phases h3{font-size:1.5rem;letter-spacing:-.02em}
.phases dl{margin-top:14px}
.phases dt{font-weight:600;margin-top:16px}
.phases dd{margin:4px 0 0;max-width:38ch}
/* planner */
.plan{background:${C.ink};color:${C.bg}}
.plan-g{display:grid;grid-template-columns:var(--ax) 1fr;gap:0}
.plan h2{font-size:clamp(2.25rem,4.4vw,4rem);max-width:8ch;color:${C.bg}}
.plan .lede{margin-top:24px;max-width:34ch;padding-right:24px;color:#e7cfc6}
.ctl{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px 20px}
.ctl label{display:block;font-weight:600;font-size:.9375rem;margin-bottom:6px}
.ctl select{width:100%;min-height:50px;padding:10px 12px;background:${C.bg};color:${C.ink};border:0;border-radius:0;font-size:1rem}
.res{margin-top:40px}
.res-total{font-size:clamp(2rem,4vw,3.5rem);font-weight:600;letter-spacing:-.04em;line-height:1}
.res-total+p{margin-top:10px;color:#e7cfc6}
.gantt{margin-top:32px;display:grid;gap:10px}
.gr{display:grid;grid-template-columns:minmax(0,11em) 1fr;gap:16px;align-items:center;font-size:.9375rem}
.gt{position:relative;height:26px}
.gb{position:absolute;top:0;bottom:0;transition:left 500ms var(--ease-out),width 500ms var(--ease-out)}
.gb i{position:absolute;inset:0 0 0 auto;width:var(--var);background:rgba(255,255,255,.28)}
.cny{margin-top:24px;background:${C.mus};color:${C.ink};padding:14px 16px;font-weight:500}
.cny[hidden]{display:none}
.plan small{display:block;margin-top:20px;color:#cdb3aa;font-size:.875rem;max-width:60ch}
/* board */
.wide{margin-top:56px;aspect-ratio:21/8;overflow:hidden}
.wide img{object-position:center 60%}
.pics{display:grid;grid-template-columns:3fr 4fr;gap:12px;padding-bottom:clamp(72px,8.5vw,120px)}
.pp{aspect-ratio:4/3;overflow:hidden}
.brd{padding:0 12px clamp(96px,12vw,180px)}
.board{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:8px}
.tl{aspect-ratio:1;background-image:url(assets/img/home-port.jpg),${yardURI};background-size:600% 400%;background-position:calc(var(--c) * 20%) calc(var(--r) * 33.333%);transition:transform 600ms var(--ease-out)}
.cf{background:none;padding:16px;display:flex;flex-direction:column;justify-content:space-between;text-decoration:none}
.cf h2{font-size:clamp(1.25rem,2.2vw,2.4rem);line-height:1}
.cf p{font-size:clamp(.9375rem,1.25vw,1.125rem);line-height:1.35}
.cf.red{background:${C.red};color:#fff}.cf.bone{background:${C.bg}}.cf.sl{background:${C.sl};color:#fff}.cf.mus{background:${C.mus};color:${C.ink};font-weight:600;font-size:clamp(1rem,1.5vw,1.375rem)}
.cf.mus svg{width:36px;height:36px;align-self:flex-end;transition:transform 220ms var(--ease-out)}
@media (hover:hover){a.cf.mus:hover svg{transform:translateX(6px)}}
/* faq */
.faq-t{display:grid;gap:clamp(56px,6vw,84px)}
.faq-row,.faq-head{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px}
.faq-row h3,.faq-head h2{grid-column:1/7;font-size:clamp(1.5rem,2.6vw,2.5rem);font-weight:500;line-height:1.1;letter-spacing:-.03em}
.faq-head h2{color:var(--soft)}
.faq-row p{grid-column:8/13;max-width:42ch;padding-top:.3em}
/* close */
.close{background:${C.ink};color:${C.bg};min-height:90svh;padding-bottom:64px}
.close h2{font-size:clamp(3.2rem,9.5vw,9.5rem);line-height:.9;letter-spacing:-.05em;max-width:11ch;color:${C.bg}}
.close-g{display:grid;grid-template-columns:var(--ax) 1fr;margin-top:clamp(56px,8vw,120px)}
.close-g>p{font-size:1.25rem;max-width:30ch;padding-right:32px;color:#e7cfc6}
.close .rfq{--field-bg:${C.bg};--accent:${C.mus};--accent-ink:${C.ink};--btn-hover:${C.bg};--btn-hover-ink:${C.ink};--focus:${C.mus}}
.close .rfq-done{background:${C.mus};color:${C.ink}}
.ft{--ft-accent:#fff}
@media (max-width:900px){
  .h-body,.f-low,.proc-top,.plan-g,.close-g{grid-template-columns:1fr}
  .hero{display:block;min-height:0}.h3d{position:relative;height:62vw;object-position:70% 50%}.h-in{padding-block:36px 56px}
  .pics{grid-template-columns:1fr}
  .intro>p.big{grid-column:1/-1;text-indent:0}
  .intro .ph{grid-column:5/13;grid-row:2;margin-top:0;aspect-ratio:4/5}
  .intro .ph{grid-column:3/13}
  .intro .note{grid-column:1/-1;grid-row:3}
  .svc,.phases{grid-template-columns:1fr}
  .pw{max-width:none}
  .f-low>div:first-child{display:none}
  .proc-top p{margin-top:20px}
  .plan .lede{margin-bottom:36px}
  .grp-h,.grp-ecom .grp-h{grid-template-columns:1fr}.grp-ecom .grp-i{order:0}
  .gsw{gap:8px}.gs{grid-template-columns:1fr;padding:8px 8px 14px}.gs-i{aspect-ratio:16/9}.gs>svg{display:none}
  .cg{grid-template-columns:repeat(3,minmax(0,1fr))}.grp-equip .cg{grid-template-columns:repeat(2,minmax(0,1fr))}.grp-ecom .cg{grid-template-columns:1fr}
  .faq-row,.faq-head{grid-template-columns:1fr}
  .faq-row h3,.faq-head h2,.faq-row p{grid-column:1}.faq-row p{margin-top:12px}
  .close-g>p{margin-bottom:32px}
}
@media (max-width:640px){
  .hero h1{font-size:15vw}
  .ctl{grid-template-columns:1fr}
  .gr{grid-template-columns:1fr;gap:4px}
  .board{grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
  .tl{background-size:300% 800%;background-position:calc(var(--pc) * 50%) calc(var(--pr) * 14.28%)}
  .cf p{font-size:.9375rem}
  .cg{grid-template-columns:repeat(2,minmax(0,1fr));gap:20px 12px}.cg h3{font-size:1rem}
  .grp-equip .cg:not(.cg-more) li:nth-child(-n+2){grid-column:span 2}
.cg-more{margin-top:24px}
.js .cg-more:not(.open){display:none}
.more-b{display:none}
.js .more-b{display:inline-flex;align-items:center;gap:12px;margin-top:36px;min-height:52px;padding:0 22px;border:0;background:var(--ink);color:var(--bg);font:inherit;font-weight:600;cursor:pointer;transition:transform 160ms var(--ease-out),background-color 200ms ease}
.more-b svg{width:20px;height:20px;transform:rotate(90deg);transition:transform 260ms var(--ease-out)}
.more-b[aria-expanded=true] svg{transform:rotate(-90deg)}
.more-b:active{transform:scale(.97)}
.grp-ecom .more-b,.grp-equip .more-b{background:#fff;color:${C.ink}}
@media (prefers-reduced-motion:no-preference){.cg-more.open li{animation:pop 420ms var(--ease-out) both;animation-delay:calc(var(--i,0)*45ms)}@keyframes pop{from{opacity:0;transform:translateY(14px)}}}
  .grp-ecom .cg a{grid-template-columns:96px 1fr 20px;gap:14px}.grp-ecom .cg h3{font-size:1.0625rem}
  .gsw{grid-template-columns:1fr}.gs{grid-template-columns:80px 1fr 20px;padding:10px 16px 10px 10px}.gs-i{aspect-ratio:4/3}.gs>svg{display:block}
}`,
  body: `
<section class="hero" aria-labelledby="h1">
  <video class="h3d hvid" autoplay muted loop playsinline preload="metadata" poster="assets/img/home-hero-poster.jpg" aria-hidden="true"><source src="assets/video/home-hero.mp4" type="video/mp4"></video>
  <img class="h3d hstill" src="assets/img/home-hero-poster.jpg" alt="" width="1920" height="1080" fetchpriority="high">
  <div class="wrap h-in">
    <h1 id="h1"><span class="mask"><span>Your buying</span></span><span class="mask" style="--i:1"><span>office in China</span></span></h1>
    <p class="stand rv" style="--i:2">We find the right factory, check every batch before it ships and deliver it to your door. For wholesalers, online sellers and full fit-out projects, in any country.</p>
    <div class="acts rv" style="--i:3"><a class="btn" href="quote.html">Request a free quote ${arrow}</a><a class="tlink" href="#planner">See when your order could land</a></div>
  </div>
</section>
<nav class="gsw wrap" aria-label="Who are you buying for?">
  ${GROUPS.map((g, i) => `<a class="gs rv" style="--i:${i}" href="#g-${g.id}"><span class="gs-i slot" data-img="assets/img/${g.img}" data-alt="">${thumb(i, 0)}</span><span class="gs-t"><b>${g.name}</b><span>${g.cats.length} categories</span></span>${arrow}</a>`).join('')}
</nav>

${GROUPS.map((g, gi) => `<section class="grp grp-${g.id}" id="g-${g.id}" aria-labelledby="g-${g.id}-h">
  <div class="wrap">
    <div class="grp-h">
      <a class="grp-i slot rv" href="${g.hub}" tabindex="-1" aria-hidden="true" data-img="assets/img/${g.img}" data-alt="">${thumb(gi, 0)}</a>
      <div><h2 id="g-${g.id}-h" class="rv" style="--i:1">${g.name}</h2><p class="rv" style="--i:2">${g.sub}.</p><a class="tlink rv" style="--i:3" href="${g.hub}">${gi === 2 ? 'How complete fit-outs work' : 'How we work with ' + g.name.toLowerCase()}</a></div>
    </div>
    <ul class="cg">${g.cats.slice(0, TOP).map(([n, h, img], i) => card(gi, n, h, img, i)).join('')}</ul>
    <ul class="cg cg-more" id="more-${g.id}">${g.cats.slice(TOP).map(([n, h, img], i) => card(gi, n, h, img, i + TOP)).join('')}</ul>
    <button class="more-b" type="button" aria-expanded="false" aria-controls="more-${g.id}" data-n="${g.cats.length - TOP}"><span>Show ${g.cats.length - TOP} more categories</span>${arrow}</button>
  </div>
</section>`).join('\n')}

<section class="wrap intro" aria-label="Why buyers use a sourcing agent">
  <p class="big rv">Most orders from China go wrong between the sample you approved and the cartons that arrive. We work in that gap: we visit the factory, watch production and check the goods before they ship.</p>
  <div class="ph slot rv" style="--i:1" data-img="assets/img/home-inspection.jpg" data-alt="Inspector measuring a product against a printed checklist"><svg viewBox="0 0 300 300" aria-hidden="true"><rect width="300" height="300" fill="${C.sf}"/><rect x="40" y="56" width="150" height="200" fill="#fff"/>${[86,112,138,164,190,216].map((y,i)=>`<rect x="62" y="${y}" width="${[90,70,96,60,84,74][i]}" height="8" fill="#c9bfac"/><path d="M164 ${y+4}l5 5 9-11" fill="none" stroke="${i===3?C.red:C.ink}" stroke-width="3"/>`).join('')}<rect x="150" y="190" width="120" height="70" fill="${C.mus}"/><circle cx="210" cy="225" r="24" fill="${C.ink}"/><circle cx="210" cy="225" r="9" fill="${C.mus}"/><rect x="216" y="244" width="90" height="12" fill="${C.mus}"/><path d="M226 244v12M240 244v6M254 244v12M268 244v6M282 244v12" stroke="${C.ink}" stroke-width="2"/><rect x="196" y="40" width="70" height="70" fill="${C.red}" transform="rotate(8 231 75)"/></svg></div>
  <p class="note rv" style="--i:2">We work across the export provinces of Guangdong, Zhejiang and Fujian, where most of the factories that sell abroad are, and visit them in person.</p>
</section>

<section class="feat" aria-labelledby="svc-h">
  <div class="wrap">
    <h2 id="svc-h" class="vh">What we do</h2>
    <p class="pw rv">We find the real factory <span class="sl">${S.factory}</span>, not a middleman, check each batch <span class="sl">${S.batch}</span> before you pay the balance, and book the container <span class="sl">${S.ship}</span> all the way to your door.</p>
    <div class="f-low">
      <div></div>
      <dl class="svc">
        <div class="rv"><dt>Supplier search and checks</dt><dd>Three to five matched factories, each with its business licence, export history and production capacity checked, and a visit when the order is worth it.</dd></div>
        <div class="rv" style="--i:1"><dt>Prices and terms</dt><dd>We negotiate unit price, minimum order, payment terms and lead time in Chinese, and put them in a written purchase contract.</dd></div>
        <div class="rv"><dt>Samples and your own design</dt><dd>Sample rounds, custom colours, logos, retail packaging and barcodes, for private label or a product made from your drawings.</dd></div>
        <div class="rv" style="--i:1"><dt>Production follow-up</dt><dd>Weekly updates with photos from the line, so a delay is known the day it starts, not the day the ship was due.</dd></div>
        <div class="rv"><dt>Quality inspection</dt><dd>Checks before, during and after production, sampled to the AQL standard, with a photo report before you pay the balance.</dd></div>
        <div class="rv" style="--i:1"><dt>Shipping and paperwork</dt><dd>Sea, air or rail, consolidation of several suppliers, export documents, and delivery with duties paid where available.</dd></div>
      </dl>
    </div>
  </div>
</section>

<section class="wrap proc" id="process" aria-labelledby="proc-h">
  <div class="proc-top">
    <h2 id="proc-h" class="rv">Many factories,<br>one shipment</h2>
    <p class="rv" style="--i:1">Every order runs the same way, whether it is a carton of phone cases or a container of gym racks. Hundreds of possible suppliers become a shortlist you can trust, and the shortlist becomes one delivery.</p>
  </div>
  ${flow}
  <figure class="wide slot rv" data-img="assets/img/home-factory.jpg" data-alt="Export factory floor with finished goods packed on pallets"><svg viewBox="0 0 4 3" aria-hidden="true"><rect width="4" height="3" fill="#ccc"/></svg></figure>
  <div class="phases">
    <div class="rv"><h3>Find</h3><dl><dt>Your brief</dt><dd>You send the product, quantity, target price and destination. We reply within one working day with questions or a first plan.</dd><dt>Shortlist and quotes</dt><dd>We search factories, markets and trade fairs, check them and send comparable quotes side by side.</dd></dl></div>
    <div class="rv" style="--i:1"><h3>Check</h3><dl><dt>Samples and contract</dt><dd>Samples come to us or to you. Once one is approved it becomes the golden sample the order is judged against.</dd><dt>Production and inspection</dt><dd>We follow the line and inspect the finished goods before the balance is paid. Failing goods do not ship.</dd></dl></div>
    <div class="rv" style="--i:2"><h3>Ship</h3><dl><dt>Consolidate and load</dt><dd>Goods from several factories meet in our partner warehouse and are loaded into one container, with a loading check.</dd><dt>Freight to your door</dt><dd>We book the freight, prepare export documents and track the shipment until it is delivered.</dd></dl></div>
  </div>
</section>

<section class="plan" id="planner" aria-labelledby="plan-h">
  <div class="wrap plan-g">
    <div><h2 id="plan-h">When could it land?</h2><p class="lede">Pick what you are ordering and where it goes. The plan updates with typical times for each step, counted from today.</p></div>
    <div>
      <form class="ctl" id="pl" onsubmit="return false">
        <div><label for="pl-type">What are you ordering?</label><select id="pl-type"><option value="0">A stock product, as listed</option><option value="1" selected>A product with your logo or packaging</option><option value="2">A new design or custom mould</option></select></div>
        <div><label for="pl-qty">How much?</label><select id="pl-qty"><option value="0">Under 1,000 units</option><option value="1" selected>1,000 to 10,000 units</option><option value="2">A full container or more</option></select></div>
        <div><label for="pl-port">Shipping to</label><select id="pl-port">${ports.map(([n], i) => `<option value="${i}"${i === 8 ? ' selected' : ''}>${n}</option>`).join('')}</select></div>
        <div><label for="pl-mode">Freight</label><select id="pl-mode"><option value="sea" selected>Sea freight</option><option value="air">Air freight</option></select></div>
      </form>
      <div class="res" aria-live="polite">
        <p class="res-total num" id="pl-total"></p><p id="pl-date"></p>
        <div class="gantt" id="pl-g"></div>
        <p class="cny" id="pl-cny" hidden></p>
      </div>
      <small>Typical ranges for planning only. Your quote gives dates agreed with the factory and the shipping line.</small>
    </div>
  </div>
</section>



<div class="wrap pics"><figure class="pp slot rv" data-img="assets/img/home-market.jpg" data-alt="Corridor of a wholesale goods market lined with sample shops"><svg viewBox="0 0 4 3" aria-hidden="true"><rect width="4" height="3" fill="#ccc"/></svg></figure><figure class="pp slot rv" style="--i:1" data-img="assets/img/home-loading.jpg" data-alt="Cartons stacked inside a shipping container ready for loading"><svg viewBox="0 0 4 3" aria-hidden="true"><rect width="4" height="3" fill="#ccc"/></svg></figure></div>
<section class="brd" aria-label="Shipping">
  <div class="board">${board}</div>
</section>

<section class="wrap" id="faq" aria-labelledby="faq-h">
  <div class="faq-t">
    <div class="faq-head"><h2 id="faq-h">Questions buyers ask first</h2></div>
    ${faqHTML(faq, 'faq-row rv')}
  </div>
</section>

<section class="close" id="quote" aria-labelledby="close-h">
  <div class="wrap">
    <h2 id="close-h" class="rv">Send the brief. We go and look.</h2>
    <div class="close-g">
      <p class="rv">Tell us what you want to buy. You will hear back within one working day with questions, a first price range and a plan.</p>
      ${rfq({ id: 'rfq-home' })}
    </div>
  </div>
</section>`,
  script: `
const P=${JSON.stringify(ports)};
const $=(id)=>document.getElementById(id);
const fmt=(d)=>d.toLocaleDateString(undefined,{day:'numeric',month:'short',year:'numeric'});
function run(){
  const t=+$('pl-type').value,q=+$('pl-qty').value,p=P[+$('pl-port').value],air=$('pl-mode').value==='air';
  const steps=[
    ['Shortlist and quotes',[5,10]],
    ['Samples',[[7,12],[12,21],[28,56]][t]],
    ['Production',[[[10,18],[18,30],[30,45]][q][0]+(t===2?7:0),[[10,18],[18,30],[30,45]][q][1]+(t===2?7:0)]],
    ['Inspection and booking',[3,6]],
    [air?'Air freight':'Sea freight',air?[4,8]:[p[1]+4,p[2]+6]],
    ['Customs and delivery',[3,8]]];
  let lo=0,hi=0;const rows=[];
  for(const [n,[a,b]] of steps){rows.push([n,lo,a,b]);lo+=a;hi+=b}
  const now=new Date();const g=$('pl-g');
  g.innerHTML=rows.map(([n,s,a,b],i)=>'<div class="gr"><span>'+n+'</span><div class="gt"><div class="gb" style="left:'+(s/hi*100)+'%;width:'+(b/hi*100)+'%;background:'+['#e0a912','#dc1928','#952625','#e2dccf','#4a6f84','#e0a912'][i]+';--var:'+((b-a)/b*100)+'%"><i></i></div></div></div>').join('');
  $('pl-total').textContent=Math.round(lo/7)+' to '+Math.round(hi/7)+' weeks';
  const d1=new Date(+now+lo*864e5),d2=new Date(+now+hi*864e5);
  $('pl-date').textContent='Landing between '+fmt(d1)+' and '+fmt(d2)+' if you start today. The pale end of each bar is the slower case.';
  // Chinese New Year factory shutdowns (approximate)
  const cny=[[new Date(2027,0,25),new Date(2027,1,20),'2027'],[new Date(2028,0,15),new Date(2028,1,10),'2028']];
  const ps=new Date(+now+(rows[2][1])*864e5),pe=new Date(+now+(rows[2][1]+rows[2][3])*864e5);
  const hit=cny.find(([a,b])=>ps<b&&pe>a);const c=$('pl-cny');
  if(hit){c.hidden=false;c.textContent='Production would run into the Chinese New Year holiday ('+hit[2]+'), when most factories close for two to four weeks. Add that time, or place the order early so goods leave before the break.'}else c.hidden=true;
}
for(const id of ['pl-type','pl-qty','pl-port','pl-mode'])$(id).addEventListener('change',run);
run();`,
};
