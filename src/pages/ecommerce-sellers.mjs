import { rfq, arrow, faqHTML } from '../lib.mjs';
const C = { bg: '#f7f4ee', ink: '#111111', kraft: '#c89b62', kraftD: '#a77b45', or: '#ff5a1f', w: '#ffffff', soft: '#4a4540' };
const label = `<svg viewBox="0 0 620 560" aria-hidden="true"><rect width="620" height="560" fill="${C.kraft}"/>
<rect x="0" y="0" width="620" height="70" fill="${C.kraftD}"/><rect x="250" y="0" width="120" height="560" fill="#d9b27c" opacity=".6"/>
<g transform="translate(70 120) rotate(-3)"><rect width="440" height="330" fill="${C.w}"/>
<rect x="24" y="24" width="120" height="12" fill="${C.ink}"/><rect x="24" y="46" width="200" height="8" fill="#bbb"/><rect x="24" y="62" width="170" height="8" fill="#bbb"/>
<rect x="250" y="24" width="160" height="60" fill="${C.or}"/>
<rect x="24" y="104" width="392" height="4" fill="${C.ink}"/>
${Array.from({length:52},(_,i)=>`<rect x="${30+i*7.2}" y="130" width="${[2,4,1.5,3,2.5][i%5]}" height="90" fill="${C.ink}"/>`).join('')}
<rect x="24" y="240" width="140" height="10" fill="${C.ink}"/><rect x="24" y="262" width="230" height="8" fill="#bbb"/><rect x="24" y="280" width="200" height="8" fill="#bbb"/>
<rect x="330" y="236" width="80" height="80" fill="${C.ink}"/><rect x="342" y="248" width="22" height="22" fill="${C.w}"/><rect x="376" y="248" width="22" height="22" fill="${C.w}"/><rect x="342" y="282" width="22" height="22" fill="${C.w}"/><rect x="378" y="284" width="10" height="10" fill="${C.w}"/></g>
<g transform="translate(60 480)"><path d="M0 30 20 0 40 30Z" fill="${C.ink}"/><rect x="16" y="30" width="8" height="24" fill="${C.ink}"/><path d="M70 30 90 0 110 30Z" fill="${C.ink}"/><rect x="86" y="30" width="8" height="24" fill="${C.ink}"/></g></svg>`;
const faq = [
  ['What is the least I can order?', 'For a private label product with your logo, usually 300 to 1,000 units per design, depending on the product. We look for factories that accept a small first run so you can test the market.'],
  ['Can you prepare goods for Amazon FBA?', 'Yes. We apply FNSKU labels, poly bags and suffocation warnings, carton labels and the carton sizes and weights Amazon accepts, and ship to the warehouse you are assigned.'],
  ['Will my product pass marketplace compliance?', 'We tell you before you order which tests and documents the marketplace asks for in your category, such as CPC for children’s products in the US, and arrange them with an accredited lab.'],
  ['Can you help a first-time importer?', 'Yes. Many of our sellers start with us. We explain each step, set up the shipment so duties and customs are handled, and keep the first order small.'],
];
const steps = [
  ['Pick the product', 'Send the listing you want to beat or your own idea. We check what it really costs to make and who makes it well.'],
  ['Make it yours', 'Samples, your logo, your colours, an insert card and a box that photographs well and survives the courier.'],
  ['Pass compliance', 'The lab tests and labels your marketplace asks for, sorted before production starts, not after a listing is blocked.'],
  ['Ship ready to sell', 'Labelled, bagged and packed for your fulfilment centre or 3PL, by express, air or sea with duties paid.'],
];
export default {
  slug: 'ecommerce-sellers', h1: 'Private label, landed right', crumb: 'Amazon and online sellers', theme: C.kraft, chopFill: C.or, chopInk: '#fff',
  title: 'Sourcing Agent for Amazon FBA and Shopify Sellers | EzyChinaSourcing',
  desc: 'Private label sourcing for Amazon, Shopify and online sellers: small first orders, custom branding and packaging, compliance testing, FBA prep and duties-paid shipping.',
  search: 'Sourcing page for Amazon and online sellers with a landed cost calculator: enter factory price, weight, freight and duty to see cost and margin per unit. Kraft carton and shipping label look in brown, black and orange, with toys and mobile accessories sections.',
  fonts: 'family=Familjen+Grotesk:wght@400;500;600;700',
  service: { name: 'Sourcing for ecommerce sellers', type: 'Private label sourcing, branding, compliance testing and FBA prep for online sellers', offers: ['Private label product sourcing', 'Custom packaging and branding', 'Compliance testing', 'Amazon FBA prep', 'Duties-paid shipping'] },
  faq,
  css: `
body{--bg:${C.bg};--ink:${C.ink};--soft:${C.soft};--accent:${C.or};--accent-ink:${C.ink};--f-display:'Familjen Grotesk',system-ui,sans-serif;--f-text:'Familjen Grotesk',system-ui,sans-serif;--w-display:700;--track-display:-.035em;--radius:4px;--radius-img:4px;--ft-bg:${C.ink};--ft-ink:${C.bg};--ft-accent:${C.or};--btn-hover:${C.ink};--btn-hover-ink:${C.bg}}
.eh{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);min-height:calc(100svh - 88px)}
.eh-t{display:flex;flex-direction:column;justify-content:center;padding:clamp(28px,4vw,64px) clamp(20px,4vw,56px)}
.eh h1{font-size:clamp(3rem,6.4vw,6.6rem);line-height:.92;max-width:8ch}
.eh .lead{font-size:clamp(1.125rem,1.4vw,1.375rem);max-width:36ch;margin-top:26px;line-height:1.45}
.eh .acts{display:flex;flex-wrap:wrap;gap:14px 26px;align-items:center;margin-top:32px}
.eh .art svg{width:100%;height:100%}
.eh .art{min-height:440px}
section{padding-block:clamp(80px,9vw,140px)}
.st{background:${C.ink};color:${C.bg}}
.st h2{font-size:clamp(2.5rem,5vw,4.75rem);color:${C.bg};max-width:13ch}
.st-g{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:2px;margin-top:56px}
.st-g div{background:#1d1d1d;padding:28px 24px 36px}
.st-g h3{font-size:1.625rem;color:${C.w}}
.st-g p{margin-top:10px;color:#ddd}
.st-g div:first-child{background:${C.or};color:${C.ink}}.st-g div:first-child h3,.st-g div:first-child p{color:${C.ink}}
.calc-g{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:clamp(32px,5vw,80px)}
.calc h2{font-size:clamp(2.5rem,5vw,4.75rem);max-width:9ch}
.calc .intro{margin-top:18px;max-width:38ch}
.cf{display:grid;grid-template-columns:1fr 1fr;gap:16px 18px;margin-top:30px}
.cf label{display:block;font-weight:600;font-size:.9375rem;margin-bottom:6px}
.cf .in{display:flex;align-items:center;background:${C.w};border-radius:4px;padding-left:12px}
.cf .in span{color:var(--soft)}
.cf input,.cf select{width:100%;min-height:50px;border:0;background:${C.w};border-radius:4px;padding:10px 12px;font-size:1rem;font-variant-numeric:tabular-nums}
.tag{background:${C.kraft};padding:clamp(24px,3vw,40px);border-radius:4px;position:relative}
.tag h3{font-size:1.25rem}
.tag .big{font-size:clamp(3rem,6vw,5.5rem);font-weight:700;letter-spacing:-.05em;line-height:.9;margin-top:6px}
.lines{margin-top:22px;display:grid;gap:2px}
.lines div{display:flex;justify-content:space-between;gap:16px;padding:10px 16px;background:${C.w};font-variant-numeric:tabular-nums}
.lines .tot{font-weight:700}
.mg{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:16px}
.mg div{background:${C.ink};color:${C.bg};padding:16px;border-radius:4px}
.mg b{display:block;font-size:2rem;letter-spacing:-.03em;font-variant-numeric:tabular-nums}
.mg div.neg{background:#8b1a10}
.tag small{display:block;margin-top:16px;font-size:.875rem}
.cat{background:${C.kraft}}
.cat-g{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:clamp(32px,5vw,80px);align-items:center}
.cat h2{font-size:clamp(2.5rem,5vw,4.75rem);max-width:10ch}
.cat .intro{margin-top:18px;max-width:44ch;font-size:1.125rem}
.cat ul{margin-top:26px;display:grid;gap:12px}
.cat li{padding-left:26px;position:relative;max-width:52ch}
.cat li::before{content:"";position:absolute;left:0;top:.45em;width:12px;height:12px;background:${C.ink}}
.cat .ph{aspect-ratio:1;overflow:hidden;border-radius:4px}
.cat.alt{background:${C.bg}}
.cat.alt .cat-g>.ph{order:-1}
.cat.alt li::before{background:${C.or}}
.fq-g{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,8fr);gap:40px}
.fq-g h2{font-size:clamp(2.5rem,5vw,4.5rem)}
.qa{display:grid;grid-template-columns:1fr 1fr;gap:36px 48px}
.qa h3{font-size:1.375rem;line-height:1.15}
.qa p{margin-top:8px}
.erfq{background:${C.or}}
.erfq-g{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,7fr);gap:clamp(32px,5vw,80px)}
.erfq h2{font-size:clamp(2.5rem,5vw,4.75rem);max-width:9ch}
.erfq .intro{margin-top:18px;max-width:34ch}
.erfq .rfq{--accent:${C.ink};--accent-ink:${C.bg};--btn-hover:${C.w};--btn-hover-ink:${C.ink};--focus:${C.ink};--err:#4a0a00}
.erfq .rfq-done{background:${C.w}}
@media (max-width:900px){.eh,.calc-g,.cat-g,.fq-g,.erfq-g{grid-template-columns:1fr}.eh{min-height:0}.eh .art{min-height:0;aspect-ratio:620/560}.st-g{grid-template-columns:1fr 1fr}.qa{grid-template-columns:1fr}.cat.alt .cat-g>.ph{order:0}}
@media (max-width:640px){.st-g,.cf{grid-template-columns:1fr}}`,
  body: `
<section class="eh" style="padding:0" aria-labelledby="h1">
  <div class="eh-t">
    <h1 id="h1"><span class="mask"><span>Private label,</span></span><span class="mask" style="--i:1"><span>landed right</span></span></h1>
    <p class="lead rv" style="--i:2">For Amazon, Shopify, TikTok Shop and marketplace sellers. Small first runs, your brand on the product and box, compliance sorted and stock delivered ready to sell.</p>
    <div class="acts rv" style="--i:3"><a class="btn" href="#rfq">Quote my product ${arrow}</a><a class="tlink" href="#calc">Work out my landed cost</a></div>
  </div>
  <div class="art slot" data-img="assets/img/ecom-hero.jpg" data-alt="Kraft shipping cartons with blank labels and a product sample">${label}</div>
</section>

<section class="st" id="start" aria-labelledby="st-h">
  <div class="wrap">
    <h2 id="st-h" class="rv">From idea to a stocked listing</h2>
    <div class="st-g">${steps.map(([h, p], i) => `<div class="rv" style="--i:${i}"><h3>${h}</h3><p>${p}</p></div>`).join('')}</div>
    <div class="pics2"><figure class=" slot rv" data-img="assets/img/ecom-studio.jpg" data-alt="Product photo studio with a light tent and a camera on a tripod"><svg viewBox="0 0 4 3" aria-hidden="true"><rect width="4" height="3" fill="#ccc"/></svg></figure><figure class=" slot rv" style="--i:1" data-img="assets/img/ecom-prep.jpg" data-alt="Worker applying barcode labels to bagged products"><svg viewBox="0 0 4 3" aria-hidden="true"><rect width="4" height="3" fill="#ccc"/></svg></figure></div>
  </div>
</section>

<section class="wrap calc" id="calc" aria-labelledby="calc-h">
  <div class="calc-g">
    <div>
      <h2 id="calc-h">What will it really cost?</h2>
      <p class="intro">The factory price is only part of it. Change any number to see your landed cost per unit and what you keep after marketplace fees.</p>
      <form class="cf" id="cf" onsubmit="return false">
        <div><label for="c-p">Factory price per unit</label><div class="in"><span>$</span><input id="c-p" type="number" step="0.01" min="0" value="4.20"></div></div>
        <div><label for="c-q">Order quantity</label><input id="c-q" type="number" min="1" step="50" value="1000"></div>
        <div><label for="c-w">Shipping weight per unit, kg</label><input id="c-w" type="number" step="0.05" min="0" value="0.35"></div>
        <div><label for="c-m">Freight</label><select id="c-m"><option value="2">Sea, duties paid (about $2/kg)</option><option value="6.5" selected>Air, duties paid (about $6.5/kg)</option><option value="9">Express courier (about $9/kg)</option></select></div>
        <div><label for="c-d">Import duty, %</label><input id="c-d" type="number" step="0.5" min="0" value="5"></div>
        <div><label for="c-f">Sourcing and inspection, %</label><input id="c-f" type="number" step="0.5" min="0" value="7"></div>
        <div><label for="c-s">Your selling price</label><div class="in"><span>$</span><input id="c-s" type="number" step="0.01" min="0" value="24.99"></div></div>
        <div><label for="c-a">Marketplace and fulfilment fees per unit</label><div class="in"><span>$</span><input id="c-a" type="number" step="0.01" min="0" value="8.10"></div></div>
      </form>
    </div>
    <div class="tag" aria-live="polite">
      <h3>Landed cost per unit</h3><p class="big num" id="r-l">$0</p>
      <div class="lines" id="r-lines"></div>
      <div class="mg"><div id="r-mb"><span>You keep per unit</span><b id="r-m">$0</b></div><div><span>On the whole order</span><b id="r-t">$0</b></div></div>
      <small>Freight rates are rough averages and change every month; the sourcing percentage is an example, and your quote states the real fee. Duty depends on your product’s customs code.</small>
    </div>
  </div>
</section>

<section class="cat" id="toys" aria-labelledby="toy-h">
  <div class="wrap cat-g">
    <div>
      <h2 id="toy-h" class="rv">Toys that pass the test</h2>
      <p class="intro rv" style="--i:1">Toys are the category marketplaces block most often. We source from factories that already test to the toy standards and arrange the reports before your stock ships.</p>
      <ul>
        <li class="rv">Lab tests to ASTM F963 and CPSIA with a Children’s Product Certificate for the US, and EN 71 with CE marking for Europe and UKCA for Britain.</li>
        <li class="rv">Age grading, small parts and choking warnings checked on the box and the listing.</li>
        <li class="rv">Wooden, plush, plastic, educational, ride-on and outdoor toys, plus party and seasonal goods.</li>
      </ul>
    </div>
    <div class="ph slot rv" style="--i:1" data-img="assets/img/ecom-toys.jpg" data-alt="Wooden and plastic toys being packed on a factory line"><svg viewBox="0 0 500 500" aria-hidden="true"><rect width="500" height="500" fill="${C.bg}"/><rect x="60" y="260" width="110" height="110" fill="${C.or}"/><rect x="170" y="260" width="110" height="110" fill="#2f6fd6"/><rect x="115" y="150" width="110" height="110" fill="#ffd21f"/><circle cx="380" cy="200" r="70" fill="${C.ink}"/><circle cx="380" cy="200" r="30" fill="${C.kraft}"/><rect x="300" y="330" width="160" height="50" rx="25" fill="#3aa35b"/><circle cx="330" cy="390" r="22" fill="${C.ink}"/><circle cx="430" cy="390" r="22" fill="${C.ink}"/><rect y="420" width="500" height="80" fill="${C.kraft}"/></svg></div>
  </div>
</section>

<section class="cat alt" id="accessories" aria-labelledby="acc-h">
  <div class="wrap cat-g">
    <div>
      <h2 id="acc-h" class="rv">Mobile accessories that fit</h2>
      <p class="intro rv" style="--i:1">Cases, cables, chargers, mounts and audio are fast sellers with short product lives. We match factories that tool up quickly for new phone models.</p>
      <ul>
        <li class="rv">Fit checked on the real phone model before mass production, not only on a drawing.</li>
        <li class="rv">Chargers and power banks with the safety reports Amazon asks for, and lithium batteries shipped legally.</li>
        <li class="rv">Retail-ready packaging, multi-packs and bundles made up at the factory.</li>
      </ul>
      <p class="rv" style="margin-top:24px"><a class="tlink" href="electronics.html">More on electronics sourcing</a></p>
    </div>
    <div class="ph slot rv" style="--i:1" data-img="assets/img/electronics-accessories.jpg" data-alt="Phone cases, cables and earbuds laid out in a grid"><svg viewBox="0 0 500 500" aria-hidden="true"><rect width="500" height="500" fill="${C.kraft}"/>${[0,1,2].map(i=>`<rect x="${50+i*140}" y="50" width="100" height="190" rx="18" fill="${[C.ink,C.or,C.w][i]}"/><circle cx="${80+i*140}" cy="80" r="14" fill="${i===2?C.ink:C.bg}"/>`).join('')}<path d="M60 330c60-40 120 40 180 0s120 40 200 0" fill="none" stroke="${C.ink}" stroke-width="12"/><rect x="60" y="390" width="120" height="70" rx="10" fill="${C.w}"/><rect x="300" y="380" width="140" height="80" rx="40" fill="${C.ink}"/></svg></div>
  </div>
</section>

<section class="wrap" aria-labelledby="faq-h">
  <div class="fq-g"><h2 id="faq-h" class="rv">Seller questions</h2><div class="qa">${faqHTML(faq, 'rv')}</div></div>
</section>

<section class="erfq" id="rfq" aria-labelledby="rfq-h">
  <div class="wrap erfq-g">
    <div><h2 id="rfq-h">Send the product link</h2><p class="intro">An Amazon or Alibaba link is enough. Tell us what you would change and your target price; we reply within one working day.</p></div>
    ${rfq({ id: 'rfq-ec', placeholder: 'Paste a listing link, and tell us what to change: colour, logo, bundle, packaging', qty: 'e.g. 500 units to test, then 2,000' })}
  </div>
</section>`,
  script: `
const $=(id)=>document.getElementById(id);const v=(id)=>Math.max(0,parseFloat($(id).value)||0);
const m=(x)=>(x<0?'-$':'$')+Math.abs(x).toFixed(2);
function run(){const p=v('c-p'),q=Math.max(1,v('c-q')),w=v('c-w'),fr=v('c-m')*w,fee=p*v('c-f')/100,duty=(p+fr)*v('c-d')/100,land=p+fr+duty+fee,s=v('c-s'),a=v('c-a'),keep=s-a-land;
  $('r-l').textContent=m(land);
  $('r-lines').innerHTML=[['Factory price',p],['Freight, duties-paid rate',fr],['Import duty',duty],['Sourcing and inspection',fee],['Landed cost',land]].map(([n,x],i)=>'<div'+(i===4?' class="tot"':'')+'><span>'+n+'</span><span>'+m(x)+'</span></div>').join('');
  $('r-m').textContent=m(keep);$('r-t').textContent=(keep*q<0?'-$':'$')+Math.abs(Math.round(keep*q)).toLocaleString();$('r-mb').classList.toggle('neg',keep<0);}
$('cf').addEventListener('input',run);run();`,
};
