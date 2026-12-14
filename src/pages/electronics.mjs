import { rfq, arrow, faqHTML } from '../lib.mjs';
const C = { co: '#1240e0', ink: '#0b0d14', pale: '#eef2ff', w: '#ffffff', soft: '#3b4257', sig: '#ffcf33' };
const hero = `<svg viewBox="0 0 640 520" aria-hidden="true">
<g fill="none" stroke="${C.w}" stroke-width="2" stroke-dasharray="4 8" opacity=".55"><path d="M120 300 250 250M250 250 380 200M380 200 520 150"/></g>
<g transform="translate(40 250) rotate(-20)"><rect width="150" height="130" rx="18" fill="${C.w}"/><rect x="18" y="20" width="114" height="90" rx="10" fill="${C.pale}"/><rect x="58" y="48" width="34" height="14" rx="4" fill="${C.ink}"/></g>
<g transform="translate(200 175) rotate(-20)"><rect width="150" height="120" fill="#0c8a4a"/><rect x="0" y="0" width="150" height="120" fill="#127c45"/>${[[18,18,40,28],[70,16,30,30],[110,20,26,60],[20,64,24,40],[54,60,44,22],[56,90,36,18]].map(([x,y,w,h],i)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${i===2?C.sig:i===1?C.ink:'#d8dde6'}"/>`).join('')}<path d="M10 110h130M10 10v100" stroke="#8fd6ad" stroke-width="2"/></g>
<g transform="translate(372 120) rotate(-20)"><rect width="66" height="88" fill="${C.ink}"/>${Array.from({length:9},(_,i)=>`<rect x="-6" y="${6+i*9}" width="78" height="4" fill="#c58b3b"/>`).join('')}</g>
<g transform="translate(480 70) rotate(-20)"><rect width="110" height="100" rx="14" fill="${C.w}"/><rect x="28" y="-46" width="12" height="50" fill="${C.pale}"/><rect x="70" y="-46" width="12" height="50" fill="${C.pale}"/></g>
</svg>`;
const pcb = `<svg viewBox="0 0 520 360" aria-hidden="true"><rect width="520" height="360" fill="#127c45"/>${Array.from({length:14},(_,i)=>`<path d="M${20+i*36} 0v${60+(i*37)%120}h${(i%3)*24}v400" fill="none" stroke="#2ea366" stroke-width="3"/>`).join('')}<rect x="190" y="120" width="140" height="120" fill="${C.ink}"/>${Array.from({length:12},(_,i)=>`<rect x="${196+i*11}" y="108" width="5" height="12" fill="#c9ccd3"/><rect x="${196+i*11}" y="240" width="5" height="12" fill="#c9ccd3"/>`).join('')}<rect x="60" y="60" width="70" height="40" fill="#d8dde6"/><rect x="380" y="70" width="90" height="56" fill="${C.ink}"/><rect x="380" y="230" width="30" height="80" fill="${C.sig}"/><circle cx="90" cy="270" r="34" fill="#3a3f4b"/><circle cx="90" cy="270" r="12" fill="#c9ccd3"/>${Array.from({length:8},(_,i)=>`<rect x="${440+(i%2)*28}" y="${170+Math.floor(i/2)*16}" width="18" height="8" fill="#e8c27a"/>`).join('')}</svg>`;

const rows = [
  ['Mobile accessories', 'Cases, screen protectors, cables, chargers, mounts, MagSafe-compatible accessories', 'Shenzhen, Dongguan', '500 to 1,000'],
  ['Power', 'Power banks, wall chargers, GaN adapters, car chargers, portable power stations', 'Shenzhen, Dongguan', '500 to 2,000'],
  ['Audio', 'Wireless earbuds, headphones, Bluetooth speakers, microphones', 'Shenzhen, Huizhou', '500 to 1,000'],
  ['Smart home', 'Wi-Fi plugs, cameras, sensors, smart lights, video doorbells', 'Shenzhen, Hangzhou', '1,000 to 3,000'],
  ['Computer and gaming', 'Keyboards, mice, hubs, docks, controllers, monitor arms', 'Shenzhen, Dongguan', '300 to 1,000'],
  ['LED lighting', 'Bulbs, panels, strips, solar lights, commercial fittings', 'Zhongshan, Ningbo', '500 to 2,000'],
  ['Components and PCB assembly', 'Passives, ICs, connectors, PCB fabrication, SMT assembly, box build', 'Shenzhen', 'Per BOM, from prototypes'],
];
const tests = [
  ['Function test', 'Every sampled unit powered on and run through its features: charging, pairing, buttons, app connection.'],
  ['Safety and hi-pot', 'Dielectric strength and earth continuity on mains products, on site with a calibrated tester.'],
  ['Battery and capacity', 'Real capacity measured against the label on power banks and battery products.'],
  ['Burn-in', 'Units left running under load to catch early failures before they reach your customer.'],
  ['Drop, bend and plug', 'Drop tests on products and cartons, cable bend cycles, plug insertion and fit.'],
  ['Marks and packaging', 'Certification marks, model numbers, barcodes and inserts checked against your approved artwork.'],
];
const products = { charger: ['Charger or power adapter', { mains: 1 }], bank: ['Power bank', { battery: 1 }], audio: ['Bluetooth earbuds or speaker', { radio: 1, battery: 1 }], smart: ['Wi-Fi smart home device', { radio: 1, mains: 1, connected: 1 }], led: ['LED lighting', { mains: 1, led: 1 }], passive: ['Phone case, cable or stand', { passive: 1 }], pcb: ['PCB assembly or components', { pcb: 1 }] };
const markets = {
  us: ['United States', { base: [['FCC', 'Required for electronics that emit radio energy, by supplier declaration or certification.']], radio: [['FCC ID', 'Certification for wireless products (Bluetooth, Wi-Fi), issued through an accredited lab.']], mains: [['UL or ETL listing', 'Not a legal must for every product, but retailers and Amazon usually ask for it on mains products.'], ['DOE Level VI', 'Efficiency rule for external power supplies.']], battery: [['UL 2056 or IEC 62133 report', 'Battery safety reports that Amazon and most retailers ask for on power banks.'], ['UN 38.3', 'Transport test every lithium battery needs before it can ship.']], passive: [['Prop 65 check', 'Warning labels for products sold into California, if listed chemicals are present.']], pcb: [['RoHS and IPC-A-610', 'Not legally required in the US, but standard for buyers and assembly quality.']] } ],
  eu: ['European Union', { base: [['CE marking', 'The maker’s declaration under the EMC and, for mains products, Low Voltage directives.'], ['RoHS', 'Limits on lead, mercury and other hazardous substances.'], ['WEEE registration', 'Producer registration for take-back of electronic waste, per country.'], ['GPSR responsible person', 'An EU-based operator named on the product or its packaging.']], radio: [['Radio Equipment Directive', 'Replaces the EMC route for wireless products, tested by an EU-recognised lab.']], mains: [['Ecodesign (ErP)', 'Efficiency limits for power supplies and lighting.']], battery: [['EU Battery Regulation', 'Labelling, collection and producer registration for batteries.'], ['UN 38.3', 'Transport test every lithium battery needs before it can ship.']], passive: [['REACH', 'Restricted substances in plastics and coatings.']], pcb: [['RoHS and REACH declarations', 'From each component supplier, collected for your file.']] } ],
  uk: ['United Kingdom', { base: [['UKCA or CE', 'Either mark is accepted on most electronics sold in Great Britain.'], ['UK RoHS', 'Limits on hazardous substances, as in the EU.'], ['UK responsible person', 'A UK-based importer or representative named on the product.']], radio: [['Radio Equipment Regulations', 'UK route for wireless products.']], connected: [['PSTI security rules', 'Since 2024, connectable products need no default passwords and a published support period.']], battery: [['UN 38.3', 'Transport test every lithium battery needs before it can ship.']], passive: [['UK REACH', 'Restricted substances in plastics and coatings.']], pcb: [['RoHS declarations', 'From each component supplier.']] } ],
  ca: ['Canada', { base: [['ICES', 'Interference rules for digital devices.']], radio: [['ISED certification', 'Approval for wireless products, with an IC number on the label.']], mains: [['cUL, cETL or CSA', 'Electrical safety certification for mains-powered products.']], battery: [['UN 38.3', 'Transport test every lithium battery needs before it can ship.']], passive: [['Bilingual labelling', 'English and French on consumer packaging.']], pcb: [['RoHS', 'Buyer requirement in most supply contracts.']] } ],
  au: ['Australia', { base: [['RCM mark', 'Shows the product meets electrical safety and EMC rules.']], radio: [['ACMA radio standards', 'Wireless products covered under the same RCM scheme.']], mains: [['EESS registration', 'Registration of in-scope electrical equipment in the national database.']], battery: [['UN 38.3', 'Transport test every lithium battery needs before it can ship.']], passive: [['Product safety check', 'General consumer safety rules, including button battery rules where relevant.']], pcb: [['RoHS', 'Buyer requirement in most supply contracts.']] } ],
  jp: ['Japan', { base: [['VCCI', 'Voluntary interference mark expected by most retailers.']], radio: [['MIC radio certification', 'Often called the TELEC mark, needed for any wireless product.']], mains: [['PSE mark', 'Required for mains-powered products under the electrical safety law.']], battery: [['PSE for lithium batteries', 'Power banks and many battery packs need the round PSE mark.']], passive: [['Labelling rules', 'Japanese labelling for household goods quality.']], pcb: [['RoHS', 'Buyer requirement in most supply contracts.']] } ],
  sa: ['Saudi Arabia', { base: [['SASO via SABER', 'Product certificate and shipment certificate on the SABER platform.'], ['IECEE CB report', 'International safety report that speeds up local approval.']], radio: [['CST type approval', 'Approval for wireless products from the communications regulator.']], mains: [['Energy efficiency label', 'For in-scope appliances and lighting.']], battery: [['UN 38.3', 'Transport test every lithium battery needs before it can ship.']], passive: [['SABER product certificate', 'Still needed for most consumer goods.']], pcb: [['SABER classification', 'Depends on the HS code of the finished goods.']] } ],
  in: ['India', { base: [['BIS registration (CRS)', 'Mandatory registration for many electronics, tested in an Indian lab.']], radio: [['WPC approval', 'Equipment type approval for wireless products.']], mains: [['BIS for adapters', 'Chargers and adapters are on the compulsory registration list.']], battery: [['BIS for batteries', 'Lithium cells and power banks need their own registration.']], passive: [['Legal Metrology labelling', 'Importer details and price labelling on consumer packs.']], pcb: [['Import licence check', 'Confirmed against the HS code of each part.']] } ],
  ae: ['United Arab Emirates', { base: [['ECAS or EQM', 'Conformity certificate for regulated products.']], radio: [['TDRA type approval', 'Registration for wireless products.']], mains: [['Energy efficiency label', 'For in-scope appliances and lighting.']], battery: [['UN 38.3', 'Transport test every lithium battery needs before it can ship.']], passive: [['Arabic labelling', 'For consumer packaging where required.']], pcb: [['Free zone rules', 'Depends on how the goods enter.']] } ],
};
const faq = [
  ['How do you avoid fake components?', 'We buy chips from authorised distributors or traceable stock, check date codes and markings on arrival, and send risky parts to a third-party lab for X-ray and decapsulation before they go on your boards.'],
  ['Who owns the test reports?', 'Reports can be issued in your company name, so they stay yours if you change factories later. We arrange the lab and check the report matches the exact model you are buying.'],
  ['Can you change the firmware or app?', 'Many factories sell white-label apps and firmware. We can arrange your branding in the app, custom settings, or a fully custom version with the factory’s engineers.'],
  ['What is the minimum for my own logo?', 'For most accessories, 300 to 1,000 units per design for a printed logo and custom box. Moulded logos and new housings need more, because they need new tooling.'],
];
export default {
  slug: 'electronics', h1: 'Electronics, built to spec', crumb: 'Electronics and components', theme: C.co, chopFill: '#e8112d', chopInk: '#fff',
  title: 'Electronics Sourcing Agent in Shenzhen: Accessories, PCBA | EzyChinaSourcing',
  desc: 'Source consumer electronics, mobile accessories and electronic components from Shenzhen factories, with function tests, certification checks and door-to-door shipping.',
  search: 'Electronics sourcing page with a certification finder: pick a product and a market to see the marks it usually needs. Technical datasheet look in cobalt blue, white and black, with a product table and a list of factory tests.',
  fonts: 'family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600',
  service: { name: 'Electronics sourcing from China', type: 'Consumer electronics, mobile accessories, electronic components and PCB assembly sourcing', offers: rows.map((r) => r[0]) },
  faq,
  css: `
