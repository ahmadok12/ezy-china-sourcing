// Sends a quote form, with optional photos, to the Google Apps Script in data-endpoint.
// Resolves only when the script answers that it has the request; anything else throws.
const sendEnquiry = async (form, files = []) => {
  // Photos are shrunk to 1600 px JPEGs first, which also drops location data
  const shrink = async (file) => {
    const bmp = await createImageBitmap(file), k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height)), c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(bmp.width * k)); c.height = Math.max(1, Math.round(bmp.height * k));
    const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(bmp, 0, 0, c.width, c.height); bmp.close();
    return { data: c.toDataURL('image/jpeg', .84).split(',')[1] };
  };
  const { trap = '', ...fields } = Object.fromEntries(new FormData(form)), images = [];
  for (const f of files) images.push(await shrink(f));
  // The same id goes with every retry of the same request, so it is never recorded twice
  const same = JSON.stringify([fields, files.map((f) => f.name + f.size)]);
  if (form.sentKey !== same) { form.sentKey = same; form.sentId = Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 12); }
  // A plain text body keeps this a simple request: Apps Script cannot answer a CORS preflight
  const r = await fetch(form.dataset.endpoint, { method: 'POST', body: JSON.stringify({ id: form.sentId, trap, fields, images, page: location.origin + location.pathname }), signal: AbortSignal.timeout(90000) });
  if (!r.ok || (await r.json()).ok !== true) throw new Error('not accepted');
};
{
  document.documentElement.classList.add('js');
  // Main menu. Wide screens: panels open on hover or click. Narrow screens: one list, panels open in place.
  const hd = document.querySelector('.hd'), list = document.getElementById('nav-list'), nm = hd?.querySelector('.nm');
  if (list) {
    const wide = matchMedia('(min-width:1240px)'), mouse = matchMedia('(hover:hover) and (pointer:fine)');
    const items = [...list.querySelectorAll('button.nb')].map((b) => ({ b, li: b.parentElement, p: document.getElementById(b.getAttribute('aria-controls')) }));
    let timer = 0, cur = null, hovered = 0;
    const show = (it) => {
      clearTimeout(timer);
      if (it === cur) return;
      // Going straight from one panel to the next: swap without the entrance movement
      hd.classList.toggle('sw', !!(cur && it && wide.matches));
      for (const x of items) { x.p.hidden = x !== it; x.b.setAttribute('aria-expanded', x === it); }
      cur = it;
    };
    const drawer = (o) => { list.classList.toggle('open', o); nm.setAttribute('aria-expanded', o); document.documentElement.classList.toggle('nav-open', o); if (!o) show(null); };
    const close = () => { show(null); if (nm.getAttribute('aria-expanded') === 'true') drawer(false); };
    for (const it of items) {
      it.b.addEventListener('click', () => {
        // A click right after the panel opened on hover must not close it again
        if (it === cur && performance.now() - hovered < 500) return;
        show(it === cur ? null : it);
        if (cur && !wide.matches) it.b.scrollIntoView({ block: 'nearest' });
      });
      it.li.addEventListener('pointerenter', (e) => { if (!wide.matches || !mouse.matches || e.pointerType !== 'mouse') return; clearTimeout(timer); if (it !== cur) timer = setTimeout(() => { hovered = performance.now(); show(it); }, cur ? 60 : 110); });
      it.li.addEventListener('pointerleave', (e) => { if (!wide.matches || e.pointerType !== 'mouse') return; clearTimeout(timer); timer = setTimeout(() => { if (!it.p.contains(document.activeElement)) show(null); }, 260); });
    }
    nm.addEventListener('click', () => drawer(nm.getAttribute('aria-expanded') !== 'true'));
    document.addEventListener('click', (e) => { if (!hd.contains(e.target)) close(); });
    list.addEventListener('click', (e) => { if (e.target.closest('a')) close(); });
    hd.addEventListener('focusout', (e) => { if (e.relatedTarget && !hd.contains(e.relatedTarget)) close(); else if (wide.matches && cur && e.relatedTarget && !cur.li.contains(e.relatedTarget)) show(null); });
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      if (cur) { const b = cur.b; show(null); b.focus(); } else if (nm.getAttribute('aria-expanded') === 'true') { drawer(false); nm.focus(); }
    });
    wide.addEventListener('change', close);
  }
  // Reveal on scroll, once
  const els = document.querySelectorAll('.rv,.mask');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => { for (const en of es) if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach((el) => io.observe(el));
  } else els.forEach((el) => el.classList.add('in'));
  // RFQ forms: post to data-endpoint when wired, otherwise show the preview notice
  for (const f of document.querySelectorAll('form.rfq')) {
    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      let ok = true;
      for (const inp of f.querySelectorAll('[required]')) {
        const bad = !inp.value.trim() || (inp.type === 'email' && !/^\S+@\S+\.\S+$/.test(inp.value));
        inp.setAttribute('aria-invalid', bad);
        const er = document.getElementById(inp.id + '-err');
        if (er) er.textContent = bad ? (inp.type === 'email' ? 'Enter an email we can reply to, like name@company.com' : 'Please fill this in so we can quote accurately') : '';
        if (bad && ok) { inp.focus(); ok = false; }
      }
      if (!ok) return;
      const done = f.querySelector('.rfq-done'), btn = f.querySelector('button[type=submit]');
      const ep = f.dataset.endpoint;
      btn.disabled = true; btn.textContent = 'Sending…';
      try {
        if (ep) { await sendEnquiry(f);
          done.textContent = 'Thanks. Your request is with our sourcing team and you will hear back by email within one working day.'; }
        else done.textContent = 'Preview only: this form is not connected yet, so nothing was sent. Once it is wired to your inbox, requests will arrive there.';
        done.hidden = false; done.focus();
      } catch { done.textContent = 'That did not go through. Please try again, or email us directly.'; done.hidden = false; }
      btn.disabled = false; btn.textContent = btn.dataset.label;
    });
  }
  // quote.html?item=Pet%20supplies preselects the category from a menu link
  const it = new URLSearchParams(location.search).get('item'), cat = document.getElementById('q-cat');
  if (it && cat) { const o = [...cat.options].find((x) => x.text === it); if (o) cat.value = o.text; }
  // quote.html?product=... carries the home enquiry over when the dialog script is not available
  const pq = new URLSearchParams(location.search).get('product'), pt = document.getElementById('rfq-q-prod');
  if (pq && pt && !pt.value) pt.value = pq;
  // Home: "more categories" toggles
  for (const b of document.querySelectorAll('.more-b')) {
    const list = document.getElementById(b.getAttribute('aria-controls')), t = b.querySelector('span');
    b.addEventListener('click', () => { const open = b.getAttribute('aria-expanded') !== 'true';
      b.setAttribute('aria-expanded', open); list.classList.toggle('open', open);
      list.querySelectorAll('.rv').forEach((el) => el.classList.add('in'));
      t.textContent = open ? 'Show fewer categories' : `Show ${b.dataset.n} more categories`; });
  }
  // Open the right group when arriving from an "All categories" link
  const group = () => { const m = location.hash.match(/^#g-(\w+)/), b = m && document.querySelector(`[aria-controls="more-${m[1]}"]`); if (b?.getAttribute('aria-expanded') === 'false') b.click(); };
  group(); addEventListener('hashchange', group);
  // Ship route in the shipping section
  const sb = document.querySelector('.sb');
  if (sb) {
    const ship = sb.querySelector('.sb-ship'), ports = [...sb.querySelectorAll('.sb-p')];
    let tick = false;
    const draw = () => { tick = false;
      const r = sb.parentElement.getBoundingClientRect(), a = innerHeight * .8, p = Math.min(1, Math.max(0, (a - r.top) / (a + r.height * .5 - innerHeight * .3)));
      const px = p * (sb.clientWidth - 40 - ship.clientWidth);
      sb.style.setProperty('--px', px.toFixed(1) + 'px');
      for (const el of ports) el.classList.toggle('on', p >= +el.dataset.x - 0.001); };
    addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(draw); } }, { passive: true });
    addEventListener('resize', draw); draw();
  }
  const y = document.getElementById('yr'); if (y) y.textContent = new Date().getFullYear();
}
{
  // Image slots: drawn placeholder stays until the real photo exists at data-img
  for (const s of document.querySelectorAll('[data-img]')) {
    const im = new Image();
    im.onload = () => { im.alt = s.dataset.alt || ''; im.className = 'slot-img'; s.classList.add('has-img'); s.replaceChildren(im); };
    im.src = s.dataset.img;
  }
}
{
  // One row per visit in the Google Sheet: country, city, landing page, source and device.
  // The IP address goes to the location service only and is not recorded. No cookies.
  const ep = document.querySelector('form[data-endpoint]')?.dataset.endpoint;
  let seen = true;
  try { seen = sessionStorage.getItem('visit'); if (ep && !seen) sessionStorage.setItem('visit', '1'); } catch { /* storage blocked: do not count every page */ }
  if (ep && !seen && !navigator.webdriver) {
    const look = async (url) => {
      const r = await fetch(url, { signal: AbortSignal.timeout(4000) }), d = await r.json();
      if (!r.ok || !d.country) throw new Error('no location');
      return { country: d.country, city: d.city || '' };
    };
    (async () => {
      // ipwho.is allows 1,000 lookups a day per website; GeoJS covers the rest
      const at = await look('https://ipwho.is/?fields=success,country,city').catch(() => look('https://get.geojs.io/v1/ip/geo.json')).catch(() => ({}));
      const from = new URLSearchParams(location.search).get('utm_source') || (document.referrer && new URL(document.referrer).host !== location.host ? new URL(document.referrer).host : '');
      await fetch(ep, { method: 'POST', keepalive: true, body: JSON.stringify({ kind: 'visit', ...at, page: location.pathname, from, device: matchMedia('(pointer:coarse)').matches ? (Math.min(screen.width, screen.height) < 600 ? 'Phone' : 'Tablet') : 'Computer', language: navigator.language }) });
    })().catch(() => {});
  }
}
