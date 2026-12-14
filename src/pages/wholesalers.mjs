import { rfq, arrow, faqHTML } from '../lib.mjs';
const C = { bg: '#e9e7e3', ink: '#121a19', red: '#b0322a', redD: '#8c241e', grn: '#1f5e57', grnD: '#174a44', w: '#ffffff', soft: '#3c4544', sand: '#d8d3ca' };
const side = (fill, rib) => `<svg viewBox="0 0 1600 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="1600" height="600" fill="${fill}"/>${Array.from({ length: 57 }, (_, i) => `<rect x="${10 + i * 28}" y="22" width="12" height="556" fill="${rib}"/>`).join('')}<rect y="0" width="1600" height="22" fill="${rib}"/><rect y="578" width="1600" height="22" fill="${rib}"/></svg>`;
const faq = [
  ['How many suppliers can go in one container?', 'There is no fixed limit. Each factory delivers to the consolidation warehouse, is checked, and is loaded to a plan that keeps heavy cartons low.'],
  ['Do you work at the Yiwu market and the Canton Fair?', 'Yes. We buy from market showrooms when that is the best source, walk the Canton Fair in Guangzhou each spring and autumn with your list, and go to factories when volume makes that cheaper.'],
  ['What payment terms are normal?', 'Most factories ask for a 30% deposit and 70% before shipping by bank transfer. For repeat buyers and larger orders we negotiate better terms, or use a letter of credit.'],
  ['Can repeat orders keep the same quality?', 'Yes. Every approved product keeps a golden sample and a written spec. Each reorder is inspected against them, so a factory cannot quietly swap a material.'],
];
export default {
  slug: 'wholesalers', h1: 'One container, many suppliers', crumb: 'Wholesalers and distributors', theme: C.red, chopFill: C.ink, chopInk: '#fff',
  title: 'China Sourcing Agent for Wholesalers and Distributors | EzyChinaSourcing',
  desc: 'Wholesale sourcing from China for distributors and retail chains: buying at factories, Yiwu market and the Canton Fair, mixed-supplier containers and inspected repeat orders.',
  search: 'Wholesale sourcing page with a container load calculator: add carton sizes and counts to see volume, weight and which container fits. Industrial look of a painted shipping container in container red and sea green with stencil lettering.',
  fonts: 'family=Big+Shoulders+Stencil+Display:wght@700;800&family=Barlow:wght@400;500;600;700',
  service: { name: 'Wholesale sourcing and consolidation', type: 'Wholesale buying, supplier consolidation and container shipping from China', offers: ['Factory and market buying', 'Canton Fair buying', 'Supplier consolidation', 'Container loading checks', 'Repeat order management'] },
  faq,
  css: `
body{--bg:${C.bg};--ink:${C.ink};--soft:${C.soft};--accent:${C.ink};--accent-ink:#fff;--f-display:'Big Shoulders Stencil Display',Impact,sans-serif;--f-text:'Barlow',system-ui,sans-serif;--w-display:800;--track-display:0;--radius:0;--ft-bg:${C.grn};--ft-ink:#fff;--ft-accent:#fff;--btn-hover:${C.red};--btn-hover-ink:#fff}
h1,h2{text-transform:uppercase;line-height:.88}
.wh{position:relative;color:#fff;min-height:min(78svh,760px);display:flex;flex-direction:column;justify-content:flex-end;overflow:hidden}
.wh .bg{position:absolute;inset:0}
.wh .bg.has-img .slot-img{filter:none}
.wh-in{position:relative;padding-block:clamp(40px,6vw,88px)}
.wh h1{font-size:clamp(3.6rem,10vw,10.5rem);max-width:10ch;color:#fff}
.wh-b{display:grid;grid-template-columns:minmax(0,6fr) minmax(0,5fr);gap:32px;margin-top:28px;align-items:end}
.wh .lead{font-size:clamp(1.125rem,1.5vw,1.4375rem);font-weight:500;max-width:36ch;background:${C.redD};padding:16px 18px}
.wh .acts{display:flex;flex-wrap:wrap;gap:14px 26px;align-items:center}
.wh .btn{--btn-bg:#fff;--btn-ink:${C.ink};min-height:58px}
.wh .tlink{color:#fff}
.doors{position:absolute;right:clamp(20px,4vw,56px);top:clamp(20px,4vw,48px);display:flex;gap:14px}
.doors i{display:block;width:14px;height:clamp(140px,22vw,300px);background:#d9d4cb}
section{padding-block:clamp(80px,9vw,140px)}
.src-g{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:clamp(32px,5vw,80px)}
.src h2{font-size:clamp(3rem,6vw,6rem);max-width:8ch}
.src .intro{margin-top:18px;max-width:38ch}
.where{display:grid;grid-template-columns:1fr 1fr;gap:2px}
.where div{background:${C.w};padding:26px 24px 30px}
.where h3{font-family:var(--f-display);text-transform:uppercase;font-size:2.25rem;line-height:.9;font-weight:800}
.where p{margin-top:10px}
.where div:nth-child(1){background:${C.grn};color:#fff}.where div:nth-child(4){background:${C.sand}}
.load{background:${C.ink};color:#fff}
.load-g{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,8fr);gap:clamp(32px,5vw,80px)}
.load h2{font-size:clamp(3rem,6vw,6rem);color:#fff;max-width:7ch}
.load .lp{margin-top:36px;aspect-ratio:3/2}
.load .intro{margin-top:18px;max-width:34ch;color:#cdd6d4}
.cart{display:grid;gap:6px}
.cr{display:grid;grid-template-columns:minmax(0,2fr) repeat(5,minmax(0,1fr)) 44px;gap:6px;align-items:end}
.cr label{display:block;font-size:.8125rem;color:#cdd6d4;margin-bottom:4px}
.cr input{width:100%;min-height:46px;border:0;background:#24302e;color:#fff;padding:8px 10px;font-size:1rem;font-variant-numeric:tabular-nums}
.cr input:focus{outline:3px solid #fff;outline-offset:0}
.cr button{width:44px;height:46px;border:0;background:#24302e;color:#fff;cursor:pointer;font-size:1.25rem;transition:background-color 160ms ease,transform 140ms var(--ease-out)}
.cr button:active{transform:scale(.94)}
@media (hover:hover){.cr button:hover{background:${C.red}}}
.add{margin-top:10px;min-height:46px;border:0;background:none;color:#fff;font-weight:600;text-decoration:underline;cursor:pointer;padding:0}
.ctr{margin-top:36px;display:grid;gap:18px}
.ctr-r{display:grid;grid-template-columns:9em 1fr 6em;gap:14px;align-items:center}
.ctr-r b{font-family:var(--f-display);text-transform:uppercase;font-size:1.5rem;font-weight:800}
.bar{height:44px;background:#24302e;position:relative;overflow:hidden}
.bar i{position:absolute;inset:0 auto 0 0;transition:width 450ms var(--ease-out)}
.bar i.ok{background:${C.grn}}.bar i.full{background:${C.red}}
.ctr-r span{text-align:right;font-variant-numeric:tabular-nums}
.sum{margin-top:26px;font-size:1.25rem}
.sum b{font-size:1.5rem}
.load small{display:block;margin-top:14px;color:#aab6b4;font-size:.875rem;max-width:64ch}
.ret{background:${C.red};color:#fff}
.ret-g{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:clamp(32px,5vw,80px)}
.ret h2{font-size:clamp(3rem,6vw,6rem);color:#fff;max-width:8ch}
.ret dl{display:grid;grid-template-columns:1fr 1fr;gap:32px 40px}
.ret dt{font-weight:700;font-size:1.25rem}
.ret dd{margin:6px 0 0}
.ret .ph{margin-top:36px;aspect-ratio:3/2;overflow:hidden}
.fq-g{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,8fr);gap:40px}
.fq-g h2{font-size:clamp(3rem,6vw,5.5rem)}
.qa{display:grid;grid-template-columns:1fr 1fr;gap:36px 48px}
.qa h3{font-size:1.375rem;line-height:1.15;font-family:var(--f-text);text-transform:none;font-weight:700;letter-spacing:-.01em}
.qa p{margin-top:8px}
.wrfq{background:${C.grn};color:#fff}
.wrfq-g{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,7fr);gap:clamp(32px,5vw,80px)}
.wrfq h2{font-size:clamp(3rem,6vw,6rem);color:#fff;max-width:7ch}
.wrfq .intro{margin-top:18px;max-width:34ch}
.wrfq .rfq{--accent:#fff;--accent-ink:${C.ink};--btn-hover:${C.ink};--btn-hover-ink:#fff;--focus:#fff}
.wrfq .rfq-done{background:#fff;color:${C.ink}}
.ft-name{font-family:'Big Shoulders Stencil Display',Impact,sans-serif;text-transform:uppercase;letter-spacing:0}
@media (max-width:900px){.wh-b,.src-g,.load-g,.ret-g,.fq-g,.wrfq-g{grid-template-columns:1fr}.qa{grid-template-columns:1fr}.doors{display:none}}
@media (max-width:640px){.where,.ret dl{grid-template-columns:1fr}.cr{grid-template-columns:1fr 1fr 1fr;padding:12px 0}.cr>div:first-child{grid-column:1/-1}.ctr-r{grid-template-columns:6.5em 1fr 4.5em}}`,
  body: `
<section class="wh" style="padding:0" aria-labelledby="h1">
  <div class="bg slot" data-img="assets/img/wholesale-hero.jpg" data-alt="">${side(C.red, C.redD)}</div>
  <div class="doors" aria-hidden="true"><i></i><i></i></div>
  <div class="wrap wh-in">
    <h1 id="h1"><span class="mask"><span>One container,</span></span><span class="mask" style="--i:1"><span>many suppliers</span></span></h1>
    <div class="wh-b">
      <p class="lead rv" style="--i:2">For wholesalers, distributors and retail chains. We buy across factories, markets and trade fairs, check every supplier’s goods and load them into one container to your warehouse.</p>
      <div class="acts rv" style="--i:3"><a class="btn" href="#rfq">Send my buying list ${arrow}</a><a class="tlink" href="#load">Check my container load</a></div>
    </div>
  </div>
</section>

<section class="wrap src" aria-labelledby="src-h">
  <div class="src-g">
    <div><h2 id="src-h" class="rv">Bought where it is cheapest</h2><p class="intro rv" style="--i:1">The best price for one item is at a factory; for fifty small items it is often a market showroom. We buy each line wherever it makes sense for your quantities.</p></div>
    <div class="where">
      <div class="rv"><h3>Factories</h3><p>Direct from the maker for volume lines, with audits, contracts and your own specs.</p></div>
      <div class="rv" style="--i:1"><h3>Yiwu market</h3><p>Tens of thousands of showrooms for small goods, ideal for wide, mixed ranges at low minimums.</p></div>
      <div class="rv"><h3>Canton Fair</h3><p>China’s biggest trade fair in Guangzhou, each spring and autumn. We walk it with your list.</p></div>
      <div class="rv" style="--i:1"><h3>Specialist towns</h3><p>Whole towns that make one product, from ceramics to hardware, for the best price on that line.</p></div>
    </div>
  </div>
</section>

<section class="load" id="load" aria-labelledby="load-h">
  <div class="wrap load-g">
    <div><h2 id="load-h">Will it fit?</h2><p class="intro">Enter your carton sizes and counts, one line per product. See the volume and which container you need before you place a single order.</p><div class="lp slot" data-img="assets/img/wholesale-pallets.jpg" data-alt="Pallets of cartons grouped by supplier on a warehouse floor">${side('#24302e', '#1b2524')}</div></div>
    <div>
      <div class="cart" id="cart"></div>
      <button class="add" type="button" id="add">Add a product line</button>
      <div class="ctr" aria-live="polite" id="ctr"></div>
      <p class="sum" id="sum"></p>
      <small>Usable volume assumes about 85% of the container is filled, which is typical for mixed cartons. Payload limits vary by shipping line and road rules at your end.</small>
    </div>
  </div>
</section>

<section class="ret" id="retail" aria-labelledby="ret-h">
  <div class="wrap ret-g">
    <div><h2 id="ret-h" class="rv">Retail and distribution</h2><div class="ph slot rv" data-img="assets/img/wholesale-samples.jpg" data-alt="Sample room with products from many factories"><svg viewBox="0 0 600 400" aria-hidden="true"><rect width="600" height="400" fill="${C.redD}"/>${[0,1,2].map(r=>`<rect x="30" y="${90+r*110}" width="540" height="10" fill="${C.ink}"/>`+Array.from({length:7},(_,i)=>`<rect x="${44+i*76}" y="${40+r*110+((i*13)%20)}" width="${40+(i*7)%20}" height="${50-((i*13)%20)}" fill="${[C.bg,C.grn,C.sand,'#e7b04b',C.w][(i+r)%5]}"/>`).join('')).join('')}</svg></div></div>
    <dl>
      <div class="rv"><dt>Your own ranges</dt><dd>Private label lines across categories, with your brand, barcodes and shelf-ready packaging.</dd></div>
      <div class="rv" style="--i:1"><dt>Seasonal programmes</dt><dd>Orders planned backwards from your selling season, placed before factory holidays and freight peaks.</dd></div>
      <div class="rv"><dt>Price and spec held</dt><dd>A golden sample and written spec for every line, so a reorder is the same product at the agreed price.</dd></div>
      <div class="rv" style="--i:1"><dt>Retailer paperwork</dt><dd>Labelling, test reports, factory audits and the documents your buyers and customs ask for.</dd></div>
      <div class="rv"><dt>Loading you can see</dt><dd>Photos at every stage of loading, a packing list per supplier and the container seal number.</dd></div>
      <div class="rv" style="--i:1"><dt>One invoice for shipping</dt><dd>Freight, insurance and export documents for the whole container in one place.</dd></div>
    </dl>
  </div>
</section>

<section class="wrap" aria-labelledby="faq-h">
  <div class="fq-g"><h2 id="faq-h" class="rv">Wholesale questions</h2><div class="qa">${faqHTML(faq, 'rv')}</div></div>
</section>

<section class="wrfq" id="rfq" aria-labelledby="rfq-h">
  <div class="wrap wrfq-g">
    <div><h2 id="rfq-h">Send your buying list</h2><p class="intro">A spreadsheet link or a list of items, quantities and target prices. We come back with sources, prices and a loading plan.</p></div>
    ${rfq({ id: 'rfq-wh', placeholder: 'e.g. 40 lines of household goods for our stores, list attached, target one 40ft every two months', qty: 'e.g. one 40ft high cube per month' })}
  </div>
</section>`,
  script: `
const $=(id)=>document.getElementById(id);let rows=[['Kitchen storage set',60,40,35,180,14],['Ceramic mugs, 36 per carton',52,40,30,220,16],['Garden hose reels',48,48,40,120,11]];let uid=0;
function draw(){$('cart').innerHTML=rows.map((r,i)=>{const id='r'+(uid++);return '<div class="cr" data-i="'+i+'"><div><label for="'+id+'n">Product</label><input id="'+id+'n" data-k="0" value="'+String(r[0]).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';')+'"></div>'+[['L cm',1],['W cm',2],['H cm',3],['Cartons',4],['kg each',5]].map(([l,k])=>'<div><label for="'+id+k+'">'+l+'</label><input id="'+id+k+'" data-k="'+k+'" type="number" min="0" inputmode="decimal" value="'+r[k]+'"></div>').join('')+'<button type="button" aria-label="Remove '+String(r[0]).replace(/[&<>"]/g,'')+'" data-rm="'+i+'">\\u00d7</button></div>'}).join('');calc();}
function calc(){let v=0,kg=0;for(const r of rows){const n=+r[4]||0;v+=(+r[1]||0)*(+r[2]||0)*(+r[3]||0)/1e6*n;kg+=n*(+r[5]||0)}
  const C=[['20ft',33.2,28,25000],['40ft',67.7,58,26500],['40ft high cube',76.4,68,26500]];
  $('ctr').innerHTML=C.map(([n,full,use,pay])=>{const p=v/use*100,w=kg/pay*100,f=Math.max(p,w);return '<div class="ctr-r"><b>'+n+'</b><div class="bar"><i class="'+(f>100?'full':'ok')+'" style="width:'+Math.min(100,f)+'%"></i></div><span>'+Math.round(f)+'%</span></div>'}).join('');
  const fit=C.find(([,,u,p])=>v<=u&&kg<=p);
  $('sum').innerHTML='<b>'+v.toFixed(1)+' m\\u00b3</b> and <b>'+Math.round(kg).toLocaleString()+' kg</b>. '+(v<15?'Ships as shared space (LCL), or add lines to fill a 20ft.':fit?'Fits a '+fit[0]+'.':'Needs more than one container; we would plan a split.');}
$('cart').addEventListener('input',(e)=>{const inp=e.target,i=+inp.closest('.cr').dataset.i;rows[i][+inp.dataset.k]=inp.dataset.k==='0'?inp.value:+inp.value;calc();});
$('cart').addEventListener('click',(e)=>{const b=e.target.closest('[data-rm]');if(!b)return;rows.splice(+b.dataset.rm,1);if(!rows.length)rows.push(['New product',50,40,30,100,10]);draw();});
$('add').addEventListener('click',()=>{rows.push(['New product',50,40,30,100,10]);draw();const ins=$('cart').querySelectorAll('.cr:last-child input');ins[0].focus();ins[0].select();});
draw();`,
};
