// Home hero: enquiry bar, attachments, quote dialog and picture motion. No dependencies.
{
  const $ = (id) => document.getElementById(id);
  const hero = document.querySelector('.hx'), bar = $('eq'), input = $('eq-p'), dlg = $('qd');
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
  const steps = [...form.querySelectorAll('.qs')], marks = [...dlg.querySelectorAll('.qd-s li')], back = $('qd-back'), next = $('qd-next'), done = $('qd-done'), title = $('qd-t'), prev = !form.dataset.endpoint;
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
      err($('qd-e'), /^\S+@\S+\.\S+$/.test(val('qd-e')) ? '' : 'Enter an email we can reply to, like name@company.com')],
  ];
  const valid = (n) => { if (checks[n]().every(Boolean)) return true; steps[n].querySelector('[aria-invalid=true]').focus(); return false; };
  form.addEventListener('input', (e) => { if (e.target.getAttribute('aria-invalid') === 'true') err(e.target, ''); });
  let bodyPad = '';
  const open = () => {
    // Links go to the link field, everything else stays as the description
    const raw = input.value.trim(), m = raw.match(LINK);
    if (raw !== open.last) { open.last = raw; $('qd-p').value = (m ? raw.replace(m[0], '') : raw).replace(/\s+/g, ' ').trim(); $('qd-u').value = m ? m[0] : ''; }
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
  const summary = () => [['Product', val('qd-p')], ['Link', val('qd-u')], ['Images', files.length ? String(files.length) : ''], ['Quantity', val('qd-q')], ['Ship to', val('qd-ci') + ', ' + val('qd-co')], ['Reply to', val('qd-e')]].filter(([, v]) => v);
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
    const sp = document.createElement('i'); sp.className = 'spin'; next.append(sp);
    let ok = false;
    try {
      await sendEnquiry(form, files.map((f) => f.file)); ok = true;
    } catch { ok = false; }
    sp.remove(); next.disabled = back.disabled = false; label.textContent = 'Submit request';
    if (!ok) { $('qd-err').textContent = PLAIN; return; }
    result('Request sent', 'Our sourcing team has your request and will reply by email within one working day.', false);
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

  // Picture: pointer parallax and a gentle wave on the flag, only while the hero is on screen
  if (!calm.matches) {
    const pic = hero.querySelector('.hx-p'), img = hero.querySelector('.bs');
    let seen = true, tx = 0, ty = 0, x = 0, y = 0, raf = 0, wave = null;
    const loop = (t) => {
      raf = 0; if (!seen || document.hidden || calm.matches) return;
      x += (tx - x) * .06; y += (ty - y) * .06;
      pic.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0)`;
      wave?.(t / 1000);
      raf = requestAnimationFrame(loop);
    };
    const run = () => { if (!raf) raf = requestAnimationFrame(loop); };
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; hero.classList.toggle('idle', !seen); if (seen) run(); }).observe(hero);
    document.addEventListener('visibilitychange', run);
    if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
      hero.addEventListener('pointermove', (e) => { tx = (e.clientX / innerWidth - .5) * -14; ty = (e.clientY / innerHeight - .5) * -10; }, { passive: true });
      hero.addEventListener('pointerleave', () => { tx = ty = 0; });
    }
    // A small patch of the picture around the flag is redrawn with a moving wave that fades to nothing at the patch edges. Without WebGL the picture stays still.
    const cloth = async () => {
      const cv = document.createElement('canvas'), gl = cv.getContext('webgl', { alpha: false });
      if (!gl) return;
      await img.decode();
      const full = await createImageBitmap(await (await fetch(img.currentSrc || img.src)).blob()), k = full.width / 1672;
      const bmp = await createImageBitmap(full, Math.round(976 * k), Math.round(395 * k), Math.round(134 * k), Math.round(130 * k)); full.close();
      cv.width = bmp.width * 2; cv.height = bmp.height * 2; cv.className = 'fl'; gl.viewport(0, 0, cv.width, cv.height);
      const sh = (k, s) => { const o = gl.createShader(k); gl.shaderSource(o, s); gl.compileShader(o); return o; }, pr = gl.createProgram();
      gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}'));
      gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, `precision highp float;varying vec2 v;uniform sampler2D s;uniform float t;
void main(){float a=smoothstep(.05,.7,v.x)*smoothstep(1.,.78,v.x)*smoothstep(0.,.16,v.y)*smoothstep(1.,.86,v.y);float w=v.x*11.-t*2.1+v.y*1.4;
vec2 o=vec2(.004*a*cos(w*.8),.026*a*sin(w)+.007*a*sin(w*1.9+1.));
vec3 c=texture2D(s,v+o).rgb;c*=1.+.12*a*cos(w)*step(.45,c.r);gl_FragColor=vec4(c,1.);}`));
      gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
      gl.useProgram(pr);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const p = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(p); gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      for (const [k, q] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, q);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bmp);
      const ut = gl.getUniformLocation(pr, 't');
      const draw = (t) => { gl.uniform1f(ut, t); gl.drawArrays(gl.TRIANGLES, 0, 3); };
      draw(0); img.parentElement.after(cv); wave = draw;
      cv.addEventListener('webglcontextlost', () => { wave = null; cv.remove(); });
    };
    const start = () => cloth().catch(() => {});
    const idle = () => ('requestIdleCallback' in window ? requestIdleCallback(start, { timeout: 1500 }) : setTimeout(start, 300));
    if (document.readyState === 'complete') idle(); else addEventListener('load', idle, { once: true });
    run();
  }
}
