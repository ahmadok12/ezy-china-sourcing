import { rfq, arrow, faqHTML } from '../lib.mjs';
const C = { bg: '#e3e7ea', sf: '#d2d9df', ink: '#0e1b26', soft: '#3d4b57', navy: '#14324a', navyD: '#0c2234', y: '#f2c14e', w: '#ffffff' };
const ph = (w, h, f) => `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true"><rect width="${w}" height="${h}" fill="${f}"/></svg>`;

// Each fit-out and the lines that usually ship in it
const FIT = [
  ['gym', 'Gym and fitness centre', 'gym-equipment.html', ['Power racks, benches and cable stations', 'Selectorised strength machines', 'Treadmills, bikes, rowers and cross-trainers', 'Plates, dumbbells and storage', 'Rubber flooring and platforms', 'Mirrors, lockers and reception desk']],
  ['kitchen', 'Commercial kitchen', 'kitchen-home.html#commercial', ['Ranges, fryers, griddles and combi ovens', 'Reach-in fridges, freezers and cold rooms', 'Stainless prep tables, shelving and sinks', 'Extraction hoods and ducting', 'Dishwashers and wash-up area', 'Smallwares, pans and utensils']],
  ['clinic', 'Clinic or medical facility', 'medical-supplies.html#clinics', ['Examination couches and lights', 'Diagnostic devices and monitors', 'Sterilisation and autoclaves', 'Medical cabinets and trolleys', 'First stock of consumables', 'Waiting room seating']],
  ['homes', 'Prefab and container homes', 'container-homes.html', ['Container or flat-pack modules', 'Windows, doors and insulation', 'Kitchen and bathroom sets', 'Wiring, lighting and plumbing kits', 'Furniture and appliances', 'Site fixings and spare parts']],
  ['hotel', 'Hotel and furniture fit-out', '#hotel', ['Beds, wardrobes and case goods', 'Sofas and lounge seating', 'Lighting and lamps', 'Bathroom fittings and vanities', 'Curtains, carpets and bedding', 'Lobby and restaurant furniture']],
  ['retail', 'Retail or supermarket', '#retail', ['Gondola shelving and end caps', 'Refrigerated display cases', 'Checkout counters', 'Trolleys and baskets', 'Shelf labels, signage and lighting', 'Back-of-store racking']],
  ['salon', 'Salon or spa', '#salon', ['Styling chairs and stations', 'Backwash units', 'Spa beds and pedicure chairs', 'Trolleys, tools and towel warmers', 'Reception desk and retail shelving', 'Mirrors and lighting']],
  ['school', 'School or office', '#school', ['Desks and task chairs', 'Storage, lockers and filing', 'Whiteboards and AV screens', 'Meeting and lab tables', 'Partitions and acoustic panels', 'Lighting']],
  ['solar', 'Solar and power system', '#solar', ['Solar panels', 'Inverters', 'Battery storage', 'Mounting structures', 'Cables, breakers and protection', 'Monitoring and meters']],
  ['warehouse', 'Warehouse and racking', '#warehouse', ['Pallet racking', 'Long-span shelving', 'Mezzanine floors', 'Pallet trucks and stackers', 'Safety barriers and netting', 'Dock levellers and doors']],
];
const MORE = [
  ['hotel', 'Hotels and furniture', 'Bedrooms, lobbies and restaurants furnished to your interior designer’s drawings, room by room, with finish samples approved before production.'],
  ['retail', 'Retail and supermarkets', 'Shelving, refrigerated cases, checkouts and signage for a store opening, sized to your floor plan and labelled by aisle for a fast install.'],
  ['salon', 'Salons and spas', 'Styling chairs, backwash units, spa beds and fittings matched in one colour and finish, ready for a salon to open the week they land.'],
  ['school', 'Schools and offices', 'Desks, chairs, storage, boards and partitions in the quantities your plan calls for, with spares for the rooms that always need one more.'],
  ['solar', 'Solar and power systems', 'Panels, inverters, batteries and mounting matched to your system design, with test reports for each part before it is packed.'],
  ['warehouse', 'Warehouses and racking', 'Pallet racking, shelving, mezzanines and handling equipment sized to your load ratings and building, with layout drawings for the installer.'],
];
const ALT = { hotel: 'Furnished hotel bedroom with bed, lounge chair and lighting', retail: 'Supermarket aisle with new gondola shelving and display fridges', salon: 'Salon with styling chairs, mirrors and backwash units', school: 'Classroom with rows of new desks and chairs', solar: 'Rows of solar panels on mounting frames with an inverter cabinet', warehouse: 'Warehouse aisle lined with tall pallet racking' };
const OWN = [
  ['gym-equipment.html', 'Gyms and fitness centres', 'gym-floor.jpg', 'Commercial gym floor with racks and cardio machines'],
  ['kitchen-home.html#commercial', 'Commercial kitchens', 'kitchen-commercial.jpg', 'Stainless steel commercial kitchen cooking line'],
  ['medical-supplies.html#clinics', 'Clinics and medical', 'medical-clinic.jpg', 'Furnished clinic examination room'],
  ['container-homes.html', 'Prefab and container homes', 'container-interior.jpg', 'Finished interior of a container home'],
];
const faq = [
  ['Can you source a fit-out from one drawing?', 'Yes. Send the floor plan or a list of rooms and what goes in each. We turn it into a bill of quantities, price each line with the right factory, and send it back for you to adjust.'],
  ['Do the items come from one factory?', 'Rarely. A hotel room alone can need a bed maker, an upholsterer, a lighting factory and a bathroom supplier. We buy each line from a specialist and bring them together before shipping.'],
  ['Will it match my local standards?', 'We check voltage, plugs, gas types and the marks your country asks for, such as CE or UL, before ordering, and get the test reports for each item that needs them.'],
  ['Do you install on site?', 'We do not install. We label every carton by room and position, send layout drawings and installation manuals, and can arrange a factory technician to visit for some equipment.'],
];
const list = (k) => FIT.find((f) => f[0] === k);
export default {
  slug: 'complete-equipment', h1: 'Fit out the whole building', crumb: 'Complete equipment sourcing', theme: C.navy, chopFill: C.y, chopInk: C.ink,
  title: 'Complete Equipment Sourcing from China: Turnkey Fit-outs | EzyChinaSourcing',
  desc: 'Complete equipment sourcing from China for gyms, commercial kitchens, clinics, hotels, shops, salons, schools, solar and warehouses. Every line checked and shipped as one project.',
  search: 'Turnkey fit-out sourcing hub: pick a type of building to see what ships in one project, from gyms and kitchens to hotels, supermarkets, solar and warehouses. Navy and signal yellow, set like a bill of quantities.',
  fonts: 'family=Schibsted+Grotesk:wght@400;500;600;700;800',
  service: { name: 'Complete equipment sourcing', type: 'Turnkey fit-out sourcing, consolidation and shipping from China', offers: FIT.map((f) => f[1]) },
  faq,
  css: `
body{--bg:${C.bg};--ink:${C.ink};--soft:${C.soft};--accent:${C.navy};--accent-ink:#fff;--f-display:'Schibsted Grotesk',system-ui,sans-serif;--f-text:'Schibsted Grotesk',system-ui,sans-serif;--w-display:800;--track-display:-.035em;--radius:0;--ft-bg:${C.navyD};--ft-ink:#fff;--ft-accent:${C.y};--btn-hover:${C.ink};--btn-hover-ink:#fff}
section{padding-block:clamp(80px,9vw,140px)}
.eh{display:grid;grid-template-columns:minmax(0,6fr) minmax(0,6fr);background:${C.navy};color:#fff;padding:0}
.eh-t{padding:clamp(48px,7vw,112px) clamp(20px,4vw,56px);display:flex;flex-direction:column;justify-content:center}
.eh h1{font-size:clamp(2.75rem,5.4vw,5.75rem);line-height:.94;color:#fff;max-width:12ch!important}
.eh .lead{margin-top:32px;font-size:clamp(1.125rem,1.5vw,1.375rem);max-width:34ch;color:#e3ebf2}
.eh .acts{margin-top:36px;display:flex;flex-wrap:wrap;gap:14px 26px;align-items:center}
.eh .btn{--btn-bg:${C.y};--btn-ink:${C.ink};--btn-hover:#fff;--btn-hover-ink:${C.ink};min-height:56px}
.eh .tlink{color:#fff}
.eh .pic{min-height:min(76svh,720px)}
.eh .pic .slot-img{object-position:30% 50%}
.pk-g{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,8fr);gap:clamp(32px,5vw,80px)}
.pk h2{font-size:clamp(2.5rem,4.6vw,4.5rem);line-height:.95;max-width:9ch}
.pk .intro{margin-top:18px;max-width:34ch}
.chips{display:flex;flex-wrap:wrap;gap:8px}
.chips label{position:relative}
.chips input{position:absolute;opacity:0;inset:0;cursor:pointer}
.chips span{display:block;padding:11px 16px;background:${C.w};font-weight:600;font-size:.9375rem;transition:background-color 160ms ease,color 160ms ease,transform 140ms var(--ease-out)}
.chips input:checked+span{background:${C.navy};color:#fff}
.chips input:focus-visible+span{outline:3px solid ${C.ink};outline-offset:2px}
.chips label:active span{transform:scale(.97)}
@media (hover:hover){.chips input:not(:checked)+span:hover{background:${C.sf}}}
.sheet{margin-top:24px;background:${C.w};padding:clamp(24px,3vw,40px)}
.sheet .st{font-weight:700;font-size:clamp(1.5rem,2.2vw,2rem);letter-spacing:-.02em}
.sheet ul{list-style:none;padding:0;margin:20px 0 0;display:grid;grid-template-columns:1fr 1fr;gap:0 32px}
.sheet li{padding:12px 0 12px 22px;position:relative;font-size:1.0625rem}
.sheet li::before{content:"";position:absolute;left:0;top:1.15em;width:10px;height:10px;background:${C.y}}
.sheet .acts{margin-top:26px;display:flex;flex-wrap:wrap;gap:14px 26px;align-items:center}
.sheet li{animation:none}
@media (prefers-reduced-motion:no-preference){.sheet.swap li{animation:li 320ms var(--ease-out) both;animation-delay:calc(var(--n)*40ms)}@keyframes li{from{opacity:0;transform:translateY(8px)}}}
.own{background:${C.sf}}
.own h2{font-size:clamp(2.5rem,4.6vw,4.5rem);line-height:.95}
.own-g{margin-top:40px;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}
.own-g a{text-decoration:none;display:block}
.own-g .slot{aspect-ratio:4/5}
.own-g .slot-img{transition:transform 500ms var(--ease-out)}
.own-g b{display:flex;justify-content:space-between;gap:10px;margin-top:14px;font-size:1.1875rem;line-height:1.2}
.own-g b svg{width:20px;height:20px;flex:none;transition:transform 200ms var(--ease-out)}
@media (hover:hover){.own-g a:hover .slot-img{transform:scale(1.03)}.own-g a:hover b svg{transform:translateX(4px)}}
.more h2{font-size:clamp(2.5rem,4.6vw,4.5rem);line-height:.95;max-width:12ch}
.more-g{margin-top:40px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px}
.more-g>div{background:${C.w};scroll-margin-top:24px}
.more-g .mp{aspect-ratio:3/2}
.more-g .mt{padding:24px 26px 30px}
.more-g>div:nth-child(2),.more-g>div:nth-child(6){background:${C.navy};color:#fff}
.more-g>div:nth-child(4){background:${C.y}}
.more-g h3{font-size:1.625rem;line-height:1.05;letter-spacing:-.02em}
.more-g p{margin-top:12px}
.more-g a{display:inline-block;margin-top:16px;font-weight:600}
.more-g>div:nth-child(2) a,.more-g>div:nth-child(6) a{color:#fff}
.flow{background:${C.ink};color:#fff}
.flow-g{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:clamp(32px,5vw,80px);align-items:start}
.flow h2{font-size:clamp(2.5rem,4.6vw,4.5rem);line-height:.95;color:#fff;max-width:9ch}
.flow .pic{margin-top:36px;aspect-ratio:3/2}
.flow dl{display:grid;gap:34px;margin:0}
.flow dt{font-size:1.5rem;font-weight:700;letter-spacing:-.01em;color:${C.y}}
.flow dd{margin:8px 0 0;font-size:1.125rem;color:#d7e0e8;max-width:46ch}
.fq-g{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,8fr);gap:40px}
.fq-g h2{font-size:clamp(2.5rem,4.6vw,4.5rem);line-height:.95}
.qa{display:grid;grid-template-columns:1fr 1fr;gap:36px 48px}
.qa h3{font-size:1.3125rem;line-height:1.2}
.qa p{margin-top:8px}
.erfq{background:${C.navy};color:#fff}
.erfq-g{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,7fr);gap:clamp(32px,5vw,80px)}
.erfq h2{font-size:clamp(2.5rem,4.6vw,4.5rem);line-height:.95;color:#fff;max-width:8ch}
.erfq .intro{margin-top:18px;max-width:34ch;color:#e3ebf2}
.erfq .rfq{--accent:${C.y};--accent-ink:${C.ink};--btn-hover:#fff;--btn-hover-ink:${C.ink};--focus:${C.y}}
.erfq .rfq-done{background:#fff;color:${C.ink}}
@media (max-width:1000px){.own-g{grid-template-columns:1fr 1fr}.more-g{grid-template-columns:1fr 1fr}}
@media (max-width:900px){.eh,.pk-g,.flow-g,.fq-g,.erfq-g{grid-template-columns:1fr}.eh .pic{min-height:0;aspect-ratio:4/3}.qa{grid-template-columns:1fr}}
@media (max-width:640px){.more-g,.sheet ul{grid-template-columns:1fr}.own-g{gap:24px 12px}.own-g b{font-size:1rem}}`,
  body: `
<section class="eh" aria-labelledby="h1">
  <div class="eh-t">
    <h1 id="h1" class="rv">Fit out the whole building</h1>
    <p class="lead rv" style="--i:1">Gyms, kitchens, clinics, hotels, shops and homes. We buy each part from the factory that makes it best, check it, and ship everything as one project to your site.</p>
    <div class="acts rv" style="--i:2"><a class="btn" href="#rfq">Send my floor plan ${arrow}</a><a class="tlink" href="#list">See what ships</a></div>
  </div>
  <div class="pic slot" data-img="assets/img/equip-hero.jpg" data-alt="Newly fitted restaurant and lobby with wrapped pallets of furniture by the door">${ph(600, 600, C.navyD)}</div>
</section>

<section class="wrap pk" id="list" aria-labelledby="pk-h">
  <div class="pk-g">
    <div><h2 id="pk-h" class="rv">What ships in one project</h2><p class="intro rv" style="--i:1">Choose the kind of building. These are the lines a typical project of that kind includes; yours is built from your own drawings.</p></div>
    <div>
      <fieldset class="chips rv" style="border:0;padding:0;margin:0"><legend class="vh">Kind of building</legend>${FIT.map((f, i) => `<label><input type="radio" name="fit" value="${f[0]}"${i ? '' : ' checked'}><span>${f[1]}</span></label>`).join('')}</fieldset>
      <div class="sheet rv" id="sheet" aria-live="polite"><p class="st">${list('gym')[1]}</p><ul>${list('gym')[3].map((x, n) => `<li style="--n:${n}">${x}</li>`).join('')}</ul><div class="acts"><a class="btn" href="quote.html?item=${encodeURIComponent('Gym and fitness centres')}">Quote this fit-out ${arrow}</a><a class="tlink" href="gym-equipment.html">Read the full guide</a></div></div>
    </div>
  </div>
</section>

<section class="own" aria-labelledby="own-h">
  <div class="wrap">
    <h2 id="own-h" class="rv">Fit-outs with their own guide</h2>
    <div class="own-g">${OWN.map(([h, n, img, alt], i) => `<a class="rv" style="--i:${i}" href="${h}"><div class="slot" data-img="assets/img/${img}" data-alt="${alt}">${ph(400, 500, C.navy)}</div><b>${n}${arrow}</b></a>`).join('')}</div>
  </div>
</section>

<section class="wrap more" aria-labelledby="more-h">
  <h2 id="more-h" class="rv">More buildings we equip</h2>
  <div class="more-g">${MORE.map(([id, n, t], i) => `<div id="${id}" class="rv" style="--i:${i % 3}"><div class="mp slot" data-img="assets/img/equip-${id}.jpg" data-alt="${ALT[id]}">${ph(600, 400, [C.sf, C.navyD, C.sf, '#d9a93a', C.sf, C.navyD][i])}</div><div class="mt"><h3>${n}</h3><p>${t}</p><a href="quote.html?item=${encodeURIComponent(list(id)[1].replace('Hotel and furniture fit-out', 'Hotel and furniture fit-outs').replace('Retail or supermarket', 'Retail and supermarket fit-outs').replace('Salon or spa', 'Salons and spas').replace('School or office', 'Schools and offices').replace('Solar and power system', 'Solar and power systems'))}">Get a quote</a></div></div>`).join('')}</div>
</section>

<section class="flow" aria-labelledby="flow-h">
  <div class="wrap flow-g">
    <div><h2 id="flow-h" class="rv">One project, many factories</h2><div class="pic slot rv" style="--i:1" data-img="assets/img/home-port.jpg" data-alt="Container port with cranes loading ships">${ph(600, 400, C.navy)}</div></div>
    <dl>
      <div class="rv"><dt>Drawings into quantities</dt><dd>Your floor plan or room list becomes a bill of quantities: every item, size, finish and count, priced line by line.</dd></div>
      <div class="rv" style="--i:1"><dt>A specialist for each line</dt><dd>Seating from a seating factory, refrigeration from a refrigeration maker. You see the factory and the price for each.</dd></div>
      <div class="rv" style="--i:2"><dt>Checked and labelled by room</dt><dd>Each line is inspected before it leaves its factory, then labelled with the room and position it goes to.</dd></div>
      <div class="rv" style="--i:3"><dt>Consolidated and shipped</dt><dd>Everything meets at one warehouse and is loaded to a plan, so the first things your installer needs come out first.</dd></div>
    </dl>
  </div>
</section>

<section class="wrap" aria-labelledby="faq-h">
  <div class="fq-g"><h2 id="faq-h" class="rv">Fit-out questions</h2><div class="qa">${faqHTML(faq, 'rv')}</div></div>
</section>

<section class="erfq" id="rfq" aria-labelledby="rfq-h">
  <div class="wrap erfq-g">
    <div><h2 id="rfq-h">Send the plan</h2><p class="intro">A floor plan, a room list or a supplier quote you want to beat. We reply within one working day with questions and a first bill of quantities.</p></div>
    ${rfq({ id: 'rfq-eq', placeholder: 'e.g. 40-room hotel, drawings attached, opening next autumn', qty: 'e.g. 40 rooms, or one 1,200 m² store' })}
  </div>
</section>`,
  script: `
const FIT=${JSON.stringify(FIT)};const QN={gym:'Gym and fitness centres',kitchen:'Commercial kitchens',clinic:'Clinics and medical facilities',homes:'Prefab and container homes',hotel:'Hotel and furniture fit-outs',retail:'Retail and supermarket fit-outs',salon:'Salons and spas',school:'Schools and offices',solar:'Solar and power systems',warehouse:'Warehouses and racking'};
const sh=document.getElementById('sheet'),ar=sh.querySelector('.acts').innerHTML.match(/<svg[\\s\\S]*?<\\/svg>/)[0];
document.querySelector('.chips').addEventListener('change',(e)=>{const f=FIT.find((x)=>x[0]===e.target.value);if(!f)return;
  const guide=f[2].startsWith('#')?'<a class="tlink" href="'+f[2]+'">Read more below</a>':'<a class="tlink" href="'+f[2]+'">Read the full guide</a>';
  sh.classList.remove('swap');void sh.offsetWidth;sh.classList.add('swap');
  sh.innerHTML='<p class="st">'+f[1]+'</p><ul>'+f[3].map((x,n)=>'<li style="--n:'+n+'">'+x+'</li>').join('')+'</ul><div class="acts"><a class="btn" href="quote.html?item='+encodeURIComponent(QN[f[0]])+'">Quote this fit-out '+ar+'</a>'+guide+'</div>';});`,
};
