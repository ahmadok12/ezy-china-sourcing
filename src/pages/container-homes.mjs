import { rfq, arrow, faqHTML } from '../lib.mjs';
const C = { bg: '#d5d8d8', ink: '#151515', cor: '#b4532a', corD: '#8a3c1d', dk: '#262624', pale: '#e7eaea', glass: '#9fb7bf' };
const ribs = (x, y, w, h, c) => Array.from({ length: Math.floor(w / 14) }, (_, i) => `<rect x="${x + 6 + i * 14}" y="${y + 4}" width="5" height="${h - 8}" fill="${c}"/>`).join('');
const elev = `<svg viewBox="0 0 900 520" aria-hidden="true"><rect width="900" height="520" fill="${C.bg}"/>
<rect x="0" y="440" width="900" height="80" fill="#c5c0b7"/>
<rect x="120" y="300" width="580" height="140" fill="${C.cor}"/>${ribs(120, 300, 580, 140, C.corD)}
<rect x="250" y="160" width="580" height="140" fill="${C.dk}"/>${ribs(250, 160, 580, 140, '#33332f')}
<rect x="200" y="322" width="250" height="96" fill="${C.glass}"/><rect x="323" y="322" width="4" height="96" fill="${C.ink}"/><rect x="520" y="322" width="70" height="118" fill="${C.ink}"/>
<rect x="420" y="184" width="300" height="80" fill="${C.glass}"/><rect x="568" y="184" width="4" height="80" fill="${C.ink}"/>
<rect x="700" y="300" width="160" height="12" fill="${C.ink}"/><rect x="700" y="310" width="8" height="130" fill="${C.ink}"/><rect x="852" y="310" width="8" height="130" fill="${C.ink}"/>
<g stroke="${C.ink}" stroke-width="1.5"><path d="M120 470h580M120 462v16M700 462v16M250 140h580M250 132v16M830 132v16"/></g>
<text x="410" y="498" font-family="Archivo,sans-serif" font-size="18" fill="${C.ink}" text-anchor="middle">40 ft module, 12.19 m</text>
<text x="540" y="126" font-family="Archivo,sans-serif" font-size="18" fill="${C.ink}" text-anchor="middle">40 ft module, 12.19 m</text></svg>`;
const faq = [
  ['Do container homes meet building codes?', 'They can, but codes are local. Send us your local requirements or your architect’s drawings and we build to them: insulation values, wiring standard, wind and snow loads. Permits and foundations are handled in your country.'],
  ['What is the difference between modified and flat-pack?', 'A modified shipping container is a real steel container converted into a room and ships as itself. A flat-pack unit is a lighter steel frame that folds down, so several fit in one shipping container and are bolted together on site.'],
  ['How long do they take to make?', 'Usually four to eight weeks of production after drawings are signed off, depending on the number of modules and the finishes, then the sea freight to your port.'],
  ['What do I need on site?', 'A level foundation (pads or a slab), a crane or forklift to place the modules, and a local electrician and plumber to connect the services.'],
];
export default {
  slug: 'container-homes', h1: 'Homes that ship as containers', crumb: 'Prefab container homes', theme: C.cor, chopFill: C.cor, chopInk: '#fff',
  title: 'Prefab Container Homes from China, Modular and Flat-Pack | EzyChinaSourcing',
  desc: 'Prefab container homes, offices and site camps from China: modified shipping containers and flat-pack modules built to your drawings, inspected and shipped worldwide.',
  search: 'Prefab container home page with a module planner: choose module sizes, count and storeys to see floor area, a plan drawing and the shipping it needs. Architectural drawing look in corten orange, concrete grey and black.',
  fonts: 'family=Archivo:wdth,wght@62..125,400;62..125,500;62..125,700;62..125,800',
  service: { name: 'Prefab container homes', type: 'Modular and container home manufacturing, inspection and shipping from China', offers: ['Modified shipping container homes', 'Flat-pack container units', 'Expandable container houses', 'Site offices and worker camps'] },
  faq,
  css: `
body{--bg:${C.bg};--ink:${C.ink};--soft:#3c3a36;--accent:${C.cor};--accent-ink:#fff;--f-display:'Archivo',system-ui,sans-serif;--f-text:'Archivo',system-ui,sans-serif;--w-display:800;--track-display:-.03em;--radius:0;--ft-bg:${C.dk};--ft-ink:${C.bg};--ft-accent:#e7a27f}
h1,h2{font-stretch:75%}
.ch h1{font-size:clamp(3.2rem,7.4vw,8rem);line-height:.9;max-width:11ch}
.ch-g{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,4fr);gap:32px;align-items:end;padding-top:clamp(16px,3vw,40px)}
.ch .lead{font-size:clamp(1.0625rem,1.3vw,1.25rem);max-width:36ch;line-height:1.5}
.ch .acts{display:flex;flex-wrap:wrap;gap:14px 26px;align-items:center;margin-top:24px}
.ch .art{margin-top:clamp(24px,3vw,40px);aspect-ratio:900/520;max-height:62vh;width:100%}
.ch .art svg{height:100%;width:100%}
section{padding-block:clamp(80px,9vw,140px)}
.ty{background:${C.dk};color:${C.bg}}
.ty h2{font-size:clamp(2.5rem,5vw,5rem);color:${C.bg};max-width:14ch}
.ty-g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:2px;margin-top:56px}
.ty-g>div{background:#30302d;padding:clamp(22px,2.6vw,36px)}
.ty-g h3{font-size:1.75rem;font-stretch:75%;font-weight:800;color:#fff}
.ty-g p{margin-top:10px;color:#dedad3}
.ty-g dl{margin-top:20px;display:grid;grid-template-columns:auto 1fr;gap:6px 16px;font-size:.9375rem}
.ty-g dt{color:#e7a27f}.ty-g dd{margin:0}
.pln-g{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,7fr);gap:clamp(32px,5vw,80px)}
.pln h2{font-size:clamp(2.5rem,5vw,5rem);max-width:8ch}
.pln .intro{margin-top:18px;max-width:34ch}
.ctl{display:grid;gap:20px;margin-top:32px}
.ctl .row{display:flex;align-items:center;justify-content:space-between;gap:12px;background:${C.pale};padding:10px 10px 10px 16px}
.ctl .row b{display:block}.ctl .row span{font-size:.875rem;color:var(--soft)}
.stp{display:flex;align-items:center}
.stp button{width:44px;height:44px;border:0;background:${C.ink};color:#fff;font-size:1.25rem;cursor:pointer;transition:transform 140ms var(--ease-out)}
.stp button:active{transform:scale(.92)}
.stp output{min-width:2.6em;text-align:center;font-weight:700;font-size:1.125rem}
.seg{display:flex;gap:4px;border:0;padding:0;margin:0;flex-wrap:wrap}
.seg legend{font-weight:700;margin-bottom:8px}
.seg label{position:relative}.seg input{position:absolute;inset:0;opacity:0;cursor:pointer}
.seg span{display:inline-flex;min-height:44px;align-items:center;padding:0 16px;background:${C.pale};font-weight:600;transition:background-color 160ms ease}
.seg input:checked+span{background:${C.cor};color:#fff}
.seg input:focus-visible+span{outline:3px solid ${C.ink};outline-offset:2px}
.board{background:${C.pale};padding:clamp(18px,2.4vw,32px)}
.board svg{width:100%;height:auto;max-height:440px}
.facts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:20px}
.facts b{display:block;font-size:clamp(1.75rem,3vw,2.75rem);font-weight:800;font-stretch:75%;letter-spacing:-.02em;line-height:1}
.facts span{font-size:.9375rem}
.board small{display:block;margin-top:16px;font-size:.875rem;color:var(--soft)}
.box{background:${C.cor};color:#fff}
.box-g{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:clamp(32px,5vw,80px)}
.box h2{font-size:clamp(2.5rem,5vw,5rem);color:#fff;max-width:10ch}
.box .ph{margin-top:40px;aspect-ratio:4/5;max-width:440px;overflow:hidden}
.spec2{display:grid;grid-template-columns:1fr 1fr;gap:30px 36px}
.spec2 h3{font-size:1.375rem;font-stretch:75%;font-weight:800}
.spec2 p{margin-top:6px}
.site-g{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:clamp(32px,5vw,80px)}
.site h2{font-size:clamp(2.5rem,5vw,5rem);max-width:9ch}
.site ol{display:grid;gap:0}
.site li{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,7fr);gap:24px;padding:22px 0}
.site li:nth-child(odd){background:${C.pale};padding-inline:18px;margin-inline:-18px}
.site li b{font-size:1.25rem;font-stretch:75%;font-weight:800}
.fq{background:${C.pale}}
.fq-g{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,8fr);gap:40px}
.fq h2{font-size:clamp(2.5rem,5vw,4.5rem)}
.qa{display:grid;grid-template-columns:1fr 1fr;gap:36px 48px}
.qa h3{font-size:1.375rem;font-stretch:75%;font-weight:800;line-height:1.1}
.qa p{margin-top:8px}
.crfq{background:${C.ink};color:#fff}
.crfq-g{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,7fr);gap:clamp(32px,5vw,80px)}
.crfq h2{font-size:clamp(2.5rem,5vw,5rem);color:#fff;max-width:9ch}
.crfq .intro{margin-top:18px;max-width:34ch}
.crfq .rfq{--field-bg:${C.pale};--focus:#e7a27f}
.crfq .rfq-done{background:${C.cor}}
@media (max-width:900px){.ch-g,.pln-g,.box-g,.site-g,.fq-g,.crfq-g{grid-template-columns:1fr}.ty-g{grid-template-columns:1fr}.qa{grid-template-columns:1fr}}
@media (max-width:640px){.spec2,.facts{grid-template-columns:1fr}.site li{grid-template-columns:1fr;gap:6px}.ch h1{font-size:15vw}}`,
  body: `
<section class="wrap ch" style="padding-top:0" aria-labelledby="h1">
  <div class="ch-g">
    <h1 id="h1"><span class="mask"><span>Homes that ship</span></span><span class="mask" style="--i:1"><span>as containers</span></span></h1>
    <div><p class="lead rv" style="--i:2">Container homes, cabins, offices and site camps, built in the factory to your drawings, inspected weld by weld and delivered ready to place on the foundation.</p>
    <div class="acts rv" style="--i:3"><a class="btn" href="#planner">Plan your modules ${arrow}</a><a class="tlink" href="#rfq">Send drawings</a></div></div>
  </div>
  <div class="art slot rv" style="--i:2" data-img="assets/img/container-hero.jpg" data-alt="Two-storey home made of stacked container modules">${elev}</div>
</section>

<section class="ty" aria-labelledby="ty-h">
  <div class="wrap">
    <h2 id="ty-h" class="rv">Three ways to build</h2>
    <div class="ty-g">
      <div class="rv"><h3>Modified container</h3><p>A real steel shipping container, cut, insulated and fitted out. Strongest, stackable, ships as itself.</p><dl><dt>Best for</dt><dd>Homes, studios, cafes</dd><dt>Ships</dt><dd>As its own container</dd></dl></div>
      <div class="rv" style="--i:1"><h3>Flat-pack unit</h3><p>A light steel frame with sandwich panels that folds flat and bolts together on site in hours.</p><dl><dt>Best for</dt><dd>Site offices, camps, classrooms</dd><dt>Ships</dt><dd>About four units per 40ft high cube</dd></dl></div>
      <div class="rv" style="--i:2"><h3>Expandable house</h3><p>Folding wings open out from a central module to roughly triple the floor area on arrival.</p><dl><dt>Best for</dt><dd>Holiday homes, rentals</dd><dt>Ships</dt><dd>One per 40ft, or on a flat rack</dd></dl></div>
    </div>
  </div>
</section>

<section class="wrap pln" id="planner" aria-labelledby="pln-h">
  <div class="pln-g">
    <div>
      <h2 id="pln-h">Plan your modules</h2>
      <p class="intro">Choose the sizes and how many. The plan, floor area and shipping update as you go.</p>
      <div class="ctl">
        <div class="row"><div><b>20 ft modules</b><span>6.06 × 2.44 m, about 14.8 m²</span></div><div class="stp"><button type="button" data-k="m20" data-d="-1" aria-label="One fewer 20 ft module">−</button><output id="m20">1</output><button type="button" data-k="m20" data-d="1" aria-label="One more 20 ft module">+</button></div></div>
        <div class="row"><div><b>40 ft modules</b><span>12.19 × 2.44 m, about 29.7 m²</span></div><div class="stp"><button type="button" data-k="m40" data-d="-1" aria-label="One fewer 40 ft module">−</button><output id="m40">2</output><button type="button" data-k="m40" data-d="1" aria-label="One more 40 ft module">+</button></div></div>
        <fieldset class="seg"><legend>Storeys</legend><label><input type="radio" name="st" value="1"><span>One</span></label><label><input type="radio" name="st" value="2" checked><span>Two</span></label></fieldset>
        <fieldset class="seg"><legend>Build type</legend><label><input type="radio" name="bt" value="mod" checked><span>Modified container</span></label><label><input type="radio" name="bt" value="flat"><span>Flat-pack</span></label></fieldset>
      </div>
    </div>
    <div class="board" aria-live="polite">
      <svg id="pl-svg" viewBox="0 0 640 360" role="img" aria-label="Plan of the modules"></svg>
      <div class="facts"><div><b class="num" id="f-a">0</b><span>m² gross floor area</span></div><div><b class="num" id="f-m">0</b><span>modules</span></div><div><b class="num" id="f-s">0</b><span id="f-sl">shipping containers</span></div></div>
      <small>Gross area from outside dimensions; usable area is about 85% after walls and insulation. A plan sketch, not a design.</small>
    </div>
  </div>
</section>

<section class="box" aria-labelledby="box-h">
  <div class="wrap box-g">
    <div><h2 id="box-h" class="rv">What comes in the box</h2><div class="ph slot rv" data-img="assets/img/container-interior.jpg" data-alt="Interior of a finished container home with kitchen and timber floor"><svg viewBox="0 0 400 500" aria-hidden="true"><rect width="400" height="500" fill="${C.pale}"/><rect y="380" width="400" height="120" fill="#b98a5e"/><rect x="220" y="60" width="160" height="220" fill="${C.glass}"/><rect x="40" y="250" width="150" height="130" fill="#fff"/><rect x="40" y="240" width="150" height="14" fill="${C.ink}"/><rect x="60" y="100" width="110" height="70" fill="#fff"/><rect x="230" y="300" width="130" height="80" fill="${C.cor}"/></svg></div></div>
    <div class="spec2">
      <div class="rv"><h3>Structure</h3><p>Corten steel shell or galvanised frame, reinforced around every cut-out, rust-treated and painted in your colour.</p></div>
      <div class="rv" style="--i:1"><h3>Insulation</h3><p>Rock wool, PU or spray foam to the thickness your climate needs, with a vapour barrier.</p></div>
      <div class="rv"><h3>Windows and doors</h3><p>Aluminium or uPVC, double glazed, sized to your drawings, with security doors as an option.</p></div>
      <div class="rv" style="--i:1"><h3>Electrics</h3><p>Wired to your country’s standard and voltage, with your sockets, breakers and lighting.</p></div>
      <div class="rv"><h3>Kitchen and bathroom</h3><p>Fitted units, sanitaryware, water heater and pipework, pressure-tested before shipping.</p></div>
      <div class="rv" style="--i:1"><h3>Finishes</h3><p>Flooring, wall panels, ceilings, cladding and decking from a finish schedule you approve.</p></div>
    </div>
  </div>
</section>

<section class="wrap site" aria-labelledby="site-h">
  <div class="site-g">
    <div><h2 id="site-h" class="rv">From drawing to site</h2><figure class="side-ph slot rv" data-img="assets/img/container-factory.jpg" data-alt="Container home modules being insulated in a factory"><svg viewBox="0 0 4 3" aria-hidden="true"><rect width="4" height="3" fill="#ccc"/></svg></figure><figure class="side-ph slot rv" data-img="assets/img/container-crane.jpg" data-alt="Finished container module lifted by crane onto a truck"><svg viewBox="0 0 4 3" aria-hidden="true"><rect width="4" height="3" fill="#ccc"/></svg></figure></div>
    <ol>
      <li class="rv"><b>Drawings</b><span>Your architect’s plans, or ours to start from, adapted to your local code and climate.</span></li>
      <li class="rv"><b>Factory build</b><span>Usually four to eight weeks, with photo updates at each stage of the build.</span></li>
      <li class="rv"><b>Inspection</b><span>Welds, insulation, wiring, plumbing pressure test and a water spray test on the roof and windows.</span></li>
      <li class="rv"><b>Shipping</b><span>Modules ship as containers or flat-packed, with lifting points and a placement plan.</span></li>
      <li class="rv"><b>On site</b><span>Your contractor prepares the foundation and connects services; we send manuals and can send a supervisor.</span></li>
    </ol>
  </div>
</section>

<section class="fq" aria-labelledby="faq-h">
  <div class="wrap fq-g"><h2 id="faq-h" class="rv">Common questions</h2><div class="qa">${faqHTML(faq, 'rv')}</div></div>
</section>

<section class="crfq" id="rfq" aria-labelledby="rfq-h">
  <div class="wrap crfq-g">
    <div><h2 id="rfq-h">Send the drawings</h2><p class="intro">Or a sketch, the number of rooms and where it will stand. We reply with a build spec, price and shipping plan.</p></div>
    ${rfq({ id: 'rfq-ch', placeholder: 'e.g. Two-storey home from two 40ft modules, 2 bedrooms, 1 bath, for a coastal site in Kenya', qty: 'Number of units or modules' })}
  </div>
</section>`,
  script: `
const $=(id)=>document.getElementById(id);const S={m20:1,m40:2};
function run(){const st=+document.querySelector('[name=st]:checked').value,flat=document.querySelector('[name=bt]:checked').value==='flat';
  $('m20').textContent=S.m20;$('m40').textContent=S.m40;
  const n=S.m20+S.m40,area=S.m20*14.8+S.m40*29.7;
  $('f-a').textContent=Math.round(area);$('f-m').textContent=n;
  const ships=flat?Math.ceil(n/4):n;$('f-s').textContent=ships;$('f-sl').textContent=flat?'x 40ft high cube, flat-packed':ships===1?'shipping container, as itself':'shipping containers, each as itself';
  // plan drawing: modules side by side per storey
  const mods=[...Array(S.m40).fill(40),...Array(S.m20).fill(20)];const per=st===2?Math.ceil(mods.length/2):mods.length;
  const floors=st===2?[mods.slice(0,per),mods.slice(per)]:[mods];const sc=Math.min(40,560/ (12.19*1.05), 300/(Math.max(per,1)*2.44*floors.length+1));
  let svg='';floors.forEach((f,fi)=>{const ox=20+fi*(12.19*sc+30);f.forEach((m,i)=>{const w=(m===40?12.19:6.06)*sc,h=2.44*sc,y=20+i*h;
    svg+='<rect x="'+ox+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+(fi?'#262624':'#b4532a')+'" stroke="#ece9e4" stroke-width="3"/><rect x="'+(ox+w*.3)+'" y="'+(y+2)+'" width="'+(w*.3)+'" height="4" fill="#9fb7bf"/>';});
    if(f.length)svg+='<text x="'+ox+'" y="'+(30+f.length*2.44*sc)+'" font-size="16" font-family="Archivo,sans-serif" fill="#151515">'+(st===2?(fi?'Upper floor':'Ground floor'):'Single storey')+'</text>';});
  const sv=$('pl-svg');const W=Math.max(640,20+floors.length*(12.19*sc+30)),H=Math.max(200,60+per*2.44*sc);sv.setAttribute('viewBox','0 0 '+W+' '+H);sv.innerHTML=svg;}
document.querySelector('.ctl').addEventListener('click',(e)=>{const b=e.target.closest('button[data-k]');if(!b)return;S[b.dataset.k]=Math.max(0,Math.min(12,S[b.dataset.k]+ +b.dataset.d));if(S.m20+S.m40===0)S[b.dataset.k]=1;run();});
document.querySelectorAll('[name=st],[name=bt]').forEach(i=>i.addEventListener('change',run));run();`,
};
