import { rfq, arrow, faqHTML, GROUPS } from '../lib.mjs';
import { CATS } from '../cats.mjs';
import { CATS_MORE } from '../cats-more.mjs';
import { FIT } from './complete-equipment.mjs';

const BOQ = Object.fromEntries(FIT.map((f) => [f[0], f[3]]));
const hub = Object.fromEntries(GROUPS.map((g) => [g.id, g]));

// Flat drawn stand-in shown until the category photo exists: shelves of simple product shapes in the page's colours
const drawn = (c, w = 1200, h = 800) => {
  const { bg, ink, acc, field } = c.pal; const cols = [acc, field, ink, bg];
  let s = c.slug.length * 7 + 3; const R = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const shapes = [];
  for (let r = 0; r < 3; r++) {
    const y = 210 + r * 230;
    shapes.push(`<rect x="60" y="${y}" width="${w - 120}" height="14" fill="${ink}"/>`);
    let x = 90;
    while (x < w - 160) {
      const bw = 60 + R() * 110, bh = 70 + R() * 110, k = cols[Math.floor(R() * 3)];
      shapes.push(R() > .7 ? `<circle cx="${x + bw / 2}" cy="${y - bw / 2}" r="${bw / 2}" fill="${k}"/>` : `<rect x="${x}" y="${y - bh}" width="${bw}" height="${bh}" fill="${k}"/>`);
      x += bw + 18 + R() * 30;
    }
  }
  return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="${w}" height="${h}" fill="${field === bg ? acc : '#ffffff'}" opacity=".9"/>${shapes.join('')}</svg>`;
};

const heroCSS = {
  split: `.ch{display:grid;grid-template-columns:minmax(0,6fr) minmax(0,6fr);padding:0;min-height:min(78svh,720px)}
.ch-t{padding:clamp(40px,6vw,96px) clamp(20px,4vw,56px);display:flex;flex-direction:column;justify-content:center}
.ch .pic{min-height:420px}
@media (max-width:900px){.ch{grid-template-columns:1fr;min-height:0}.ch .pic{min-height:0;aspect-ratio:4/3}}`,
  bleed: `.ch{position:relative;padding:0;min-height:min(84svh,780px);display:flex;align-items:flex-end;overflow:hidden}
.ch .pic{position:absolute;inset:0}
.ch-t{position:relative;margin:clamp(20px,4vw,56px);background:var(--field);color:var(--field-ink);padding:clamp(28px,3.5vw,52px);max-width:640px}
.ch-t h1,.ch-t .lead,.ch-t .tlink{color:var(--field-ink)}
@media (max-width:700px){.ch{display:block;min-height:0}.ch .pic{position:relative;aspect-ratio:4/3}.ch-t{margin:0;max-width:none}}`,
  field: `.ch{background:var(--field);color:var(--field-ink);padding:clamp(48px,6vw,96px) 0 0;overflow:hidden}
.ch-g{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:clamp(24px,4vw,64px);align-items:end}
.ch-t{padding-bottom:clamp(40px,5vw,80px)}
.ch-t h1,.ch-t .lead,.ch-t .tlink{color:var(--field-ink)}
.ch .pic{aspect-ratio:4/5;margin-bottom:-1px}
@media (max-width:900px){.ch-g{grid-template-columns:1fr}.ch .pic{aspect-ratio:4/3}}`,
  banner: `.ch{padding:clamp(40px,5vw,80px) 0 0}
.ch-g{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:clamp(24px,4vw,64px);align-items:end}
.ch .lead{margin-top:0}
.ch .pic{margin-top:clamp(32px,4vw,56px);aspect-ratio:21/8}
@media (max-width:900px){.ch-g{grid-template-columns:1fr}.ch .pic{aspect-ratio:3/2}}`,
};

const lum = (h) => { const n = parseInt(h.slice(1), 16), c = [n >> 16, (n >> 8) & 255, n & 255].map((v) => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
const page = (c) => {
  const g = hub[c.group], equip = c.group === 'equip';
  const disp = c.font[0], text = (c.text || c.font)[0];
  const fonts = c.text ? `${c.font[1]}&${c.text[1]}` : c.font[1];
  const pic = `<div class="pic slot" data-img="assets/img/${c.img}" data-alt="${c.alt}">${drawn(c)}</div>`;
  const acts = `<div class="acts rv" style="--i:2"><a class="btn" href="#rfq">Get a ${equip ? 'fit-out' : ''}${equip ? '' : 'price'} quote ${arrow}</a><a class="tlink" href="#what">${equip ? 'See what ships' : 'See what we source'}</a></div>`;
  const copy = `<h1 id="h1" class="rv">${c.h1}</h1>`;
  const lead = `<p class="lead rv" style="--i:1">${c.lead}</p>`;
  const hero = {
    split: `<section class="ch" aria-labelledby="h1"><div class="ch-t">${copy}${lead}${acts}</div>${pic}</section>`,
    bleed: `<section class="ch" aria-labelledby="h1">${pic}<div class="ch-t">${copy}${lead}${acts}</div></section>`,
    field: `<section class="ch" aria-labelledby="h1"><div class="wrap ch-g"><div class="ch-t">${copy}${lead}${acts}</div>${pic}</div></section>`,
    banner: `<section class="ch" aria-labelledby="h1"><div class="wrap"><div class="ch-g">${copy}<div>${lead}${acts}</div></div>${pic}</div></section>`,
  }[c.hero];
  const items = c.items || BOQ[c.boq].map((x) => [x, '']);
  const sibs = g.cats.filter(([n, h]) => h !== c.slug + '.html');
  const P = c.pal;
  return {
    slug: c.slug, darkHeader: lum(P.bg) < .2, h1: c.h1, crumb: c.name, theme: P.acc, chopFill: P.acc, chopInk: '#fff',
    title: `${c.name} ${equip ? 'Sourcing' : 'from China'}: ${equip ? 'Complete Fit-out from China' : 'Verified Factories and QC'} | EzyChinaSourcing`,
    desc: `${c.name} sourced from verified Chinese factories for ${equip ? 'complete projects' : g.name.toLowerCase()}: ${c.lead.replace(/,? with .*$/, '').toLowerCase()}`.slice(0, 158),
    search: `${c.name} sourcing page for ${g.name.toLowerCase()}: what we source, how each order is checked, the paperwork handled and a quote form.`,
    fonts, service: { name: `${c.name} sourcing`, type: `${c.name} sourcing, quality control and shipping from China`, offers: items.map((x) => x[0]).slice(0, 8) },
    faq: c.faq,
    css: `
body{--bg:${P.bg};--ink:${P.ink};--soft:${P.ink};--accent:${P.acc};--accent-ink:${lum(P.acc) > .4 ? (lum(P.ink) < .2 ? P.ink : '#111') : '#fff'};--field:${P.field};--field-ink:${P.fieldInk};--f-display:'${disp}',system-ui,sans-serif;--f-text:'${text}',system-ui,sans-serif;--w-display:700;--track-display:-.02em;--radius:0;--ft-bg:${lum(P.ink) < lum(P.bg) ? P.ink : P.bg};--ft-ink:${lum(P.ink) < lum(P.bg) ? P.bg : P.ink};--ft-accent:${lum(P.ink) < lum(P.bg) ? P.bg : P.ink};--btn-hover:${P.ink};--btn-hover-ink:${P.bg}}
section{padding-block:clamp(72px,8vw,128px)}
h1{font-size:clamp(2.4rem,4.8vw,4.75rem);line-height:.98;max-width:16ch}
h2{font-size:clamp(2.2rem,4vw,3.75rem);line-height:1}
.lead{margin-top:26px;font-size:clamp(1.125rem,1.5vw,1.375rem);max-width:38ch}
.acts{margin-top:32px;display:flex;flex-wrap:wrap;gap:14px 26px;align-items:center}
.pic{position:relative}
${heroCSS[c.hero]}
${(c.hero === 'bleed' || c.hero === 'field') && P.field === P.acc ? `.ch-t .btn{--btn-bg:${P.fieldInk};--btn-ink:${P.field};--btn-hover:${P.ink};--btn-hover-ink:#fff}` : ''}
.what-g{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,8fr);gap:clamp(32px,5vw,80px)}
.what .intro{margin-top:16px;max-width:32ch}
.items{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:4px}
.items li{background:color-mix(in srgb,var(--ink) 7%,var(--bg));padding:22px 22px 24px;transition:background-color 200ms ease,transform 200ms var(--ease-out)}
.items b{display:block;font-family:var(--f-display);font-size:1.375rem;line-height:1.1}
.items span{display:block;margin-top:6px}
@media (hover:hover){.items li:hover{background:var(--field);color:var(--field-ink);transform:translateY(-3px)}}
.chk{background:var(--ink);color:var(--bg)}
.chk h2{color:var(--bg);max-width:12ch}
.chk-g{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:clamp(32px,5vw,80px)}
.chk .pic{margin-top:32px;aspect-ratio:4/3}
.chk dl{margin:0;display:grid;grid-template-columns:1fr 1fr;gap:36px 40px;align-content:start}
.chk dt{font-family:var(--f-display);font-size:1.5rem;color:var(--bg);line-height:1.1;padding-top:14px;position:relative}
.chk dt::before{content:"";position:absolute;left:0;top:0;width:28px;height:5px;background:${P.acc === P.ink ? P.field : P.acc}}
.chk dd{margin:8px 0 0}
.doc-g{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:clamp(32px,5vw,80px);align-items:center}
.docs{list-style:none;padding:0;margin:24px 0 0}
.docs li{padding:14px 0 14px 30px;position:relative;font-size:1.125rem}
.docs li::before{content:"";position:absolute;left:0;top:1.2em;width:14px;height:14px;background:var(--accent)}
.doc-g .pic{aspect-ratio:1}
.also{margin-top:36px}
.also p{font-weight:600}
.also div{margin-top:12px;display:flex;flex-wrap:wrap;gap:8px}
.also a{padding:9px 14px;background:color-mix(in srgb,var(--ink) 8%,var(--bg));text-decoration:none;font-size:.9375rem;transition:background-color 160ms ease,color 160ms ease}
@media (hover:hover){.also a:hover{background:var(--accent);color:#fff}}
.fq-g{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,8fr);gap:40px}
.qa{display:grid;grid-template-columns:1fr 1fr;gap:36px 48px}
.qa h3{font-size:1.3125rem;line-height:1.2;font-family:var(--f-text);font-weight:700}
.qa p{margin-top:8px}
.crfq{background:var(--field);color:var(--field-ink)}
.crfq h2,.crfq .intro{color:var(--field-ink)}
.crfq-g{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,7fr);gap:clamp(32px,5vw,80px)}
.crfq .intro{margin-top:18px;max-width:34ch}
.crfq .rfq{--accent:${P.field === P.ink ? P.acc : P.ink};--accent-ink:${lum(P.field === P.ink ? P.acc : P.ink) > .4 ? '#111' : '#fff'};--btn-hover:#fff;--btn-hover-ink:${P.ink};--focus:${P.fieldInk}}
.crfq .rfq-done{background:#fff;color:${P.ink}}
@media (max-width:900px){.what-g,.chk-g,.doc-g,.fq-g,.crfq-g{grid-template-columns:1fr}.qa{grid-template-columns:1fr}}
@media (max-width:640px){.items,.chk dl{grid-template-columns:1fr}}`,
    body: `
${hero}

<section class="wrap what" id="what" aria-labelledby="what-h">
  <div class="what-g">
    <div><h2 id="what-h" class="rv">${equip ? 'What ships in one project' : 'What we source'}</h2><p class="intro rv" style="--i:1">${equip ? 'A typical project includes these lines. Yours is priced from your own drawings, line by line, each from the factory that makes it best.' : 'From the factories that specialise in each line, to your spec, with your brand and packaging.'}</p></div>
    <ul class="items">${items.map(([n, d], i) => `<li class="rv" style="--i:${i % 2}"><b>${n}</b>${d ? `<span>${d}</span>` : ''}</li>`).join('')}</ul>
  </div>
</section>

<section class="chk" aria-labelledby="chk-h">
  <div class="wrap chk-g">
    <div><h2 id="chk-h" class="rv">How we check it</h2><div class="pic slot rv" style="--i:1" data-img="assets/img/home-inspection.jpg" data-alt="Inspector measuring a product sample against a spec sheet">${drawn(c, 800, 600)}</div></div>
    <dl>${c.checks.map(([t, d], i) => `<div class="rv" style="--i:${i % 2}"><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>
  </div>
</section>

<section class="wrap" aria-labelledby="doc-h">
  <div class="doc-g">
    <div>
      <h2 id="doc-h" class="rv">Paperwork we handle</h2>
      <ul class="docs">${c.docs.map((d) => `<li class="rv">${d}</li>`).join('')}</ul>
      <div class="also rv"><p>More for ${g.name.toLowerCase()}</p><div>${sibs.slice(0, 6).map(([n, h]) => `<a href="${h}">${n}</a>`).join('')}<a href="${g.hub}">All ${g.name.toLowerCase()}</a></div></div>
    </div>
    <div class="pic slot rv" data-img="assets/img/home-loading.jpg" data-alt="Cartons stacked inside a shipping container ready for loading">${drawn(c, 800, 800)}</div>
  </div>
</section>

<section class="wrap" aria-labelledby="faq-h">
  <div class="fq-g"><h2 id="faq-h" class="rv">Common questions</h2><div class="qa">${faqHTML(c.faq, 'rv')}</div></div>
</section>

<section class="crfq" id="rfq" aria-labelledby="rfq-h">
  <div class="wrap crfq-g">
    <div><h2 id="rfq-h">${equip ? 'Send the plan' : 'Tell us what to make'}</h2><p class="intro">${equip ? 'Drawings, a room list or a quote you want to beat. We reply within one working day with questions and a first bill of quantities.' : 'Links, photos or a spec. We reply within one working day with questions, a first price range and a plan.'}</p></div>
    ${rfq({ id: 'rfq-' + c.slug, product: '', placeholder: `${c.name}: ${items.slice(0, 3).map((x) => x[0].toLowerCase()).join(', ')}…` })}
  </div>
</section>`,
  };
};

export default [...CATS, ...CATS_MORE].map(page);
