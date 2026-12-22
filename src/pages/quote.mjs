import { rfq, EMAIL, PHONE, GROUPS } from '../lib.mjs';
const C = { bg: '#f4f1ec', ink: '#1c1412', red: '#dc1928', sf: '#e8e2d8', soft: '#5a4c46', sl: '#4a6f84' };
const extra = `
  <div class="fld"><label for="q-cat">Category</label><select id="q-cat" name="category"><option value="">Choose one</option>${(() => { const seen = new Set(); return GROUPS.map((g) => `<optgroup label="${g.name}">${g.cats.filter(([n]) => !seen.has(n) && seen.add(n)).map(([n]) => `<option>${n}</option>`).join('')}</optgroup>`).join(''); })()}<option>Something else</option></select></div>
  <div class="fld"><label for="q-type">You are</label><select id="q-type" name="buyer"><option value="">Choose one</option><option>Wholesaler or distributor</option><option>Online seller</option><option>Retailer</option><option>Contractor or developer</option><option>Starting a new business</option><option>Other</option></select></div>
  <div class="fld"><label for="q-when">When do you need it?</label><select id="q-when" name="timeline"><option>As soon as possible</option><option>In 1 to 3 months</option><option>In 3 to 6 months</option><option>Just pricing for now</option></select></div>
  <div class="fld"><label for="q-bud">Budget <span class="hint">(optional)</span></label><input id="q-bud" name="budget" placeholder="e.g. US$15,000 for the first order"></div>`;
export default {
  slug: 'quote', h1: 'Request a sourcing quote', crumb: 'Request a quote', theme: C.red, chopFill: C.red, chopInk: '#fff',
  title: 'Request a Free Sourcing Quote from China | EzyChinaSourcing',
  desc: 'Tell us what you want to buy from China. Free quote request: matched factories, prices and a shipping plan, with a reply within one working day.',
  search: 'Quote request page for a China sourcing agent, with a form for product, quantity, destination, category and timeline, and a short list of what happens after you send it. Warm paper look in red and ink.',
  fonts: 'family=Inter+Tight:wght@400;500;600;700',
  service: { name: 'Sourcing quote', type: 'Free sourcing quote request' },
  faq: [],
  css: `
.qd{aspect-ratio:4/5;max-width:360px;margin-bottom:28px}
body{--bg:${C.bg};--ink:${C.ink};--soft:${C.soft};--accent:${C.red};--accent-ink:#fff;--f-display:'Inter Tight',system-ui,sans-serif;--f-text:'Inter Tight',system-ui,sans-serif;--track-display:-.045em;--radius:0;--ft-bg:${C.ink};--ft-ink:${C.bg};--ft-accent:#fff;--field-bg:#fff;--field-line:#cfc6b8}
.q{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,4fr);gap:clamp(40px,6vw,96px);padding-block:clamp(32px,5vw,72px) clamp(80px,9vw,140px)}
.q h1{font-size:clamp(2.75rem,6vw,6rem);line-height:.92;max-width:10ch}
.q .lead{font-size:clamp(1.125rem,1.4vw,1.375rem);max-width:44ch;margin:22px 0 40px}
.q .rfq-done{background:${C.sf}}
aside{background:${C.ink};color:${C.bg};padding:clamp(24px,3vw,44px);align-self:start;position:sticky;top:108px}
aside h2{font-size:clamp(1.75rem,2.4vw,2.25rem);color:#fff}
aside ol{margin-top:20px;display:grid;gap:18px}
aside li b{display:block;color:#fff;font-size:1.125rem}
aside li span{display:block;color:#d9cfc8;margin-top:4px}
aside .ct{margin-top:32px}
aside .ct a{display:block;color:#fff;font-size:1.125rem;font-weight:600;text-decoration:none;padding:4px 0}
@media (hover:hover){aside .ct a:hover{text-decoration:underline}}
aside small{display:block;margin-top:10px;color:#bfb3ab;font-size:.875rem}
aside .tips{margin-top:28px}
aside .tips h3{font-size:1.125rem;color:#fff;letter-spacing:-.01em}
aside .tips ul{margin-top:10px;display:grid;gap:6px}
aside .tips li{padding-left:18px;position:relative;color:#d9cfc8}
aside .tips li::before{content:"";position:absolute;left:0;top:.6em;width:8px;height:8px;background:${C.red}}
@media (max-width:900px){.q{grid-template-columns:1fr}aside{position:static}}`,
  body: `
<div class="wrap q">
  <section aria-labelledby="h1" style="padding:0">
    <h1 id="h1"><span class="mask"><span>Request a</span></span><span class="mask" style="--i:1"><span>sourcing quote</span></span></h1>
    <p class="lead rv" style="--i:2">Tell us what you want to buy and where it goes. It is free, there is no obligation, and a sourcing specialist replies within one working day.</p>
    ${rfq({ id: 'rfq-q', extra })}
  </section>
  <aside class="rv" style="--i:2" aria-labelledby="next-h">
    <div class="qd slot" data-img="assets/img/quote-desk.jpg" data-alt="Desk with product samples, a spec sheet with notes and a tape measure"><svg viewBox="0 0 400 500" aria-hidden="true"><rect width="400" height="500" fill="#d7d0c1"/><rect x="60" y="80" width="190" height="250" fill="#fff"/><rect x="230" y="300" width="110" height="110" fill="#dc1928"/></svg></div>
    <h2 id="next-h">What happens next</h2>
    <ol>
      <li><b>Within one working day</b><span>We reply with questions, a first price range or a plan.</span></li>
      <li><b>In about a week</b><span>Matched, checked factories with comparable quotes side by side.</span></li>
      <li><b>When you are ready</b><span>Samples, then a written fee and order plan before you commit.</span></li>
    </ol>
    <div class="tips"><h3>Helpful to include</h3><ul><li>Links or photos of the product</li><li>Size, material, colour or a spec sheet</li><li>Your target price per unit</li><li>Any certificates your market needs</li></ul></div>
    <div class="ct"><a href="mailto:${EMAIL}">${EMAIL}</a><a href="tel:${PHONE.replace(/\s/g, '')}">${PHONE}</a><small>Placeholder contact details, to be replaced before launch.</small></div>
  </aside>
</div>`,
};
