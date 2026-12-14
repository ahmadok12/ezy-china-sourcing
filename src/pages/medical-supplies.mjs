import { rfq, arrow, faqHTML } from '../lib.mjs';
const C = { bg: '#fbfcfc', ink: '#13201f', teal: '#0f7c86', tealD: '#0a5a61', pale: '#e6f0f0', soft: '#3d4c4b', red: '#d6332b' };
const tray = `<svg viewBox="0 0 640 480" aria-hidden="true"><rect width="640" height="480" fill="${C.pale}"/>
<rect x="40" y="60" width="250" height="160" rx="6" fill="#fff"/><rect x="40" y="60" width="250" height="34" rx="6" fill="${C.teal}"/>${[0,1,2,3].map(i=>`<rect x="${60+i*56}" y="110" width="40" height="90" rx="4" fill="#dce9ea"/>`).join('')}
<g transform="translate(330 70)"><rect width="260" height="26" rx="13" fill="#fff"/><rect x="0" width="190" height="26" rx="13" fill="#cfe3e5"/><rect x="190" y="6" width="50" height="14" fill="${C.teal}"/><rect x="240" y="10" width="40" height="6" fill="#98a5a5"/></g>
<g transform="translate(330 120)"><rect width="260" height="26" rx="13" fill="#fff"/><rect x="0" width="150" height="26" rx="13" fill="#cfe3e5"/><rect x="150" y="6" width="60" height="14" fill="${C.ink}"/></g>
<path d="M360 200c40-30 120-30 160 0v120c-40 30-120 30-160 0Z" fill="#7cc4ce"/><path d="M380 210c20-10 100-10 120 0" stroke="#fff" stroke-width="6" fill="none"/>
<rect x="60" y="260" width="200" height="170" rx="8" fill="#fff"/><rect x="140" y="300" width="40" height="100" fill="${C.red}"/><rect x="110" y="330" width="100" height="40" fill="${C.red}"/>
<g transform="translate(300 360)">${[0,1,2,3,4].map(i=>`<rect x="${i*62}" y="0" width="52" height="80" rx="4" fill="${i%2?'#fff':'#d4e6e8'}"/>`).join('')}</g></svg>`;
const products = [
  ['Gloves and PPE', 'Nitrile and latex exam gloves, surgical masks, gowns, caps, shoe covers'],
  ['Disposables', 'Syringes, needles, IV sets, catheters, specimen containers, sterile drapes'],
  ['Wound care', 'Gauze, bandages, dressings, plasters, cotton products'],
  ['Diagnostics', 'Thermometers, blood pressure monitors, pulse oximeters, glucose meters, rapid tests'],
  ['Hospital furniture', 'Beds, examination couches, trolleys, wheelchairs, cabinets'],
  ['Equipment', 'Patient monitors, autoclaves, suction units, ultrasound and lab equipment'],
];
const types = { ppe: 'Gloves, masks and PPE', disp: 'Sterile disposables', diag: 'Diagnostic devices', furn: 'Hospital furniture' };
const docs = {
  all: [['ISO 13485 certificate', 'The factory’s medical quality system, checked against the certification body’s own register.'], ['Business licence and medical production permit', 'Chinese permits that show the factory may make this device class.']],
  ppe: [['Test reports to EN 455 or ASTM D6319', 'Glove barrier and strength tests; masks to EN 14683 or ASTM F2100.']],
  disp: [['Sterilisation validation', 'Ethylene oxide (ISO 11135) or radiation (ISO 11137) records for the batch.'], ['Biocompatibility (ISO 10993)', 'For anything that touches tissue or blood.']],
  diag: [['Accuracy and safety reports', 'IEC 60601 electrical safety and the device’s clinical accuracy tests.']],
  furn: [['Load and safety tests', 'IEC 60601-2-52 for powered beds; weight-rating tests for furniture.']],
  m: {
    us: ['United States', [['FDA establishment registration', 'The factory must be registered and the device listed with the FDA.'], ['510(k) clearance or exemption', 'Checked against the FDA database for this exact product code.']]],
    eu: ['European Union', [['CE under the MDR', 'Class I self-declared; class IIa and above need a notified body certificate, checked on its public register.'], ['EU authorised representative', 'Named on the label for any manufacturer outside the EU.']]],
    uk: ['United Kingdom', [['MHRA registration', 'Device registered by a UK Responsible Person.'], ['UKCA or CE', 'CE is still accepted in Great Britain for now.']]],
    sa: ['Saudi Arabia', [['SFDA MDMA', 'Marketing authorisation via the Saudi FDA, using a local authorised representative.']]],
    ae: ['United Arab Emirates', [['MOHAP registration', 'Product and manufacturer registration with the health ministry.']]],
    au: ['Australia', [['ARTG inclusion', 'Listed on the TGA register by an Australian sponsor.']]],
  },
};
const faq = [
  ['How do you check a certificate is real?', 'We look it up at the source: the notified body’s public register for CE, the FDA databases for registrations and clearances, and the certification body for ISO 13485. A PDF from the factory is never enough on its own.'],
  ['Who registers the product in my country?', 'You or your local representative, because registration is tied to the importer. We collect the factory documents your regulator asks for and get the labelling right on the goods.'],
  ['Can you handle sterile products?', 'Yes. We work only with factories that sterilise in-house or with a validated partner, and we check sterilisation records and expiry dates on every batch.'],
  ['Do you supply complete clinics?', 'Yes. Send the rooms and services you plan to offer, and we put together a full equipment list, quote it and ship it as one project.'],
];
export default {
  slug: 'medical-supplies', h1: 'Medical supplies, papers first', crumb: 'Medical supplies', theme: C.teal, chopFill: C.red, chopInk: '#fff',
  title: 'Medical Supplies Sourcing Agent in China: PPE, Devices, Clinics | EzyChinaSourcing',
  desc: 'Source medical consumables, devices and hospital furniture from ISO 13485 factories in China. We verify CE, FDA and other documents and fit out complete clinics.',
  search: 'Medical supplies sourcing page with a document checklist: choose a product type and a market to see the certificates and registrations to check. Clean clinical look in white and graphite with teal, plus a clinic fit-out section.',
  fonts: 'family=IBM+Plex+Sans:wght@400;500;600',
  service: { name: 'Medical supplies sourcing', type: 'Medical consumables, devices and clinic equipment sourcing with document verification', offers: products.map((p) => p[0]).concat('Clinic and pharmacy fit-outs') },
  faq,
  css: `
body{--bg:${C.bg};--ink:${C.ink};--soft:${C.soft};--accent:${C.teal};--accent-ink:#fff;--f-display:'IBM Plex Sans',system-ui,sans-serif;--f-text:'IBM Plex Sans',system-ui,sans-serif;--w-display:600;--track-display:-.03em;--radius:6px;--radius-img:6px;--ft-bg:${C.tealD};--ft-ink:#fff;--ft-accent:#fff}
.mh{display:grid;grid-template-columns:minmax(0,6fr) minmax(0,5fr);gap:clamp(32px,5vw,80px);align-items:center;padding-block:clamp(32px,5vw,72px) clamp(64px,7vw,104px)}
.mh h1{font-size:clamp(2.75rem,5.6vw,5.5rem);line-height:.98;max-width:10ch}
.mh .lead{font-size:clamp(1.125rem,1.4vw,1.3125rem);line-height:1.5;max-width:42ch;margin-top:24px}
.mh .acts{display:flex;flex-wrap:wrap;gap:14px 26px;align-items:center;margin-top:32px}
.mh .art{aspect-ratio:4/3;border-radius:6px;overflow:hidden}
.ver{background:${C.pale}}
.ver-g{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(20px,2.5vw,40px)}
.ver h2{grid-column:1/-1;font-size:clamp(2rem,3.6vw,3.25rem);max-width:20ch}
.ver h3{font-size:1.25rem;letter-spacing:-.01em}
.ver p{margin-top:8px}
.ver .tick{width:36px;height:36px;margin-bottom:16px}
section{padding-block:clamp(80px,9vw,140px)}
.pt{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,8fr);gap:clamp(32px,5vw,80px)}
.pt h2{font-size:clamp(2rem,3.6vw,3.25rem)}
.pt .intro{margin-top:18px;max-width:34ch}
table.pl{width:100%;border-collapse:collapse}
.pl th{text-align:left;font-size:.9375rem;padding:0 16px 12px 0;border-bottom:2px solid ${C.ink}}
.pl td{padding:16px 16px 16px 0;border-bottom:1px solid #d5e0e0;vertical-align:top}
.pl td:first-child{font-weight:600;font-size:1.125rem;width:32%}
.chk{background:${C.ink};color:#fff}
.chk-g{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,8fr);gap:clamp(32px,5vw,80px)}
.chk h2{font-size:clamp(2rem,3.6vw,3.25rem);color:#fff;max-width:11ch}
.chk .intro{margin-top:18px;max-width:36ch;color:#c5d2d1}
.sel{display:grid;grid-template-columns:1fr 1fr;gap:18px}
.sel label{display:block;font-weight:600;margin-bottom:6px}
.sel select{width:100%;min-height:50px;border:0;border-radius:6px;padding:10px 12px;font-size:1rem;background:#fff;color:${C.ink}}
.doc{margin-top:30px;background:#fff;color:${C.ink};border-radius:6px;padding:clamp(20px,3vw,36px)}
.doc h3{font-size:1.375rem}
.doc ol{margin-top:14px;counter-reset:d}
.doc li{display:grid;grid-template-columns:28px 1fr;gap:14px;padding:12px 0}
.doc li::before{content:"";width:22px;height:22px;border-radius:4px;border:2px solid ${C.teal};margin-top:2px}
.doc li b{display:block}
.doc li span{display:block;color:var(--soft);font-size:.9375rem;margin-top:2px}
.doc .who{margin-top:16px;font-size:.9375rem;background:${C.pale};padding:12px 14px;border-radius:6px}
.chk small{display:block;margin-top:16px;color:#a9b8b7;font-size:.875rem}
.cl-g{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:clamp(32px,5vw,80px);align-items:center}
.cl h2{font-size:clamp(2rem,3.6vw,3.25rem);max-width:12ch}
.cl .intro{margin-top:18px;max-width:44ch}
.rooms{display:grid;grid-template-columns:1fr 1fr;gap:24px 32px;margin-top:32px}
.rooms h3{font-size:1.125rem}
.rooms p{margin-top:4px;font-size:.9375rem;color:var(--soft)}
.cl .ph{aspect-ratio:16/11;border-radius:6px;overflow:hidden}
.fq{background:${C.pale}}
.fq-g{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,8fr);gap:40px}
.fq h2{font-size:clamp(2rem,3.6vw,3.25rem)}
.qa{display:grid;grid-template-columns:1fr 1fr;gap:36px 48px}
.qa h3{font-size:1.25rem;line-height:1.25}
.qa p{margin-top:8px}
.mrfq-g{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,7fr);gap:clamp(32px,5vw,80px)}
.mrfq h2{font-size:clamp(2.25rem,4.4vw,4rem);max-width:10ch}
.mrfq .intro{margin-top:18px;max-width:34ch}
.mrfq .rfq{--field-bg:#fff;--field-line:#b9c9c9;--err:${C.red}}
.mrfq .rfq-done{background:${C.pale}}
@media (max-width:900px){.mh,.pt,.chk-g,.cl-g,.fq-g,.mrfq-g{grid-template-columns:1fr}.ver-g{grid-template-columns:1fr 1fr}.qa{grid-template-columns:1fr}}
@media (max-width:640px){.ver-g,.sel,.rooms{grid-template-columns:1fr}.pl thead{display:none}.pl tr{display:grid;padding:12px 0;border-bottom:1px solid #d5e0e0}.pl td{border:0;padding:2px 0;width:auto!important}}`,
  body: `
<section class="wrap mh" style="padding-inline:var(--m,clamp(20px,4vw,56px))" aria-labelledby="h1">
  <div>
    <h1 id="h1"><span class="mask"><span>Medical supplies,</span></span><span class="mask" style="--i:1"><span>papers first</span></span></h1>
    <p class="lead rv" style="--i:2">Gloves, disposables, devices and hospital furniture from ISO 13485 factories. We check every certificate at its source before you pay, and inspect every batch before it ships.</p>
    <div class="acts rv" style="--i:3"><a class="btn" href="#rfq">Request a medical quote ${arrow}</a><a class="tlink" href="#docs">See which documents to check</a></div>
  </div>
  <div class="art slot rv" style="--i:2" data-img="assets/img/medical-hero.jpg" data-alt="Medical consumables being packed on a cleanroom line">${tray}</div>
</section>

<section class="ver" aria-labelledby="ver-h">
  <div class="wrap ver-g">
    <h2 id="ver-h" class="rv">Four checks before any medical order</h2>
    ${[['Licence and permit', 'Chinese business licence and medical production permit, matched to the device class.'], ['Quality system', 'ISO 13485 certificate looked up on the issuing body’s own register.'], ['Market approval', 'CE, FDA or other approvals checked on the regulator’s public database.'], ['The batch itself', 'Inspection of the goods, labels, lot numbers, expiry dates and sterile packaging.']].map(([h, p], i) => `<div class="rv" style="--i:${i}"><svg class="tick" viewBox="0 0 36 36" aria-hidden="true"><rect width="36" height="36" rx="6" fill="${C.teal}"/><path d="M10 18.5l5.5 5.5L26.5 12" fill="none" stroke="#fff" stroke-width="3.2"/></svg><h3>${h}</h3><p>${p}</p></div>`).join('')}
  </div>
</section>

<section class="wrap" aria-labelledby="pt-h">
  <div class="pt">
    <div><h2 id="pt-h" class="rv">What we source</h2><p class="intro rv" style="--i:1">For distributors, pharmacies, hospitals, clinics and tender suppliers. Private label is available on most consumables.</p><figure class="side-ph slot rv" data-img="assets/img/medical-consumables.jpg" data-alt="Medical gloves, masks, syringes and IV sets laid out in rows"><svg viewBox="0 0 4 3" aria-hidden="true"><rect width="4" height="3" fill="#ccc"/></svg></figure></div>
    <table class="pl rv"><thead><tr><th scope="col">Range</th><th scope="col">Typical products</th></tr></thead><tbody>${products.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}</tbody></table>
  </div>
</section>

<section class="chk" id="docs" aria-labelledby="chk-h">
  <div class="wrap chk-g">
    <div><h2 id="chk-h">Your document checklist</h2><p class="intro">Choose what you are importing and where it will be sold. This is the paperwork we verify with the factory before you place the order.</p></div>
    <div>
      <div class="sel">
        <div><label for="d-t">Product type</label><select id="d-t">${Object.entries(types).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select></div>
        <div><label for="d-m">Market</label><select id="d-m">${Object.entries(docs.m).map(([k, [n]], i) => `<option value="${k}"${i === 1 ? ' selected' : ''}>${n}</option>`).join('')}</select></div>
      </div>
      <div class="doc" aria-live="polite"><h3 id="d-h"></h3><ol id="d-l"></ol><p class="who">Registration in your country is done by you or your local representative. We supply the factory documents and labelling it needs.</p></div>
      <small>A starting checklist, not regulatory advice. Device class and rules decide the final list; confirm with your regulator or consultant.</small>
    </div>
  </div>
</section>

<section class="wrap cl" id="clinics" aria-labelledby="cl-h">
  <div class="cl-g">
    <div>
      <h2 id="cl-h" class="rv">Clinics and pharmacies, fitted out</h2>
      <p class="intro rv" style="--i:1">Opening a clinic, dental practice, lab or pharmacy? Tell us the rooms and services. We build the equipment list, source it, check it and ship it as one project.</p>
      <div class="rooms">
        <div class="rv"><h3>Consulting rooms</h3><p>Examination couches, diagnostic sets, lights, cabinets.</p></div>
        <div class="rv" style="--i:1"><h3>Treatment and procedure</h3><p>Monitors, suction, trolleys, instruments, autoclaves.</p></div>
        <div class="rv"><h3>Lab and pharmacy</h3><p>Analysers, centrifuges, fridges, shelving and counters.</p></div>
        <div class="rv" style="--i:1"><h3>Wards and waiting</h3><p>Beds, bedside units, wheelchairs and seating.</p></div>
      </div>
    </div>
    <div class="ph slot rv" style="--i:1" data-img="assets/img/medical-clinic.jpg" data-alt="Newly fitted clinic treatment room"><svg viewBox="0 0 640 440" aria-hidden="true"><rect width="640" height="440" fill="${C.pale}"/><rect y="330" width="640" height="110" fill="#d3e3e3"/><rect x="60" y="40" width="200" height="12" fill="#fff"/><rect x="380" y="40" width="200" height="12" fill="#fff"/><rect x="80" y="250" width="300" height="40" rx="8" fill="${C.teal}"/><rect x="80" y="230" width="90" height="30" rx="8" fill="#5fa9b1"/><rect x="110" y="290" width="12" height="60" fill="#8aa"/><rect x="340" y="290" width="12" height="60" fill="#8aa"/><rect x="440" y="140" width="120" height="90" rx="6" fill="${C.ink}"/><path d="M455 190l20 0 10-25 14 45 10-20 40 0" fill="none" stroke="#5fe0a0" stroke-width="4"/><rect x="494" y="230" width="12" height="110" fill="#8aa"/><rect x="460" y="336" width="80" height="10" fill="#8aa"/></svg></div>
  </div>
</section>

<section class="fq" aria-labelledby="faq-h">
  <div class="wrap fq-g"><div><h2 id="faq-h" class="rv">Questions from medical buyers</h2><figure class="side-ph slot rv" data-img="assets/img/medical-lab.jpg" data-alt="Technician running a water leak test on an examination glove"><svg viewBox="0 0 4 3" aria-hidden="true"><rect width="4" height="3" fill="#ccc"/></svg></figure></div><div class="qa">${faqHTML(faq, 'rv')}</div></div>
</section>

<section class="wrap mrfq" id="rfq" aria-labelledby="rfq-h">
  <div class="mrfq-g">
    <div><h2 id="rfq-h">Send your product list</h2><p class="intro">Include the standard or approval you need, such as CE class IIa or FDA 510(k), and the quantity. We reply within one working day.</p></div>
    ${rfq({ id: 'rfq-md', placeholder: 'e.g. Nitrile exam gloves, powder-free, EN 455, sizes S to XL, 50 cartons per month' })}
  </div>
</section>`,
  script: `
const D=${JSON.stringify(docs)},T=${JSON.stringify(types)};
const $=(id)=>document.getElementById(id);
function run(){const t=$('d-t').value,m=$('d-m').value;const list=[...D.all,...(D[t]||[]),...D.m[m][1]];
  $('d-h').textContent=T[t]+' for '+D.m[m][0]+': '+list.length+' documents';
  $('d-l').innerHTML=list.map(([a,b])=>'<li><div><b>'+a+'</b><span>'+b+'</span></div></li>').join('');}
$('d-t').addEventListener('change',run);$('d-m').addEventListener('change',run);run();`,
};
