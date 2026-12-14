import { rfq, arrow, faqHTML } from '../lib.mjs';
const C = { bg: '#f3f4f0', ink: '#1b2620', cel: '#9dbfaa', celD: '#5f8a72', blue: '#1f4e8c', clay: '#c96f4a', soft: '#44524a', sand: '#e7dfd2' };
const shelf = `<svg viewBox="0 0 600 640" aria-hidden="true"><rect width="600" height="640" fill="${C.cel}"/>
<rect x="0" y="250" width="600" height="18" fill="${C.ink}"/><rect x="0" y="500" width="600" height="18" fill="${C.ink}"/>
<path d="M40 250c0-60 30-90 60-90s60 30 60 90Z" fill="${C.bg}"/><path d="M52 210h96" stroke="${C.blue}" stroke-width="8"/><path d="M70 190c10 8 20-8 30 0s20-8 30 0" fill="none" stroke="${C.blue}" stroke-width="5"/>
<rect x="190" y="150" width="70" height="100" rx="8" fill="${C.blue}"/><path d="M260 175c30 0 30 50 0 50" fill="none" stroke="${C.blue}" stroke-width="12"/>
<rect x="280" y="170" width="70" height="80" rx="8" fill="${C.bg}"/><path d="M350 190c26 0 26 40 0 40" fill="none" stroke="${C.bg}" stroke-width="11"/>
<path d="M400 250c-20-40-10-120 30-150 40 30 50 110 30 150Z" fill="${C.clay}"/><rect x="420" y="80" width="20" height="26" fill="${C.clay}"/>
<path d="M490 250l16-70h70l16 70Z" fill="${C.ink}"/>
<ellipse cx="110" cy="480" rx="90" ry="22" fill="${C.bg}"/><ellipse cx="110" cy="462" rx="90" ry="22" fill="${C.bg}"/><ellipse cx="110" cy="444" rx="90" ry="22" fill="#fff"/><ellipse cx="110" cy="444" rx="60" ry="12" fill="none" stroke="${C.blue}" stroke-width="4"/>
<rect x="230" y="380" width="120" height="120" fill="${C.sand}"/><path d="M230 410h120M230 440h120M230 470h120M260 380v120M290 380v120M320 380v120" stroke="#cbb998" stroke-width="5"/>
<rect x="380" y="420" width="190" height="64" rx="32" fill="${C.ink}"/><rect x="560" y="440" width="70" height="20" fill="${C.ink}"/><rect x="380" y="420" width="190" height="20" fill="#2f3d35"/>
<rect x="0" y="518" width="600" height="122" fill="${C.celD}"/></svg>`;
const range = `<svg viewBox="0 0 640 400" aria-hidden="true"><rect width="640" height="400" fill="#d8dcdc"/><rect x="0" y="40" width="640" height="70" fill="#b9bfbf"/><rect x="40" y="40" width="560" height="50" fill="#a5acac"/>
${[0,1,2,3].map(i=>`<g transform="translate(${30+i*150} 170)"><rect width="140" height="200" fill="#c4c9c9"/><rect y="0" width="140" height="40" fill="#e9ecec"/>${i<2?`<circle cx="40" cy="20" r="14" fill="#333"/><circle cx="100" cy="20" r="14" fill="#333"/>`:i===2?`<rect x="14" y="8" width="112" height="24" fill="#333"/>`:`<rect x="14" y="8" width="50" height="24" fill="#333"/><rect x="76" y="8" width="50" height="24" fill="#333"/>`}<rect x="14" y="60" width="112" height="110" fill="#b0b6b6"/><rect x="30" y="74" width="80" height="6" fill="#e9ecec"/></g>`).join('')}
<rect x="0" y="372" width="640" height="28" fill="#8a9292"/></svg>`;
const items = [
  ['Ceramic mugs', 36, .06, 'Chaozhou'], ['Dinner plates', 48, .05, 'Chaozhou'], ['Non-stick frying pans', 12, .09, 'Yongkang'], ['Stainless cutlery sets', 20, .04, 'Jieyang'],
  ['Glass storage jars', 24, .07, 'Shandong'], ['Ceramic vases', 12, .08, 'Dehua'], ['Cushion covers', 100, .06, 'Yiwu'], ['Woven storage baskets', 12, .15, 'Yiwu'],
  ['Table lamps', 6, .12, 'Zhongshan'], ['Electric kettles', 12, .08, 'Ningbo'],
];
const hubs = [['Chaozhou', 'Tableware and ceramics'], ['Dehua', 'Porcelain decor and figurines'], ['Yongkang', 'Cookware and pots'], ['Jieyang', 'Stainless steel and cutlery'], ['Yiwu', 'Decor, textiles and small homeware'], ['Zhongshan', 'Lamps and lighting'], ['Ningbo and Cixi', 'Small kitchen appliances'], ['Foshan', 'Furniture and commercial kitchen steel']];
const faq = [
  ['Can you test for food safety?', 'Yes. Anything that touches food can be lab-tested for lead and cadmium release and for food-contact rules such as FDA, LFGB or EU 1935/2004, with reports for your retailer or marketplace.'],
  ['Can I mix products from different factories?', 'Yes, and most homeware buyers do. Each factory delivers to our partner warehouse, where everything is checked and loaded into one container.'],
  ['How do you stop breakage in transit?', 'We approve the carton spec and inner packing before production, run drop tests on packed cartons at the factory and check the loading.'],
  ['Do commercial kitchens come with installation?', 'We supply everything wired and plumbed for your country, with drawings and spare parts. Installation is done locally; we can send a technician or brief your contractor.'],
];
export default {
  slug: 'kitchen-home', h1: 'Kitchen and home, factory direct', crumb: 'Kitchen and home', theme: C.cel, chopFill: '#c8102e', chopInk: '#fff',
  title: 'Kitchenware and Home Decor Sourcing from China | EzyChinaSourcing',
  desc: 'Source kitchenware, tableware, home decor and full commercial kitchens from China. Mixed containers from several factories, food-safety tests and breakage checks.',
  search: 'Kitchen and home sourcing page. Visitors build a mixed trial order of homeware and see the cartons, volume and share of a container it fills. Warm catalogue look in celadon green and porcelain blue on warm white, with a commercial kitchen section.',
  fonts: 'family=DM+Serif+Display&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600',
  service: { name: 'Kitchenware and home decor sourcing', type: 'Kitchenware, tableware, home decor and commercial kitchen equipment sourcing', offers: ['Kitchenware and tableware', 'Home decor', 'Small kitchen appliances', 'Commercial kitchen fit-outs'] },
  faq,
  css: `
body{--bg:${C.bg};--ink:${C.ink};--soft:${C.soft};--accent:${C.blue};--accent-ink:#fff;--f-display:'DM Serif Display',Georgia,serif;--f-text:'DM Sans',system-ui,sans-serif;--w-display:400;--track-display:-.02em;--radius:999px;--radius-img:28px;--ft-bg:${C.blue};--ft-ink:#fff;--ft-accent:#fff;--sel-bg:${C.cel};--sel-ink:${C.ink}}
.kh{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);min-height:calc(100svh - 88px)}
.kh-t{padding:clamp(32px,5vw,80px) clamp(20px,4vw,56px);display:flex;flex-direction:column;justify-content:center}
.kh h1{font-size:clamp(2.6rem,4.8vw,4.9rem);line-height:.98;max-width:9ch}
.kh .lead{font-size:clamp(1.125rem,1.4vw,1.375rem);line-height:1.45;max-width:36ch;margin-top:28px}
.kh .acts{display:flex;flex-wrap:wrap;gap:14px 26px;align-items:center;margin-top:34px}
.kh .art{min-height:420px}
.kh .art svg{width:100%;height:100%;object-fit:cover}
section{padding-block:clamp(80px,9vw,140px)}
.hubs{background:${C.ink};color:${C.bg}}
.hubs-g{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,8fr);gap:clamp(32px,5vw,80px)}
.hubs h2{font-size:clamp(2rem,3.1vw,2.9rem);color:${C.bg};max-width:9ch}
.hubs .intro{margin-top:20px;max-width:34ch;color:#cfd8d2}
.hub-l{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px 40px}
.hub-l div{display:flex;justify-content:space-between;gap:20px;align-items:baseline;padding:18px 0;}
.hub-l b{font-family:var(--f-display);font-weight:400;font-size:clamp(1.5rem,2.2vw,2rem)}
.hub-l span{text-align:right;color:#cfd8d2;font-size:.9375rem}
.mix-g{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:clamp(32px,5vw,80px)}
.mix h2{font-size:clamp(2.25rem,4vw,3.75rem);max-width:10ch}
.mix .intro{margin-top:20px;max-width:40ch}
.ml{display:grid;gap:4px;margin-top:8px}
.mr{display:grid;grid-template-columns:1fr auto;gap:16px;align-items:center;padding:10px 0 10px 18px;background:#fff;border-radius:999px;padding-right:8px}
.mr label{font-weight:500}.mr label span{display:block;font-weight:400;font-size:.875rem;color:var(--soft)}
.step{display:flex;align-items:center;gap:4px}
.step button{width:44px;height:44px;border-radius:50%;border:0;background:${C.sand};font-size:1.25rem;cursor:pointer;transition:transform 140ms var(--ease-out),background-color 160ms ease}
.step button:active{transform:scale(.92)}
@media (hover:hover){.step button:hover{background:${C.cel}}}
.step input{width:5.5em;text-align:center;border:0;background:none;font-size:1rem;font-variant-numeric:tabular-nums;min-height:44px}
.box{background:${C.cel};padding:clamp(24px,3vw,40px);border-radius:28px;margin-top:28px}
.box .big{font-family:var(--f-display);font-size:clamp(2.5rem,4.5vw,4rem);line-height:1}
.ctn{margin-top:22px;height:64px;background:${C.bg};border-radius:12px;position:relative;overflow:hidden}
.ctn i{position:absolute;left:0;top:0;bottom:0;background:${C.blue};transition:width 450ms var(--ease-out)}
.ctn-l{display:flex;justify-content:space-between;margin-top:8px;font-size:.875rem}
.box dl{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:24px}
.box dt{font-size:.875rem}.box dd{margin:0;font-weight:600;font-size:1.25rem}
.box p.from{margin-top:20px}
.cats{background:${C.sand}}
.cats-g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(24px,3vw,48px)}
.cats h2{font-size:clamp(2.25rem,4vw,3.75rem);grid-column:1/-1;max-width:16ch}
.cats h3{font-family:var(--f-display);font-weight:400;font-size:1.75rem;letter-spacing:-.01em}
.cats p{margin-top:10px;max-width:36ch}
.cats .pill{display:inline-block;margin-top:14px;font-size:.875rem;background:${C.bg};padding:6px 12px;border-radius:999px}
.cats .sl{grid-column:1/-1;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(24px,3vw,48px)}
.cats .ph{aspect-ratio:3/2;border-radius:28px;overflow:hidden}
.com{background:${C.blue};color:#fff}
.com-g{display:grid;grid-template-columns:minmax(0,6fr) minmax(0,5fr);gap:clamp(32px,5vw,80px);align-items:start}
.com h2{font-size:clamp(2.5rem,5vw,4.5rem);color:#fff;max-width:11ch}
.com .intro{margin-top:22px;max-width:44ch;font-size:1.125rem}
.com .ph{aspect-ratio:16/10;border-radius:28px;overflow:hidden;margin-top:40px}
.com ul{display:grid;gap:0}
.com li{padding:14px 0}
.com li b{display:block;font-family:var(--f-display);font-weight:400;font-size:1.5rem}
.com .btn{margin-top:32px;--btn-bg:#fff;--btn-ink:${C.blue};--btn-hover:${C.cel};--btn-hover-ink:${C.ink}}
.fq-g{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,8fr);gap:40px}
.fq-g h2{font-size:clamp(2.25rem,4vw,3.75rem)}
.qa{display:grid;gap:36px}
.qa h3{font-family:var(--f-display);font-weight:400;font-size:clamp(1.5rem,2vw,1.875rem)}
.qa p{margin-top:8px;max-width:62ch}
.krfq{background:${C.cel}}
.krfq-g{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,7fr);gap:clamp(32px,5vw,80px)}
.krfq h2{font-size:clamp(2.5rem,5vw,4.5rem);max-width:9ch}
.krfq .intro{margin-top:20px;max-width:34ch}
.krfq .rfq{--field-bg:${C.bg};--err:#7a1020}
.krfq .rfq-done{background:${C.bg}}
@media (max-width:900px){
  .kh,.hubs-g,.mix-g,.com-g,.fq-g,.krfq-g{grid-template-columns:1fr}
  .kh{min-height:0}.kh .art{min-height:0;aspect-ratio:1}
  .cats-g{grid-template-columns:1fr 1fr}
}
@media (max-width:640px){.kh h1{font-size:2.35rem}.kh-t h1+p{margin-top:20px}section h2{font-size:2rem!important}.hub-l,.cats-g,.cats .sl{grid-template-columns:1fr}.box dl{grid-template-columns:1fr 1fr}.mr{border-radius:22px}}`,
  body: `
<section class="kh" style="padding:0" aria-labelledby="h1">
  <div class="kh-t">
    <h1 id="h1"><span class="mask"><span>Kitchen and home,</span></span><span class="mask" style="--i:1"><span>factory direct</span></span></h1>
    <p class="lead rv" style="--i:2">Tableware, cookware, decor and small appliances from the towns that make them, mixed into one container, tested for food safety and packed so it arrives in one piece.</p>
    <div class="acts rv" style="--i:3"><a class="btn" href="#rfq">Get a homeware quote ${arrow}</a><a class="tlink" href="#commercial">Fitting out a restaurant kitchen?</a></div>
  </div>
  <div class="art slot" data-img="assets/img/kitchen-hero.jpg" data-alt="Glazed ceramic bowls and mugs on factory drying racks">${shelf}</div>
</section>

<section class="hubs" aria-labelledby="hub-h">
  <div class="wrap hubs-g">
    <div><h2 id="hub-h" class="rv">Each town makes one thing well</h2><p class="intro rv" style="--i:1">China’s homeware is made in specialist towns. We buy each product where it is made best, not from whoever happens to list it.</p></div>
    <div class="hub-l rv" style="--i:1">${hubs.map(([a, b]) => `<div><b>${a}</b><span>${b}</span></div>`).join('')}</div>
  </div>
</section>

<section class="wrap mix" aria-labelledby="mix-h">
  <div class="mix-g">
    <div>
      <h2 id="mix-h">Build a trial order</h2>
      <p class="intro">Add the lines you would stock. You can see how much of a container it fills and how many factories it takes, before you ask for prices.</p>
      <div class="box" aria-live="polite">
        <p class="big num" id="mx-pct">0%</p><p>of a 20ft container</p>
        <div class="ctn" aria-hidden="true"><i id="mx-bar"></i></div><div class="ctn-l"><span>Empty</span><span>20ft full, about 28 m³ of cartons</span></div>
        <dl><div><dt>Cartons</dt><dd class="num" id="mx-c">0</dd></div><div><dt>Volume</dt><dd class="num" id="mx-v">0 m³</dd></div><div><dt>Factory towns</dt><dd class="num" id="mx-f">0</dd></div></dl>
        <p class="from" id="mx-t"></p>
      </div>
    </div>
    <div class="ml" id="mx">${items.map(([n, per, cbm, hub], i) => `<div class="mr"><label for="mx${i}">${n}<span>${per} per carton, from ${hub}</span></label><div class="step"><button type="button" data-d="-${per * 10}" data-t="mx${i}" aria-label="Fewer ${n}">−</button><input id="mx${i}" type="number" inputmode="numeric" min="0" step="${per}" value="${i === 0 ? 1440 : i === 2 ? 600 : i === 6 ? 2000 : 0}"><button type="button" data-d="${per * 10}" data-t="mx${i}" aria-label="More ${n}">+</button></div></div>`).join('')}</div>
  </div>
</section>

<section class="cats" id="decor" aria-labelledby="cat-h">
  <div class="wrap cats-g">
    <h2 id="cat-h" class="rv">What homeware buyers order from us</h2>
    <div class="rv"><h3>Tableware</h3><p>Stoneware and porcelain plates, bowls and mugs in your glazes, with custom decals and gift boxes. <b>Lead and cadmium tested.</b></p></div>
    <div class="rv" style="--i:1"><h3>Cookware and tools</h3><p>Non-stick and stainless pans, knives, utensils and bakeware, with coating and induction checks. <b>PFOA-free coatings.</b></p></div>
    <div class="rv" style="--i:2"><h3>Storage and organisation</h3><p>Glass jars, lunch boxes, bins and racks, food-contact certified where they touch food. <b>FDA and LFGB reports.</b></p></div>
    <div class="rv"><h3>Home decor</h3><p>Vases, candles, frames, mirrors, artificial plants, cushions and throws in your own colours. <b>Mixed by the carton.</b></p></div>
    <div class="rv" style="--i:1"><h3>Lighting</h3><p>Table and floor lamps, pendants and outdoor solar lights with the plug and certificate for your market. <b>CE, UKCA, UL options.</b></p></div>
    <div class="rv" style="--i:2"><h3>Small appliances</h3><p>Kettles, blenders, air fryers and coffee machines, branded, with safety and efficiency reports. <b>Your plug and voltage.</b></p></div>
    <div class="sl">
      <div class="ph slot rv" data-img="assets/img/kitchen-decor.jpg" data-alt="Shelf of vases, baskets and a ceramic lamp"><svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="600" height="400" fill="${C.cel}"/><rect y="300" width="600" height="100" fill="${C.celD}"/><path d="M110 300c-30-60 0-150 40-170 40 20 70 110 40 170Z" fill="${C.bg}"/><path d="M260 300l-20-120h100l-20 120Z" fill="${C.clay}"/><rect x="380" y="200" width="160" height="100" rx="20" fill="${C.sand}"/><path d="M380 230h160M380 260h160" stroke="#cbb998" stroke-width="6"/><path d="M290 180c0-60 40-90 40-90" stroke="${C.ink}" stroke-width="5" fill="none"/></svg></div>
      <div class="ph slot rv" style="--i:1" data-img="assets/img/kitchen-cookware.jpg" data-alt="Stainless steel pans on a production line"><svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="600" height="400" fill="${C.blue}"/>${[0,1,2].map(i=>`<g transform="translate(${60+i*180} ${120+i*20})"><ellipse cx="70" cy="70" rx="80" ry="80" fill="#c7cdd1"/><ellipse cx="70" cy="70" rx="58" ry="58" fill="#9aa3a9"/><rect x="140" y="62" width="90" height="16" fill="${C.ink}"/></g>`).join('')}</svg></div>
    </div>
  </div>
</section>

<section class="com" id="commercial" aria-labelledby="com-h">
  <div class="wrap com-g">
    <div>
      <h2 id="com-h" class="rv">Commercial kitchens, shipped complete</h2>
      <p class="intro rv" style="--i:1">Opening a restaurant, hotel, café or central kitchen? Send your floor plan and menu. We spec every piece for your gas type, voltage and plug, buy it from the right factories and ship it in one container with the drawings.</p>
      <div class="ph slot rv" style="--i:2" data-img="assets/img/kitchen-commercial.jpg" data-alt="Stainless steel commercial kitchen cooking line">${range}</div>
    </div>
    <div>
      <ul>
        <li class="rv"><b>Cooking line</b>Gas or electric ranges, fryers, griddles, combi ovens, woks and salamanders.</li>
        <li class="rv"><b>Cold room and refrigeration</b>Reach-in and under-counter fridges, blast chillers, walk-in cold rooms.</li>
        <li class="rv"><b>Stainless fabrication</b>Work tables, sinks, shelving and wall cabinets made to your layout.</li>
        <li class="rv"><b>Extraction and washing</b>Canopy hoods, fans, dishwashers and pre-rinse stations.</li>
        <li class="rv"><b>Smallwares</b>Pans, trays, utensils and tableware, packed by station so the kitchen opens on day one.</li>
      </ul>
      <a class="btn rv" href="#rfq">Send your kitchen layout ${arrow}</a>
    </div>
  </div>
</section>

<section class="wrap" aria-labelledby="faq-h">
  <div class="fq-g"><div><h2 id="faq-h" class="rv">Common questions</h2><figure class="side-ph slot rv" data-img="assets/img/kitchen-droptest.jpg" data-alt="Inspector drop-testing a packed carton of tableware"><svg viewBox="0 0 4 3" aria-hidden="true"><rect width="4" height="3" fill="#ccc"/></svg></figure></div><div class="qa">${faqHTML(faq, 'rv')}</div></div>
</section>

<section class="krfq" id="rfq" aria-labelledby="rfq-h">
  <div class="wrap krfq-g">
    <div><h2 id="rfq-h">Tell us what you stock</h2><p class="intro">Send a list, photos or links. We come back with factories, prices and a container plan.</p></div>
    ${rfq({ id: 'rfq-kh', placeholder: 'e.g. 6 styles of stoneware mugs in our glazes, 2 vase shapes, cushion covers in 4 colours' })}
  </div>
</section>`,
  script: `
const I=${JSON.stringify(items)};
const $=(id)=>document.getElementById(id);
function run(){let c=0,v=0;const t=new Set();
  I.forEach(([n,per,cbm,hub],i)=>{const q=Math.max(0,+$('mx'+i).value||0);if(q>0){const k=Math.ceil(q/per);c+=k;v+=k*cbm;t.add(hub)}});
  const pct=v/28*100;$('mx-pct').textContent=(pct>999?'999+':Math.round(pct))+'%';
  $('mx-bar').style.width=Math.min(100,pct)+'%';$('mx-c').textContent=c.toLocaleString();$('mx-v').textContent=v.toFixed(1)+' m³';$('mx-f').textContent=t.size;
  $('mx-t').textContent=v===0?'Add a few lines to see your container.':pct<100?'Ships as shared space (LCL), or add lines to fill a 20ft.':pct<=205?'Fills a 20ft. Up to about 58 m³ fits a 40ft.':'More than a 40ft. We would split it across containers or a 40ft high cube.';}
document.getElementById('mx').addEventListener('click',(e)=>{const b=e.target.closest('button');if(!b)return;const inp=$(b.dataset.t);inp.value=Math.max(0,(+inp.value||0)+ +b.dataset.d);run();});
document.getElementById('mx').addEventListener('input',run);run();`,
};
