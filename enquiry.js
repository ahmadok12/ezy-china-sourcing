// Hero enquiry bar, photo attachments and the three step sourcing dialog. Loaded on the homepage only.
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
  // The script needs an email, so a WhatsApp only request carries your own labelled address
  if (!fields.email.trim()) fields.email = window.SITE.noEmail;
  for (const f of files) images.push(await shrink(f));
  // The same id goes with every retry of the same request, so it is never recorded twice
  const same = JSON.stringify([fields, files.map((f) => f.name + f.size)]);
  if (form.sentKey !== same) { form.sentKey = same; form.sentId = Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 12); }
  // A plain text body keeps this a simple request: Apps Script cannot answer a CORS preflight
  const r = await fetch(window.SITE.endpoint, { method: 'POST', body: JSON.stringify({ id: form.sentId, trap, fields, images, page: location.origin + location.pathname, visit: window.visitInfo?.() }), signal: AbortSignal.timeout(90000) });
  if (!r.ok || (await r.json()).ok !== true) throw new Error('not accepted');
};
// Home hero: enquiry bar, attachments, quote dialog and picture motion. No dependencies.
{
  const $ = (id) => document.getElementById(id);
  const bar = $('eq'), input = $('eq-p'), dlg = $('qd');
  const form = $('qd-f'), calm = matchMedia('(prefers-reduced-motion: reduce)');
  const DEF = input.placeholder;

  // Rotating examples: stop for good as soon as the visitor focuses or types
  const ph = $('eq-ph'), txt = ph.firstElementChild;
  if (!calm.matches && !input.value) {
    const ex = [DEF, 'Source 500 stainless steel bottles', 'Paste an Alibaba product link', 'Upload a product photo', 'Find a furniture manufacturer', 'Source equipment for my gym', 'Find a private-label supplier'];
    let i = 0;
    input.parentElement.classList.add('rot'); ph.hidden = false;
    const timer = setInterval(() => {
      if (document.hidden) return;
      ph.classList.add('out');
      setTimeout(() => { txt.textContent = ex[i = (i + 1) % ex.length]; ph.classList.add('pre'); ph.classList.remove('out'); void ph.offsetWidth; ph.classList.remove('pre'); }, 280);
    }, 3200);
    const stop = () => { clearInterval(timer); ph.remove(); input.parentElement.classList.remove('rot'); };
    for (const e of ['focus', 'input']) input.addEventListener(e, stop, { once: true });
    if (document.activeElement === input) stop();
  }

  // Attachments: one list, drawn in the bar and in the dialog
  const files = [], MAX = 8, MB = 10, lists = [$('eq-th'), $('qd-th')], msgs = [$('eq-m'), $('qd-m')], pick = $('eq-file');
  const cross = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';
  const thumb = (f) => {
    const li = document.createElement('li'), im = new Image(), b = document.createElement('button');
    im.src = f.url; im.alt = f.file.name; b.type = 'button'; b.innerHTML = cross; b.setAttribute('aria-label', 'Remove ' + f.file.name);
    b.addEventListener('click', () => {
      const list = li.parentElement, at = [...list.children].indexOf(li);
      files.splice(files.indexOf(f), 1);
      for (const el of f.els) { el.classList.add('bye'); setTimeout(() => el.remove(), calm.matches ? 0 : 220); }
      setTimeout(() => URL.revokeObjectURL(f.url), 400);
      say('');
      const next = [...list.children].filter((x) => !x.classList.contains('bye'));
      (next[Math.min(at, next.length - 1)]?.querySelector('button') || (list === lists[0] ? $('eq-a') : $('qd-add'))).focus();
    });
    li.append(im, b); return li;
  };
  const say = (t) => msgs.forEach((m) => { m.textContent = t; });
  const add = (fl) => {
    const bad = []; let over = false;
    for (const file of fl) {
      if (!/^image\/(jpeg|png|webp|gif|avif|bmp)$/.test(file.type)) { bad.push(file.name + ' is not a supported image (use JPG, PNG or WebP).'); continue; }
      if (file.size > MB * 1048576) { bad.push(file.name + ' is larger than ' + MB + ' MB.'); continue; }
      if (files.some((f) => f.file.name === file.name && f.file.size === file.size)) continue;
      if (files.length >= MAX) { over = true; continue; }
      const f = { file, url: URL.createObjectURL(file) };
      f.els = lists.map(() => thumb(f)); files.push(f); lists.forEach((l, i) => l.append(f.els[i]));
    }
    if (over) bad.push('You can attach up to ' + MAX + ' images.');
    say(bad.join(' '));
  };
  pick.addEventListener('change', () => { add(pick.files); pick.value = ''; });
  for (const b of ['eq-a', 'qd-add']) $(b).addEventListener('click', () => pick.click());
  for (const z of [bar, $('qd-dz')]) {
    let n = 0;
    const has = (e) => e.dataTransfer?.types.includes('Files');
    z.addEventListener('dragenter', (e) => { if (has(e)) { e.preventDefault(); n++; z.classList.add('drag'); } });
    z.addEventListener('dragover', (e) => { if (has(e)) e.preventDefault(); });
    z.addEventListener('dragleave', () => { if (--n <= 0) { n = 0; z.classList.remove('drag'); } });
    z.addEventListener('drop', (e) => { n = 0; z.classList.remove('drag'); if (has(e)) { e.preventDefault(); add(e.dataTransfer.files); } });
  }

  // Dialog
  const steps = [...form.querySelectorAll('.qqs')], marks = [...dlg.querySelectorAll('.qd-s li')], back = $('qd-back'), next = $('qd-next'), done = $('qd-done'), title = $('qd-t'), prev = !window.SITE?.endpoint;
  const LINK = /(?:https?:\/\/|www\.)\S+|\b(?:[\w-]+\.)*(?:alibaba|1688|amazon|aliexpress)\.[a-z.]{2,}(?:\/\S*)?/i;
  const label = next.firstElementChild;
  let at = 0;
  const show = (n, dir) => {
    at = n;
    steps.forEach((s, i) => { s.hidden = i !== n; s.classList.remove('go', 'rev'); });
    if (dir) steps[n].classList.add(dir > 0 ? 'go' : 'rev');
    marks.forEach((m, i) => { m.classList.toggle('on', i === n); m.classList.toggle('ok', i < n); if (i === n) m.setAttribute('aria-current', 'step'); else m.removeAttribute('aria-current'); });
    back.hidden = !n; label.textContent = n === 2 ? 'Submit request' : 'Continue';
    form.querySelector('.qd-b').scrollTop = 0;
  };
  const err = (el, t) => { const e = $(el.id + '-e'); el.setAttribute('aria-invalid', !!t); if (t) el.setAttribute('aria-describedby', e.id); else el.removeAttribute('aria-describedby'); e.textContent = t; return !t; };
  const val = (id) => $(id).value.trim();
  const checks = [
    () => [err($('qd-p'), val('qd-p') || val('qd-u') || files.length ? '' : 'Describe the product, add a link or attach a photo.'),
      err($('qd-u'), !val('qd-u') || LINK.test(val('qd-u')) ? '' : 'Enter a full link, like https://www.alibaba.com/…'),
      err($('qd-q'), val('qd-q') ? '' : 'Give a rough quantity, like 500 units.')],
    () => [err($('qd-co'), country() ? '' : val('qd-co') ? 'Choose a country from the list.' : 'Choose the destination country.'),
      err($('qd-ci'), val('qd-ci') ? '' : 'Enter the destination city.'),
      err($('qd-da'), !$('qd-da').validity.badInput && (!val('qd-da') || val('qd-da') >= $('qd-da').min) ? '' : 'Choose a date from today onwards.')],
    () => [err($('qd-n'), val('qd-n') ? '' : 'Enter your name.'),
      err($('qd-w'), !val('qd-w') || val('qd-w').replace(/\D/g, '').length >= 8 ? '' : 'Enter the full number with country code.'),
      err($('qd-e'), val('qd-e') ? (/^\S+@\S+\.\S+$/.test(val('qd-e')) ? '' : 'Enter an email we can reply to, like name@company.com') : val('qd-w') ? '' : 'Enter an email or a WhatsApp number.')],
  ];
  const valid = (n) => { if (checks[n]().every(Boolean)) return true; steps[n].querySelector('[aria-invalid=true]').focus(); return false; };
  form.addEventListener('input', (e) => { if (e.target.getAttribute('aria-invalid') === 'true') err(e.target, ''); });
  let bodyPad = '';
  const open = (pre) => {
    // Links go to the link field, everything else stays as the description
    const raw = input.value.trim(), m = raw.match(LINK);
    if (raw !== open.last) { open.last = raw; $('qd-p').value = (m ? raw.replace(m[0], '') : raw).replace(/\s+/g, ' ').trim(); $('qd-u').value = m ? m[0] : ''; }
    // The planner passes its results in
    if (pre) for (const [k, v] of Object.entries(pre)) { const el = form.elements[k]; if (el && v) el.value = v; }
    if (!done.hidden) { done.hidden = true; form.hidden = false; }
    const d = new Date(); $('qd-da').min = new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
    const bw = innerWidth - document.documentElement.clientWidth;
    bodyPad = document.body.style.paddingRight; if (bw) document.body.style.paddingRight = bw + 'px';
    document.documentElement.classList.add('dlg');
    dlg.showModal(); show(at);
    (at === 0 ? ($('qd-p').value || $('qd-u').value || files.length ? $('qd-q') : $('qd-p')) : title).focus();
  };
  const close = () => {
    if (!dlg.open || dlg.classList.contains('bye')) return;
    dlg.classList.add('bye');
    setTimeout(() => { dlg.classList.remove('bye'); dlg.close(); }, calm.matches ? 0 : 210);
  };
  dlg.addEventListener('close', () => { document.documentElement.classList.remove('dlg'); document.body.style.paddingRight = bodyPad; });
  dlg.addEventListener('cancel', (e) => { if (e.target === dlg) { e.preventDefault(); close(); } });
  dlg.addEventListener('mousedown', (e) => { if (e.target === dlg) close(); });
  $('qd-c').addEventListener('click', close);
  bar.addEventListener('submit', (e) => { e.preventDefault(); open(); });
  back.addEventListener('click', () => { show(at - 1, -1); title.focus(); });

  const PLAIN = 'Something went wrong and your request was not sent. Your details are still here, so please try again.';
  const summary = () => [['Product', val('qd-p')], ['Link', val('qd-u')], ['Images', files.length ? String(files.length) : ''], ['Quantity', val('qd-q')], ['Ship to', val('qd-ci') + ', ' + val('qd-co')], ['Reply to', [val('qd-e'), val('qd-w')].filter(Boolean).join(', ')]].filter(([, v]) => v);
  const result = (h, p, keep) => {
    $('qd-dh').textContent = h; $('qd-dp').textContent = p;
    $('qd-dl').replaceChildren(...summary().flatMap(([k, v]) => { const a = document.createElement('dt'), b = document.createElement('dd'); a.textContent = k; b.textContent = v; return [a, b]; }));
    $('qd-again').hidden = !keep;
    form.hidden = true; done.hidden = false; $('qd-dh').focus();
  };
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (next.disabled || !valid(at)) return;
    if (at < 2) { show(at + 1, 1); title.focus(); return; }
    // Earlier steps can have been edited since they were checked
    for (const n of [0, 1]) if (!checks[n]().every(Boolean)) { show(n, -1); valid(n); return; }
    $('qd-err').textContent = '';
    if (prev) { result('Preview mode: nothing was sent', 'This form is not connected to an inbox yet. Once it is, this request would be sent with the details below.', true); return; }
    next.disabled = back.disabled = true; label.textContent = 'Sending…'; next.classList.add('busy');
    const sp = document.createElement('i'); sp.className = 'qspin'; next.append(sp);
    let ok = false;
    try {
      await sendEnquiry(form, files.map((f) => f.file)); ok = true;
    } catch { ok = false; }
    sp.remove(); next.disabled = back.disabled = false; label.textContent = 'Submit request';
    if (!ok) {
      const w = document.createElement('a'), text = ['Sourcing request', '', ...summary().map(([k, v]) => k + ': ' + v), 'Name: ' + val('qd-n')].join('\n');
      w.href = 'https://wa.me/' + window.SITE.whatsapp + '?text=' + encodeURIComponent(text); w.target = '_blank'; w.rel = 'noopener'; w.textContent = 'send it on WhatsApp';
      $('qd-err').replaceChildren(PLAIN + ' You can also ', w, '.'); return;
    }
    result('Request sent', 'Our sourcing team has your request and will reply within one working day.', false);
    form.reset(); input.value = ''; open.last = ''; at = 0;
    files.splice(0).forEach((f) => { f.els.forEach((x) => x.remove()); URL.revokeObjectURL(f.url); });
  });
  $('qd-again').addEventListener('click', () => { done.hidden = true; form.hidden = false; title.focus(); });
  $('qd-ok').addEventListener('click', close);

  // Searchable country list
  const CC = 'AF AL DZ AD AO AG AR AM AU AT AZ BS BH BD BB BY BE BZ BJ BT BO BA BW BR BN BG BF BI KH CM CA CV CF TD CL CN CO KM CG CD CR CI HR CU CY CZ DK DJ DM DO EC EG SV GQ ER EE SZ ET FJ FI FR GA GM GE DE GH GR GD GT GN GW GY HT HN HK HU IS IN ID IR IQ IE IL IT JM JP JO KZ KE KI KW KG LA LV LB LS LR LY LI LT LU MO MG MW MY MV ML MT MH MR MU MX FM MD MC MN ME MA MZ MM NA NR NP NL NZ NI NE NG KP MK NO OM PK PW PS PA PG PY PE PH PL PT PR QA RO RU RW KN LC VC WS SM ST SA SN RS SC SL SG SK SI SB SO ZA KR SS ES LK SD SR SE CH SY TW TJ TZ TH TL TG TO TT TN TR TM TV UG UA AE GB US UY UZ VU VE VN YE ZM ZW'.split(' ');
  const ALT = { US: 'usa america', GB: 'uk britain england scotland wales', AE: 'uae dubai emirates', SA: 'ksa', TR: 'turkey', CZ: 'czech republic', CI: 'ivory coast', KR: 'south korea', CD: 'drc', NL: 'holland' };
  const names = new Intl.DisplayNames(['en'], { type: 'region' });
  const all = CC.map((c) => ({ c, n: names.of(c) })).sort((a, b) => a.n.localeCompare(b.n));
  const co = $('qd-co'), ul = $('qd-cl');
  let hits = [], sel = -1;
  const plain = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const country = () => all.find((x) => plain(x.n) === plain(co.value.trim()));
  const shut = () => { ul.hidden = true; co.setAttribute('aria-expanded', 'false'); co.removeAttribute('aria-activedescendant'); sel = -1; };
  const paint = (n) => { sel = n; [...ul.children].forEach((li, i) => li.setAttribute('aria-selected', i === n)); const li = ul.children[n]; if (li) { co.setAttribute('aria-activedescendant', li.id); li.scrollIntoView({ block: 'nearest' }); } };
  const take = (x) => { co.value = x.n; err(co, ''); shut(); };
  const find = () => {
    const q = plain(co.value.trim()), r = (x) => plain(x.n).startsWith(q) ? 0 : (' ' + plain(x.n) + ' ' + (ALT[x.c] || '')).includes(' ' + q) ? 1 : plain(x.n).includes(q) ? 2 : 9;
    hits = country() ? all : all.map((x) => [r(x), x]).filter(([k]) => k < 9).sort((a, b) => a[0] - b[0]).map(([, x]) => x);
    ul.replaceChildren(...hits.map((x, i) => { const li = document.createElement('li'); li.id = 'qd-c' + i; li.setAttribute('role', 'option'); li.textContent = x.n; li.addEventListener('mousedown', (e) => { e.preventDefault(); take(x); }); return li; }));
    ul.hidden = !hits.length; co.setAttribute('aria-expanded', !!hits.length);
    if (hits.length) paint(q && !country() ? 0 : -1);
  };
  co.addEventListener('input', find); co.addEventListener('click', find);
  co.addEventListener('blur', () => { const x = country(); if (x) co.value = x.n; shut(); });
  co.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (ul.hidden) find(); if (hits.length) paint((sel + (e.key === 'ArrowDown' ? 1 : -1) + hits.length) % hits.length); }
    else if (e.key === 'Enter' && !ul.hidden && sel >= 0) { e.preventDefault(); take(hits[sel]); }
    else if (e.key === 'Escape' && !ul.hidden) { e.preventDefault(); e.stopPropagation(); shut(); }
  });

  window.openEnquiry = open;
}
