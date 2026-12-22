import { existsSync, readFileSync } from 'node:fs';
import { rfq, arrow, GROUPS, esc } from '../lib.mjs';
import { CATS } from '../cats.mjs';
import { CATS_MORE } from '../cats-more.mjs';
import { DETAIL } from '../detail/index.mjs';

const root = new URL('../../', import.meta.url);
const CLOSE = JSON.parse(readFileSync(new URL('../detail/closeups.json', import.meta.url), 'utf8'));
const ALL = [...CATS, ...CATS_MORE];
const bySlug = Object.fromEntries(ALL.map((c) => [c.slug, c]));
const hub = Object.fromEntries(GROUPS.map((g) => [g.id, g]));

// Colour helpers: every text and background pair is pushed to a readable contrast
const rgb = (h) => { if (h.length === 4) h = '#' + [...h.slice(1)].map((x) => x + x).join(''); const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const lum = (h) => { const c = rgb(h).map((v) => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
const mix = (a, b, t) => { const x = rgb(a), y = rgb(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
const fit = (c, against, min = 4.6) => { const to = lum(against) > .3 ? '#000000' : '#ffffff'; let o = c; for (let t = 0; ratio(o, against) < min && t < 1; t += .04) o = mix(c, to, t); return o; };
const inkOn = (c) => (ratio('#ffffff', c) >= 4.5 ? '#ffffff' : ratio('#111111', c) >= ratio('#ffffff', c) ? '#111111' : '#ffffff');

// Photo slots: 1 factory, 2 product, 3 check, 4 packing (assets/img/detail/<slug>-<n>.webp, 1200 by 800).
// Until a page has them, product and check use close-ups of the category photo and the other two sections run without one.
const shot = (c, n) => {
  const f = `assets/img/detail/${c.slug}-${n}.webp`;
  if (existsSync(new URL(f, root))) return img(f, DETAIL[c.slug].shots[n - 1], 1200, 800);
  const k = { 2: 1, 3: 2 }[n];
  return k ? img(`assets/img/detail/${c.slug}-close-${k}.webp`, CLOSE[c.slug][k - 1], 900, 600) : '';
};
const img = (src, alt, w, h, eager) => `<figure class="ph"><img src="${src}" alt="${esc(alt)}" width="${w}" height="${h}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async"></figure>`;

const tick = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="m4 10.5 4 4 8-9" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
const stop = '<svg viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="8.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M5 17 17 5" stroke="currentColor" stroke-width="1.8"/></svg>';
const plus = '<svg viewBox="0 0 22 22" aria-hidden="true"><path d="M11 3v16M3 11h16" stroke="currentColor" stroke-width="1.8"/></svg>';
const weeks = ([a, b]) => (a === b ? `${a} week${a > 1 ? 's' : ''}` : `${a} to ${b} weeks`);

const page = (c) => {
  const d = DETAIL[c.slug], g = hub[c.group], equip = c.group === 'equip', P = c.pal;
  const low = c.name.replace(/^(?!CNC|LED)./, (x) => x.toLowerCase());
  const items = d.items || c.items, faq = [...d.faq, ...c.faq];
  const disp = c.font[0], text = (c.text || c.font)[0], fonts = c.text ? `${c.font[1]}&${c.text[1]}` : c.font[1];
  const bgLight = lum(P.bg) > .3, dark = bgLight ? P.ink : mix(P.bg, '#000000', .35), darkInk = bgLight ? P.bg : P.ink;
  const field = fit(P.field, P.fieldInk), accent = fit(P.acc, inkOn(P.acc)), accT = fit(P.acc, mix(P.bg, P.ink, .06));
  // On a field that is close to the accent the button takes the field's text colour instead
  const fBtn = ratio(accent, field) >= 1.8 ? [accent, inkOn(accent)] : [P.fieldInk, field];
  const [radius, rImg] = { wholesale: ['4px', '6px'], ecom: ['12px', '20px'], equip: ['0px', '0px'] }[c.group];

  const crumb = `<nav class="crumb" aria-label="Breadcrumb"><ol><li><a href="index.html">Home</a></li><li><a href="${g.hub}">${g.name}</a></li><li aria-current="page">${c.name}</li></ol></nav>`;
  const h1 = `<h1 id="h1">${d.h1}</h1>`, lead = `<p class="lead">${c.lead}</p>`;
  const acts = `<div class="acts"><a class="btn" href="#rfq">Get a ${equip ? 'project' : 'price'} quote ${arrow}</a><a class="tlink" href="#range">See ${equip ? 'what ships' : 'the range'}</a></div>`;
  const pic = img(`assets/img/${c.img}`, c.alt, 1248, 832, true);
  const hero = {
    split: `<div class="ch-t">${crumb}${h1}${lead}${acts}</div>${pic}`,
    bleed: `${pic}<div class="ch-t">${crumb}${h1}${lead}${acts}</div>`,
    field: `<div class="wrap"><div class="ch-t">${crumb}${h1}${lead}${acts}</div>${pic}</div>`,
    banner: `<div class="wrap">${crumb}<div class="bn">${h1}<div>${lead}${acts}</div></div>${pic}</div>`,
  }[c.hero];

  // Order plan: typical weeks, laid end to end at their longest
  const steps = [['Quote and factory shortlist', [1, 1]], ['Samples', d.sample], ['Production', d.prod], ['Inspection and loading', [1, 1]], ['Sea freight', [3, 6]]];
  const total = steps.reduce((t, s) => [t[0] + s[1][0], t[1] + s[1][1]], [0, 0]);
  let at = 0;
  const gantt = steps.map(([n, w]) => { const s = at; at += w[1]; return `<li><span class="g-n">${n}</span><span class="g-t"><span class="g-b" style="--s:${s};--w:${w[1]};--t:${total[1]}">${weeks(w)}</span></span></li>`; }).join('');

  const factory = shot(c, 1), packing = shot(c, 4);
  const mk = [['United States', d.mk.us], ['European Union', d.mk.eu], ['United Kingdom', d.mk.uk], ['Other markets', d.mk.other]];
  const full = d.title.length > 62 ? d.title.replace(/ \| EzyChinaSourcing$/, '') : d.title;

  return {
    slug: c.slug, h1: d.h1, crumb: c.name, parent: { name: g.name, href: g.hub }, og: `img/${c.img}`, theme: P.acc, chopFill: P.acc, chopInk: '#fff',
    title: full, desc: d.desc,
    search: `${c.name} sourcing page for ${g.name.toLowerCase()}: product range, factory towns, spec choices, checks, paperwork by market, order plan and a quote form.`,
    fonts, assets: ['cat'], faq,
    service: { name: `${c.name} sourcing from China`, type: `${c.name} sourcing, quality control and shipping from China`, offers: items.map((x) => x[0]) },
    css: `
body{--bg:${P.bg};--ink:${P.ink};--soft:${P.ink};--accent:${accent};--accent-ink:${inkOn(accent)};--accent-t:${accT};--field:${field};--field-ink:${P.fieldInk};--dark:${dark};--dark-ink:${darkInk};--tint:${mix(P.bg, P.ink, .06)};--line:${mix(P.bg, P.ink, .2)};--f-display:'${disp}',system-ui,sans-serif;--f-text:'${text}',system-ui,sans-serif;--w-display:700;--track-display:-.02em;--radius:${radius};${disp === 'Unbounded' ? '--ft-size:8.2vw;--ft-max:8.5rem;' : ''}--r-img:${rImg};--ft-bg:${dark};--ft-ink:${darkInk};--ft-accent:${darkInk};--btn-hover:${P.ink};--btn-hover-ink:${P.bg}}
.ch-field .btn,.ch-bleed .btn{--btn-bg:${fBtn[0]};--btn-ink:${fBtn[1]};--btn-hover:${P.fieldInk};--btn-hover-ink:${field}}
.ch-field,.ch-bleed .ch-t,.choices,.crfq{--focus:${P.fieldInk}}
.crfq .fld input,.crfq .fld textarea{--field-ink:#17181b}
.crfq .rfq{--btn-bg:${fBtn[0]};--btn-ink:${fBtn[1]};--btn-hover:${P.fieldInk};--btn-hover-ink:${field};--err:${lum(field) < .3 ? '#ffd2d2' : '#7a0010'}}`,
    body: `<div class="pg-cat">
<section class="ch ch-${c.hero}" aria-labelledby="h1">${hero}</section>

<section class="wrap facts" aria-label="Order facts"><dl>
  <div><dt>Typical minimum</dt><dd>${d.moq}</dd></div>
  <div><dt>Production time</dt><dd>${weeks(d.prod)}</dd></div>
  <div><dt>Usual loading port</dt><dd>${d.port}</dd></div>
  <div><dt>Common tariff headings (HS)</dt><dd class="num">${d.hs}</dd></div>
</dl></section>

<nav class="jump" aria-label="On this page"><div class="wrap"><a href="#range">Range</a><a href="#factories">Factories</a><a href="#choices">Spec choices</a><a href="#checks">Checks</a><a href="#paperwork">Paperwork</a><a href="#plan">Order plan</a><a href="#questions">Questions</a><a class="jq" href="#rfq">Get a quote</a></div></nav>

<section class="wrap" aria-labelledby="ov-h">
  <div class="ov-g"><div><h2 id="ov-h">${equip ? 'How a project works' : `Buying ${low} from China`}</h2><p>${d.intro}</p></div>${shot(c, 2)}</div>
</section>

<section class="range" id="range" aria-labelledby="range-h"><div class="wrap">
  <div class="sec-h"><h2 id="range-h">${equip ? 'What ships in one project' : `${c.name} we source`}</h2><p>${equip ? 'Priced from your drawings, line by line, each from the factory that makes it best.' : 'Each line comes from a factory that specialises in it, made to your spec, with your brand and packaging if you want them.'}</p></div>
  <ul class="items">${items.map(([n, x]) => `<li><b>${n}</b><span>${x}</span></li>`).join('')}</ul>
</div></section>

<section class="wrap" id="factories" aria-labelledby="fac-h">
  <div class="sec-h"><h2 id="fac-h">Where in China it is made</h2><p>Chinese industry clusters by town. Going to the right one means better prices, more choice and factories that know your product.</p></div>
  <div class="mk-g${factory ? ' has-ph' : ''}"><ul class="hubs">${d.hubs.map(([a, b, x]) => `<li><b>${a}</b><span>${b}</span><p>${x}</p></li>`).join('')}</ul>${factory}</div>
</section>

<section class="choices${ratio(field, dark) < 1.2 ? ' light' : ''}" id="choices" aria-labelledby="cho-h"><div class="wrap">
  <div class="sec-h"><h2 id="cho-h">Choices that set the price</h2><p>Settle these before you compare quotes. Two factories quoting different specs will never give you a fair comparison.</p></div>
  <table><thead><tr><th scope="col">Decide</th><th scope="col">Your options</th><th scope="col">What it changes</th></tr></thead><tbody>${d.specs.map(([a, b, x]) => `<tr><th scope="row">${a}</th><td data-l="Options">${b}</td><td data-l="Changes">${x}</td></tr>`).join('')}</tbody></table>
</div></section>

<section class="chk" id="checks" aria-labelledby="chk-h"><div class="wrap chk-g">
  <div class="chk-l"><h2 id="chk-h">How we check ${equip ? 'the equipment' : 'your order'}</h2><p>We inspect finished goods at the factory, before you pay the balance. You get photos, readings and a clear pass or fail.</p>${shot(c, 3)}</div>
  <dl>${c.checks.map(([t, x], i) => `<div><dt>${t}</dt><dd>${x}</dd><dd class="stop">${stop}<span><strong>What stops the order:</strong> ${d.fails[i]}.</span></dd></div>`).join('')}</dl>
</div></section>

<section class="wrap" id="paperwork" aria-labelledby="doc-h">
  <div class="sec-h"><h2 id="doc-h">Paperwork for your market</h2><p>What buyers of ${low} are most often asked for. We confirm the exact list for your product and country before you order.</p></div>
  <div class="mkts">${mk.map(([n, l]) => `<div><h3>${n}</h3><ul>${l.map((x) => `<li>${x}</li>`).join('')}</ul></div>`).join('')}</div>
  <div class="files"><h3>Documents we collect for you</h3><ul>${c.docs.map((x) => `<li>${tick}<span>${x}</span></li>`).join('')}</ul><small>Rules and duty rates change, and the importer is responsible in law for meeting them. Treat this as a starting checklist and not as legal advice.</small></div>
</section>

<section class="plan" id="plan" aria-labelledby="plan-h"><div class="wrap">
  <div class="sec-h"><h2 id="plan-h">Plan ${total[0]} to ${total[1]} weeks for a first order</h2><p>Typical times when goods go by sea. Repeat orders skip samples, and air freight replaces weeks at sea with days.</p></div>
  <ol class="gantt">${gantt}</ol>
  <div class="plan-n"><div><h3>Filling the container</h3><p>${d.load}</p></div><div><h3>Paying safely</h3><p>Most factories ask for about 30% to start and 70% after inspection. We advise you not to release the balance until the goods have passed.</p></div><div><h3>Factory holidays</h3><p>Lunar New Year closes most factories for two to four weeks in January or February. Book early if your dates fall near it.</p></div></div>
  ${packing}
</div></section>

<section class="wrap" id="questions" aria-labelledby="faq-h">
  <div class="fq-g"><div><h2 id="faq-h">Questions buyers ask</h2><p>Need something more specific? <a href="#rfq">Send it with your request</a> and we will answer in our reply.</p></div>
  <div class="qa">${faq.map(([q, a], i) => `<details${i ? '' : ' open'}><summary><h3>${q}</h3>${plus}</summary><p>${a}</p></details>`).join('')}</div></div>
</section>

<section class="wrap rel" aria-labelledby="rel-h">
  <h2 id="rel-h">Often sourced together</h2>
  <ul>${d.rel.split(' ').map((s) => bySlug[s]).map((r) => `<li><a href="${r.slug}.html">${img(`assets/img/${r.img}`, r.alt, 1248, 832)}<b>${r.name}</b></a></li>`).join('')}</ul>
  <a class="tlink hubl" href="${g.hub}">See everything for ${g.name.replace(/^Amazon/, 'amazon').replace(/^(?!amazon)./, (x) => x.toLowerCase()).replace('amazon', 'Amazon')}</a>
</section>

<section class="crfq" id="rfq" aria-labelledby="rfq-h"><div class="wrap crfq-g">
  <div><h2 id="rfq-h">${equip ? 'Send us the plan' : `Get a quote for ${low}`}</h2><p class="intro">We reply within one working day with questions, a first price range and a plan.</p>
  <ul class="bring">${(equip ? ['A floor plan, room list or drawing', 'Your country, voltage and opening date', 'A quote you want us to beat, if you have one'] : ['A link, photo or spec of the product', 'Rough quantity and your country', 'Any brand, packaging or certificate you need']).map((x) => `<li>${x}</li>`).join('')}</ul></div>
  ${rfq({ id: 'rfq-' + c.slug, product: '', placeholder: `${c.name}: ${items.slice(0, 3).map((x) => x[0].toLowerCase()).join(', ')}…` })}
</div></section>
</div>`,
  };
};

export default ALL.map(page);
