{
  document.documentElement.classList.add('js');
  // Industries menu
  const mb = document.querySelector('.menu-btn'), mp = document.getElementById('menu-panel');
  if (mb && mp) {
    const set = (o) => { mb.setAttribute('aria-expanded', o); mp.hidden = !o; };
    mb.addEventListener('click', (e) => { e.stopPropagation(); set(mp.hidden); });
    document.addEventListener('click', (e) => { if (!mp.contains(e.target)) set(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !mp.hidden) { set(false); mb.focus(); } });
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
        if (ep) { const r = await fetch(ep, { method: 'POST', body: new FormData(f), headers: { Accept: 'application/json' } }); if (!r.ok) throw 0;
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
  const hg = location.hash.match(/^#g-(\w+)/); if (hg) document.querySelector(`[aria-controls="more-${hg[1]}"]`)?.click();
  // Header gains a slight blur once the page moves under it
  const hd = document.querySelector('.hd');
  if (hd) { const st = () => hd.classList.toggle('stuck', scrollY > 8); addEventListener('scroll', st, { passive: true }); st(); }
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