body{--bg:${C.w};--ink:${C.ink};--soft:${C.soft};--accent:${C.co};--accent-ink:#fff;--f-display:'Space Grotesk',system-ui,sans-serif;--f-text:'Inter',system-ui,sans-serif;--track-display:-.035em;--radius:0;--ft-bg:${C.ink};--ft-ink:#fff;--ft-accent:#8fa8ff}
.ehero{background:${C.co};color:#fff;--hd-ink:#fff}
.ehero .hd .btn{--btn-bg:#fff;--btn-ink:${C.co}}
.eh-g{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:40px;align-items:center;padding-block:clamp(40px,6vw,88px) clamp(56px,7vw,104px)}
.ehero h1{font-size:clamp(2.6rem,5.2vw,5.4rem);line-height:.94;max-width:10ch}
.ehero .lead{font-size:clamp(1.125rem,1.4vw,1.375rem);max-width:38ch;margin-top:26px;line-height:1.45}
.ehero .acts{display:flex;flex-wrap:wrap;gap:14px 26px;align-items:center;margin-top:32px}
.ehero .btn{--btn-bg:#fff;--btn-ink:${C.co};--btn-hover:${C.ink};--btn-hover-ink:#fff}
.ehero .art{aspect-ratio:640/520}
.strip{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));background:${C.ink};color:#fff}
.strip div{padding:22px var(--m,clamp(20px,4vw,56px));font-size:1rem}
.strip b{display:block;font-family:var(--f-display);font-size:clamp(1.5rem,2.2vw,2rem);letter-spacing:-.03em;font-weight:600}
section{padding-block:clamp(80px,9vw,140px)}
.sh{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:40px;align-items:end;margin-bottom:48px}
.sh h2{font-size:clamp(2.25rem,4.2vw,3.75rem)}
.sh p{max-width:52ch}
table.spec{width:100%;border-collapse:collapse;font-size:1rem}
.spec th{text-align:left;font-weight:600;font-size:.9375rem;padding:12px 16px 12px 0;border-bottom:2px solid ${C.ink}}
.spec td{padding:18px 16px 18px 0;border-bottom:1px solid #d3d9ea;vertical-align:top}
.spec td:first-child{font-family:var(--f-display);font-weight:600;font-size:1.25rem;letter-spacing:-.02em;width:24%}
.spec tr{transition:background-color 200ms ease}
@media (hover:hover){.spec tbody tr:hover{background:${C.pale}}}
.spec small{display:block;margin-top:14px;font-size:.875rem;color:var(--soft)}
.comp{background:${C.pale}}
.comp-g{display:grid;grid-template-columns:minmax(0,6fr) minmax(0,5fr);gap:clamp(32px,5vw,80px);align-items:center}
.comp h2{font-size:clamp(2.25rem,4.2vw,3.75rem);max-width:12ch}
.comp ul{margin-top:28px;display:grid;gap:18px}
.comp li{padding-left:28px;position:relative;max-width:52ch}
.comp li::before{content:"";position:absolute;left:0;top:.5em;width:12px;height:12px;background:${C.co}}
.comp li b{font-weight:600}
.comp .pic{aspect-ratio:13/9}
.tests h2{font-size:clamp(2.25rem,4.2vw,3.75rem)}
.tg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0;margin-top:48px;background:${C.co};color:#fff}
.tg div{padding:32px clamp(20px,2.5vw,36px) 40px;min-height:220px}
.tg div:nth-child(even){background:#0f36c7}
.tg h3{font-size:clamp(1.5rem,2vw,1.875rem);letter-spacing:-.03em}
.tg p{margin-top:14px;max-width:34ch}
.cert{background:${C.ink};color:#fff}
.cert-g{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,7fr);gap:clamp(32px,5vw,80px)}
.cert h2{font-size:clamp(2.25rem,4.2vw,3.75rem);color:#fff;max-width:10ch}
.cert .intro{margin-top:22px;max-width:36ch;color:#c9cfe0}
.pick{display:grid;gap:22px}
.pick fieldset{border:0;padding:0;margin:0}
.pick legend{font-weight:600;margin-bottom:10px}
.chips{display:flex;flex-wrap:wrap;gap:8px}
.chips label{position:relative}
.chips input{position:absolute;opacity:0;inset:0;cursor:pointer}
.chips span{display:inline-flex;align-items:center;min-height:44px;padding:0 16px;background:#1d2233;font-size:.9375rem;transition:background-color 160ms ease,color 160ms ease,transform 160ms var(--ease-out)}
.chips input:checked+span{background:${C.co};color:#fff}
.chips input:focus-visible+span{outline:3px solid ${C.sig};outline-offset:2px}
.chips label:active span{transform:scale(.97)}
@media (hover:hover){.chips label:hover span{background:#2a3150}.chips input:checked+span{background:${C.co}}}
.out{margin-top:34px}
.out h3{font-size:1.5rem;letter-spacing:-.02em;color:#fff}
.out ol{margin-top:16px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:2px}
.out li{background:#161b2a;padding:18px 20px}
.out li b{display:block;font-family:var(--f-display);font-size:1.1875rem;letter-spacing:-.01em;color:${C.sig}}
.out li span{display:block;margin-top:6px;font-size:.9375rem;color:#d7dcea}
.cert small{display:block;margin-top:20px;font-size:.875rem;color:#a9b1c7;max-width:62ch}
.faq-g{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,8fr);gap:40px}
.faq-g h2{font-size:clamp(2.25rem,4.2vw,3.75rem)}
.qa{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:40px 48px}
.qa h3{font-size:1.375rem;letter-spacing:-.02em;line-height:1.15}
.qa p{margin-top:10px}
.erfq{background:${C.co};color:#fff}
.erfq-g{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,7fr);gap:clamp(32px,5vw,80px)}
.erfq h2{font-size:clamp(2.5rem,5vw,4.5rem);color:#fff;max-width:9ch}
.erfq .intro{margin-top:22px;max-width:34ch}
.erfq .rfq{--accent:#fff;--accent-ink:${C.co};--btn-hover:${C.ink};--btn-hover-ink:#fff;--focus:${C.sig}}
.erfq .rfq-done{background:#fff;color:${C.ink}}
@media (max-width:900px){
  .eh-g,.sh,.comp-g,.cert-g,.faq-g,.erfq-g{grid-template-columns:1fr}
  .ehero .art{max-width:520px}
  .strip{grid-template-columns:1fr 1fr}
  .tg{grid-template-columns:1fr 1fr}
  .qa{grid-template-columns:1fr}
}
@media (max-width:640px){
  .ehero h1{font-size:10.5vw}
  .tg,.out ol{grid-template-columns:1fr}.tg div{min-height:0}
  .spec thead{display:none}.spec tr{display:grid;padding:16px 0;border-bottom:1px solid #d3d9ea}.spec td{border:0;padding:3px 0;width:auto!important}
  .spec td:nth-child(3)::before{content:"Made in: ";font-weight:600}.spec td:nth-child(4)::before{content:"Typical minimum: ";font-weight:600}
}`,
  body: `
<section class="ehero" style="padding:0" aria-labelledby="h1">
  <div class="wrap eh-g">
    <div>
      <h1 id="h1"><span class="mask"><span>Electronics,</span></span><span class="mask" style="--i:1"><span>built to spec</span></span></h1>
      <p class="lead rv" style="--i:2">Mobile accessories, gadgets and components from Shenzhen factories we have checked, tested against your spec and shipped with the certificates your market asks for.</p>
      <div class="acts rv" style="--i:3"><a class="btn" href="#rfq">Get an electronics quote ${arrow}</a><a class="tlink" href="#certs">Check which marks you need</a></div>
    </div>
    <div class="art slot rv" style="--i:2" data-img="assets/img/electronics-hero.jpg" data-alt="Exploded view of a USB-C charger: casing, circuit board and prongs">${hero}</div>
  </div>
  <div class="strip">
    <div><b>Shenzhen</b>where most of the world’s electronics supply chain sits</div>
    <div><b>Every order</b>function-tested before the balance is paid</div>
    <div><b>Your name</b>on the test reports, so they stay yours</div>
    <div><b>Door to door</b>with lithium batteries shipped legally</div>
  </div>
</section>

<section class="wrap" aria-labelledby="what-h">
  <div class="sh"><h2 id="what-h" class="rv">What we source</h2><p class="rv" style="--i:1">From a first batch of branded phone cases to a full bill of materials. Minimums below are typical starting points for a custom logo; stock items can go lower.</p></div>
  <table class="spec rv">
    <thead><tr><th scope="col">Category</th><th scope="col">Typical products</th><th scope="col">Main factory cities</th><th scope="col">Typical minimum, units</th></tr></thead>
    <tbody>${rows.map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td class="num">${r[3]}</td></tr>`).join('')}</tbody>
  </table>
</section>

<section class="comp" id="components" aria-labelledby="comp-h">
  <div class="wrap comp-g">
    <div>
      <h2 id="comp-h" class="rv">Components and PCB assembly</h2>
      <ul>
        <li class="rv"><b>Bill of materials sourcing.</b> Send your BOM and we quote each line from authorised distributors or traceable stock, with alternatives where parts are short.</li>
        <li class="rv" style="--i:1"><b>Fake part screening.</b> Date codes and markings checked on arrival; high-risk chips sent for X-ray and decapsulation at an independent lab.</li>
        <li class="rv" style="--i:2"><b>Boards and assembly.</b> PCB fabrication, SMT and through-hole assembly to IPC-A-610, then box build, firmware loading and testing.</li>
        <li class="rv" style="--i:3"><b>From prototype to volume.</b> Small runs for testing first, then the same line for production, so nothing changes between them.</li>
      </ul>
    </div>
    <div class="pic slot rv" style="--i:1" data-img="assets/img/electronics-smt.jpg" data-alt="Circuit board on an assembly line">${pcb}</div>
  </div>
</section>

<section class="wrap tests" aria-labelledby="test-h">
  <div class="sh"><h2 id="test-h" class="rv">Tested before it ships</h2><p class="rv" style="--i:1">An inspector runs these tests at the factory on a random sample of your finished goods. You get the report with photos and readings before you pay the balance.</p></div>
  <div class="tg">${tests.map(([h, p], i) => `<div class="rv" style="--i:${i % 3}"><h3>${h}</h3><p>${p}</p></div>`).join('')}</div>
  <div class="pics2"><figure class=" slot rv" data-img="assets/img/electronics-burnin.jpg" data-alt="Technician checking power banks on a burn-in test rack"><svg viewBox="0 0 4 3" aria-hidden="true"><rect width="4" height="3" fill="#ccc"/></svg></figure><figure class=" slot rv" style="--i:1" data-img="assets/img/electronics-reels.jpg" data-alt="Electronic component reels and chips in antistatic bags"><svg viewBox="0 0 4 3" aria-hidden="true"><rect width="4" height="3" fill="#ccc"/></svg></figure></div>
</section>

<section class="cert" id="certs" aria-labelledby="cert-h">
  <div class="wrap cert-g">
    <div><h2 id="cert-h">Which marks will you need?</h2><p class="intro">Pick your product and where you sell it. You get the certifications and tests buyers in that market usually ask for, so you can budget for them before you order.</p></div>
    <div>
      <div class="pick">
        <fieldset><legend>Product</legend><div class="chips">${Object.entries(products).map(([k, [n]], i) => `<label><input type="radio" name="cp" value="${k}"${i === 0 ? ' checked' : ''}><span>${n}</span></label>`).join('')}</div></fieldset>
        <fieldset><legend>Selling in</legend><div class="chips">${Object.entries(markets).map(([k, [n]], i) => `<label><input type="radio" name="cm" value="${k}"${i === 1 ? ' checked' : ''}><span>${n}</span></label>`).join('')}</div></fieldset>
      </div>
      <div class="out" aria-live="polite"><h3 id="c-h"></h3><ol id="c-l"></ol></div>
      <small>A starting checklist, not legal advice. Rules change and depend on the exact product; we confirm the final list with an accredited test lab before you order.</small>
    </div>
  </div>
</section>

<section class="wrap" aria-labelledby="faq-h">
  <div class="faq-g"><h2 id="faq-h" class="rv">Common questions</h2><div class="qa">${faqHTML(faq, 'rv')}</div></div>
</section>

<section class="erfq" id="rfq" aria-labelledby="rfq-h">
  <div class="wrap erfq-g">
    <div><h2 id="rfq-h">Send us your spec</h2><p class="intro">A product link, a datasheet or a BOM is enough to start. You get matched factories and prices within a few working days.</p></div>
    ${rfq({ id: 'rfq-el', placeholder: 'e.g. 65W GaN USB-C charger, EU plug, our logo, retail box. Or attach your BOM link.' })}
  </div>
</section>`,
  script: `
const P=${JSON.stringify(Object.fromEntries(Object.entries(products).map(([k, v]) => [k, v])))},M=${JSON.stringify(markets)};
function run(){const p=document.querySelector('[name=cp]:checked').value,m=document.querySelector('[name=cm]:checked').value;
  const [pn,f]=P[p],[mn,r]=M[m];let list=[];
  if(!f.passive&&!f.pcb)list=list.concat(r.base||[]);
  for(const k of ['radio','mains','connected','battery','passive','pcb'])if(f[k]&&r[k])list=list.concat(r[k]);
  if(f.passive||f.pcb){if(m==='eu'||m==='uk')list=list.concat((r.base||[]).filter(x=>/RoHS|responsible|GPSR/.test(x[0])))}
  const seen=new Set();list=list.filter(x=>!seen.has(x[0])&&seen.add(x[0]));
  document.getElementById('c-h').textContent=pn+' sold in '+mn+': '+list.length+' to plan for';
  document.getElementById('c-l').innerHTML=list.map(([a,b])=>'<li><b>'+a+'</b><span>'+b+'</span></li>').join('');}
document.querySelectorAll('[name=cp],[name=cm]').forEach(i=>i.addEventListener('change',run));run();`,
};
