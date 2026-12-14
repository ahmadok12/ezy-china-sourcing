import { rfq, arrow, faqHTML } from '../lib.mjs';
const C = { y: '#ffd400', k: '#0b0b0b', w: '#ffffff', r: '#e4002b', g: '#2a2a2a' };
const rack = `<svg viewBox="0 0 520 600" aria-hidden="true"><g transform="rotate(5 260 300)">
<rect x="90" y="20" width="26" height="560" fill="${C.k}"/><rect x="380" y="20" width="26" height="560" fill="${C.k}"/><rect x="90" y="20" width="316" height="26" fill="${C.k}"/>
${Array.from({length:20},(_,i)=>`<circle cx="103" cy="${80+i*24}" r="4" fill="${C.y}"/><circle cx="393" cy="${80+i*24}" r="4" fill="${C.y}"/>`).join('')}
<rect x="60" y="560" width="376" height="26" fill="${C.k}"/>
<rect x="-20" y="250" width="540" height="12" fill="#9a9a9a"/>
<rect x="10" y="150" width="34" height="210" rx="4" fill="${C.k}"/><rect x="46" y="175" width="22" height="160" rx="3" fill="${C.r}"/>
<rect x="452" y="150" width="34" height="210" rx="4" fill="${C.k}"/><rect x="428" y="175" width="22" height="160" rx="3" fill="${C.r}"/>
<rect x="160" y="440" width="180" height="34" fill="${C.k}"/><rect x="180" y="474" width="14" height="80" fill="${C.k}"/><rect x="306" y="474" width="14" height="80" fill="${C.k}"/></g></svg>`;
const kit = [
  ['Strength', 'Power racks, half racks, Smith machines, benches, plate-loaded and pin-loaded machines.'],
  ['Cardio', 'Commercial treadmills, bikes, ellipticals, rowers, stair climbers and air bikes.'],
  ['Free weights', 'Dumbbells, barbells, bumper and iron plates, kettlebells, all weight-checked.'],
  ['Flooring', 'Rubber tiles and rolls, platforms, turf lanes, cut to your floor plan.'],
  ['Functional', 'Rigs, sleds, wall balls, plyo boxes, battle ropes and storage.'],
  ['Your brand', 'Your logo on upholstery, plates and frames, in your colours.'],
];
const faq = [
  ['Is Chinese gym equipment commercial grade?', 'It can be, and much of the equipment sold under well-known brands is made in China. We only use factories that make commercial lines and check steel gauge, welds and cables on your order.'],
  ['Will it run on my power supply?', 'Yes. Treadmills and powered cardio are built for your voltage and frequency, with your plug, and come with the certificates your market needs.'],
  ['Who installs it?', 'Every piece ships with assembly drawings, and we label boxes by zone. Most clients use a local fitter; we can send a technician for large projects.'],
  ['What about warranty and spare parts?', 'Warranty terms are agreed with the factory in the contract. We ship a spare parts kit with the order and handle claims with the factory for you.'],
];
const types = { hotel: 'Hotel or residential', club: 'Commercial club', box: 'Strength or CrossFit box', school: 'School, team or police' };
export default {
  slug: 'gym-equipment', h1: 'Build the whole gym', crumb: 'Complete gym fit-outs', theme: C.y, chopFill: C.r, chopInk: '#fff',
  title: 'Commercial Gym Equipment from China, Complete Fit-Outs | EzyChinaSourcing',
  desc: 'Complete commercial gym packages from China: strength, cardio, free weights and flooring, sourced from vetted factories, inspected and shipped in one container.',
  search: 'Gym fit-out page with a gym builder: enter floor area and gym type to get an equipment list and the containers it needs. Loud poster look in safety yellow and black with heavy condensed type.',
  fonts: 'family=Anton&family=Archivo:wght@400;500;600;700',
  service: { name: 'Complete gym equipment fit-outs', type: 'Commercial gym equipment sourcing, inspection and shipping', offers: kit.map((k) => k[0]) },
  faq,
  css: `
body{--bg:${C.y};--ink:${C.k};--soft:#2b2b2b;--accent:${C.k};--accent-ink:${C.y};--f-display:'Anton',Impact,sans-serif;--f-text:'Archivo',system-ui,sans-serif;--w-display:400;--track-display:-.005em;--radius:0;--ft-bg:${C.k};--ft-ink:${C.y};--ft-accent:${C.w};--btn-hover:${C.r};--btn-hover-ink:#fff;--sel-bg:${C.k};--sel-ink:${C.y}}
h1,h2,h3{text-transform:uppercase;line-height:.88}
.gh{position:relative;overflow:hidden;padding-bottom:clamp(40px,5vw,72px)}
.gh h1{font-size:clamp(4.5rem,14.5vw,15rem);line-height:.84;letter-spacing:-.01em;position:relative;z-index:1;max-width:8ch;margin-top:clamp(8px,2vw,24px)}
.gh .art{position:absolute;right:clamp(0px,3vw,60px);top:clamp(10px,2vw,30px);width:min(38vw,520px);aspect-ratio:520/600;z-index:0;pointer-events:none}
.gh-b{display:grid;grid-template-columns:minmax(0,1fr);max-width:min(58%,640px);gap:28px;margin-top:clamp(28px,3vw,44px);position:relative;z-index:3}
.gh .lead{font-size:clamp(1.25rem,1.7vw,1.625rem);font-weight:500;line-height:1.3;max-width:30ch}
.gh .acts{display:flex;flex-wrap:wrap;gap:14px 26px;align-items:center;align-self:end}
.gh .btn{min-height:60px;font-size:1.0625rem;padding:0 1.8em}
section{padding-block:clamp(80px,9vw,140px)}
.inc{background:${C.k};color:${C.y}}
.inc h2{font-size:clamp(3rem,8vw,8rem);color:${C.y};max-width:12ch}
.inc-l{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:48px 40px;margin-top:64px}
.inc-l h3{font-size:clamp(2.25rem,4vw,3.75rem);color:${C.w}}
.inc-l p{margin-top:12px;color:#f2f2f2;max-width:32ch}
.inc .ph{margin-top:64px;aspect-ratio:21/8;overflow:hidden}
.bld-g{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:clamp(32px,5vw,80px)}
.bld h2{font-size:clamp(2.75rem,5.4vw,5.5rem);max-width:7ch}
.bld .intro{font-size:1.125rem;max-width:34ch;margin-top:20px}
.ctl{display:grid;gap:22px;margin-top:36px}
.ctl label,.ctl legend{display:block;font-weight:700;margin-bottom:8px}
.ar{display:flex;justify-content:space-between;align-items:baseline;gap:16px}.ar label{margin:0}.ctl output{font-family:var(--f-display);font-size:2.5rem;display:block;line-height:1}
input[type=range]{width:100%;accent-color:${C.k};height:44px}
.seg{display:flex;flex-wrap:wrap;gap:6px;border:0;padding:0;margin:0}
.seg label{position:relative;margin:0}
.seg input{position:absolute;inset:0;opacity:0;cursor:pointer}
.seg span{display:inline-flex;min-height:44px;align-items:center;padding:0 14px;background:${C.w};font-weight:600;font-size:.9375rem;transition:transform 140ms var(--ease-out),background-color 160ms ease}
.seg input:checked+span{background:${C.k};color:${C.y}}
.seg input:focus-visible+span{outline:3px solid ${C.r};outline-offset:2px}
.seg label:active span{transform:scale(.97)}
.sheet{background:${C.w};padding:clamp(22px,3vw,40px)}
.sheet-top{display:flex;flex-wrap:wrap;justify-content:space-between;gap:16px;align-items:end}
.sheet .big{font-family:var(--f-display);font-size:clamp(3rem,6vw,5.5rem);line-height:.85}
.sheet .cn{background:${C.r};color:#fff;padding:10px 14px;font-weight:700}
.eq{margin-top:24px;columns:2;column-gap:32px}
.eq li{display:flex;justify-content:space-between;gap:12px;padding:9px 0;break-inside:avoid;font-size:1rem}
.eq li b{font-variant-numeric:tabular-nums}
.eq li:nth-child(odd){background:none}
.sheet small{display:block;margin-top:18px;font-size:.875rem;color:#333}
.qc{background:${C.r};color:#fff}
.qc-g{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:clamp(32px,5vw,80px);align-items:start}
.qc h2{font-size:clamp(2.75rem,5.4vw,5.5rem);color:#fff}
.qc ul{display:grid;gap:26px}
.qc li b{display:block;font-family:var(--f-display);font-weight:400;text-transform:uppercase;font-size:clamp(1.75rem,2.6vw,2.5rem);line-height:1}
.qc li span{display:block;margin-top:6px;max-width:50ch}
.qc .ph{aspect-ratio:4/5;overflow:hidden;margin-top:36px;max-width:420px}
.fq-g{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,8fr);gap:40px}
.fq h2{font-size:clamp(3rem,6vw,6rem)}
.qa{display:grid;grid-template-columns:1fr 1fr;gap:40px 48px}
.qa h3{font-size:clamp(1.5rem,2.2vw,2rem);line-height:.95}
.qa p{margin-top:10px}
.grfq{background:${C.k};color:#fff}
.grfq-g{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,7fr);gap:clamp(32px,5vw,80px)}
.grfq h2{font-size:clamp(3rem,7vw,7rem);color:${C.y}}
.grfq .intro{margin-top:20px;max-width:34ch}
.grfq .rfq{--accent:${C.y};--accent-ink:${C.k};--btn-hover:#fff;--btn-hover-ink:${C.k};--focus:${C.y}}
.grfq .rfq-done{background:${C.y};color:${C.k}}
.ft{--f-display:'Anton',Impact,sans-serif}
.ft-name{text-transform:uppercase;letter-spacing:0;line-height:.85}
@media (max-width:900px){
  .gh .art{position:relative;right:auto;top:auto;width:62%;margin:8px 0 0 auto;display:block}
.gh-b{max-width:none}
  .gh-b,.bld-g,.qc-g,.fq-g,.grfq-g{grid-template-columns:1fr}
  .inc-l{grid-template-columns:1fr 1fr}.qa{grid-template-columns:1fr}
}
@media (max-width:640px){.inc-l{grid-template-columns:1fr}.eq{columns:1}.gh h1{font-size:18.5vw}}`,
  body: `
<section class="gh wrap" style="padding-top:0" aria-labelledby="h1">
  <h1 id="h1"><span class="mask"><span>Build the</span></span><span class="mask" style="--i:1"><span>whole gym</span></span></h1>
  <div class="art slot" data-img="assets/img/gym-hero.png" data-alt="Black power rack with a loaded barbell">${rack}</div>
  <div class="gh-b">
    <p class="lead rv" style="--i:2">Racks, cardio, weights and flooring for a hotel, club or box, bought from commercial factories, checked weld by weld and shipped as one order.</p>
    <div class="acts rv" style="--i:3"><a class="btn" href="#builder">Plan my gym ${arrow}</a><a class="tlink" href="#rfq">Send a floor plan</a></div>
  </div>
</section>

<section class="inc" aria-labelledby="inc-h">
  <div class="wrap">
    <h2 id="inc-h" class="rv">Everything, in one shipment</h2>
    <div class="inc-l">${kit.map(([h, p], i) => `<div class="rv" style="--i:${i % 3}"><h3>${h}</h3><p>${p}</p></div>`).join('')}</div>
    <div class="ph slot rv" data-img="assets/img/gym-floor.jpg" data-alt="Top-down view of a fully fitted gym"><svg viewBox="0 0 1050 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="1050" height="400" fill="#1d1d1d"/>${Array.from({length:7},(_,i)=>`<rect x="${40+i*70}" y="40" width="46" height="110" fill="#3a3a3a"/><rect x="${48+i*70}" y="48" width="30" height="70" fill="#111"/>`).join('')}${Array.from({length:3},(_,i)=>`<rect x="${560+i*150}" y="30" width="110" height="140" fill="none" stroke="${C.y}" stroke-width="10"/><rect x="${545+i*150}" y="95" width="140" height="8" fill="#999"/>`).join('')}<rect x="40" y="230" width="460" height="18" fill="#3a3a3a"/>${Array.from({length:10},(_,i)=>`<rect x="${50+i*44}" y="214" width="26" height="14" fill="#555"/>`).join('')}<rect x="560" y="230" width="450" height="130" fill="${C.y}"/><rect x="580" y="250" width="410" height="90" fill="#1d1d1d"/><rect x="40" y="290" width="200" height="70" fill="#2c2c2c"/><rect x="270" y="290" width="200" height="70" fill="#2c2c2c"/></svg></div>
  </div>
</section>

<section class="wrap bld" id="builder" aria-labelledby="bld-h">
  <div class="bld-g">
    <div>
      <h2 id="bld-h">Plan your gym</h2>
      <p class="intro">Set the floor area and the kind of gym. You get a starting equipment list and how many containers it fills. We refine it with your floor plan.</p>
      <div class="ctl">
        <div><div class="ar"><label for="g-a">Training floor area</label><output id="g-ao" for="g-a">200 m²</output></div><input type="range" id="g-a" min="40" max="1500" step="10" value="200" aria-describedby="g-ao"></div>
        <fieldset class="seg"><legend>Kind of gym</legend>${Object.entries(types).map(([k, v], i) => `<label><input type="radio" name="gt" value="${k}"${i === 1 ? ' checked' : ''}><span>${v}</span></label>`).join('')}</fieldset>
      </div>
    </div>
    <div class="sheet" aria-live="polite">
      <div class="sheet-top"><div><p class="big num" id="g-n">0</p><p>pieces of equipment</p></div><p class="cn" id="g-c"></p></div>
      <ul class="eq" id="g-l"></ul>
      <small>A starting list from typical layouts, not a final spec. Your quote is based on your floor plan, ceiling height and budget.</small>
    </div>
  </div>
</section>

<section class="qc" aria-labelledby="qc-h">
  <div class="wrap qc-g">
    <div><h2 id="qc-h" class="rv">Checked weld by weld</h2><div class="ph slot rv" data-img="assets/img/gym-welding.jpg" data-alt="Welder joining a steel frame in a fitness equipment factory"><svg viewBox="0 0 400 500" aria-hidden="true"><rect width="400" height="500" fill="#1d1d1d"/><rect x="60" y="60" width="30" height="400" fill="#555"/><rect x="60" y="230" width="300" height="30" fill="#555"/><circle cx="90" cy="245" r="26" fill="${C.y}"/>${Array.from({length:14},(_,i)=>`<rect x="${90+Math.cos(i)*90}" y="${245+Math.sin(i*1.7)*80}" width="6" height="6" fill="${C.y}"/>`).join('')}</svg></div></div>
    <ul>
      <li class="rv"><b>Steel and welds</b><span>Tube gauge measured, welds checked for full penetration, frames checked for square and paint coverage.</span></li>
      <li class="rv"><b>Cables and pulleys</b><span>Cable diameter, crimps and pulley bearings checked on every selectorised machine.</span></li>
      <li class="rv"><b>Plates and dumbbells</b><span>Weights checked on calibrated scales against the stated tolerance, before and after packing.</span></li>
      <li class="rv"><b>Cardio run test</b><span>Treadmills and bikes powered up and run at full speed and incline with your voltage.</span></li>
      <li class="rv"><b>Upholstery and finish</b><span>Stitching, foam density, colour match to your sample and your logo position.</span></li>
    </ul>
  </div>
</section>

<section class="wrap fq" aria-labelledby="faq-h">
  <div class="fq-g"><div><h2 id="faq-h" class="rv">Gym questions</h2><figure class="side-ph slot rv" data-img="assets/img/gym-plates.jpg" data-alt="Stack of black bumper plates with a yellow plate on top, on a pallet"><svg viewBox="0 0 4 3" aria-hidden="true"><rect width="4" height="3" fill="#ccc"/></svg></figure></div><div class="qa">${faqHTML(faq, 'rv')}</div></div>
</section>

<section class="grfq" id="rfq" aria-labelledby="rfq-h">
  <div class="wrap grfq-g">
    <div><h2 id="rfq-h">Send the floor plan</h2><p class="intro">A sketch with measurements is enough. We send back a layout, an equipment list and a delivered price.</p></div>
    ${rfq({ id: 'rfq-gym', placeholder: 'e.g. 350 m² hotel gym in Dubai, 3 m ceiling, mostly cardio plus a strength corner, opening in May', qty: 'Floor area, or number of stations' })}
  </div>
</section>`,
  script: `
const $=(id)=>document.getElementById(id);
const V={Treadmills:1.6,'Upright and spin bikes':.6,Ellipticals:1.4,Rowers:.5,'Stair climbers':1.8,'Air bikes':.6,'Pin-loaded machines':2,'Power racks':1.2,'Adjustable benches':.4,'Cable crossover':2.2,'Dumbbell racks with dumbbells':1,'Olympic barbells':.05,'Functional rig':2.5,'Multi-gym':2.2};
const W={'Dumbbell racks with dumbbells':900,Treadmills:180,'Pin-loaded machines':250,'Power racks':180,'Cable crossover':350,'Multi-gym':300};
function plan(a,t){const r=(x)=>Math.max(0,Math.round(x));
  if(t==='hotel')return{Treadmills:r(a/25)||1,'Upright and spin bikes':r(a/40)||1,Ellipticals:r(a/50),Rowers:a>40?1:0,'Multi-gym':1,'Adjustable benches':r(a/60)||1,'Dumbbell racks with dumbbells':1};
  if(t==='club')return{Treadmills:r(a/30),'Upright and spin bikes':r(a/50),Ellipticals:r(a/60),Rowers:r(a/80),'Stair climbers':r(a/150),'Pin-loaded machines':r(a/25),'Power racks':r(a/80),'Adjustable benches':r(a/50),'Cable crossover':r(a/200),'Dumbbell racks with dumbbells':Math.ceil(a/300)};
  if(t==='box')return{'Functional rig':Math.ceil(a/250),'Power racks':r(a/30),'Olympic barbells':r(a/30)+2,'Adjustable benches':r(a/40),Rowers:r(a/60),'Air bikes':r(a/60),'Dumbbell racks with dumbbells':Math.ceil(a/400)};
  return{'Power racks':r(a/40),'Olympic barbells':r(a/40)+2,'Adjustable benches':r(a/45),'Pin-loaded machines':r(a/60),Treadmills:r(a/60),Rowers:r(a/80),'Air bikes':r(a/80),'Dumbbell racks with dumbbells':Math.ceil(a/350)};}
function run(){const a=+$('g-a').value,t=document.querySelector('[name=gt]:checked').value;$('g-ao').textContent=a.toLocaleString()+' m\\u00b2';
  const p=plan(a,t);let n=0,cbm=0,kg=0;const rows=[];
  for(const [k,v] of Object.entries(p)){if(!v)continue;n+=v;cbm+=v*(V[k]||1);kg+=v*(W[k]||60);rows.push('<li><span>'+k+'</span><b>'+v+'</b></li>')}
  const plates=t==='box'||t==='school'?(p['Power racks']||0)*200:(p['Power racks']||0)*160;
  if(plates){rows.push('<li><span>Bumper and iron plates</span><b>'+plates.toLocaleString()+' kg</b></li>');kg+=plates;cbm+=plates/900}
  rows.push('<li><span>Rubber flooring</span><b>'+a.toLocaleString()+' m\\u00b2</b></li>');cbm+=a*.026;kg+=a*17;
  const c=Math.max(cbm/65,kg/24000);$('g-n').textContent=n;
  $('g-c').textContent=c<.45?'About half a container, shipped as shared space':c<=1?'Fits one 40ft high cube':'About '+Math.ceil(c)+' x 40ft high cube containers';
  $('g-l').innerHTML=rows.join('');}
$('g-a').addEventListener('input',run);document.querySelectorAll('[name=gt]').forEach(i=>i.addEventListener('change',run));run();`,
};
