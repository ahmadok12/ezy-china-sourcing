/* Homepage rows of pictures that move by themselves: "What are you importing?" and the two category sections.
   data-row="drift": moves slowly from right to left without stopping. data-row="step": goes one card at a time and has a dock underneath.
   Hovering, focusing, dragging or the pause button stops a row. With reduced motion nothing moves until it is used. */
{
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), mod = (a, n) => ((a % n) + n) % n;
  const AR = document.documentElement.lang === 'ar', RTL = document.documentElement.dir === 'rtl', side = RTL ? -1 : 1; // Arabic: first card on the right, rows move from left to right
  const DRIFT = 34, REST = 2700; // pixels per second; milliseconds each card stays in the middle

  const start = (sec) => {
    const row = sec.querySelector('.cz-r'), step = sec.dataset.row === 'step', btn = sec.querySelector('.cz-b'), first = [...row.children], n = first.length;
    let cards = first, N = n, W = 0, cw = 0, gap = 0, w = 0; // w: distance from one card to the next
    let pos = 0, goal = 0, wait = 0, push = 0, off = false, over = false, keys = false, seen = false, drag = null, last = 0, run = 0;
    const dock = step ? makeDock(sec.querySelector('.cz-d'), n, (i) => to(i), () => mod(Math.round(goal), n)) : null;

    const size = () => {
      W = row.clientWidth; cw = first[0].offsetWidth; gap = parseFloat(getComputedStyle(row).columnGap) || 0; w = cw + gap;
      while (cards.length * w < W + w * 1.5) for (const c of first) { const k = c.cloneNode(true); k.setAttribute('aria-hidden', 'true'); k.tabIndex = -1; row.append(k); cards = [...row.children]; } // very wide screens need a second set
      N = cards.length; dock?.size(); draw();
    };
    const draw = () => {
      const zero = step ? (W - cw) / 2 : Math.max(20, (W - 1240) / 2);
      cards.forEach((c, i) => {
        let d = mod(i - pos, N); if (d > N / 2 + (step ? 0 : 1.5)) d -= N; // which side of the row this card is on
        const s = step ? 1 - .1 * Math.min(1, Math.abs(d)) : 1; c.style.transform = `translate3d(${(RTL ? W - cw - zero - d * w : zero + d * w).toFixed(2)}px,0,0) scale(${s.toFixed(4)})`;
        if (step) c.classList.toggle('on', Math.abs(d) < .5);
      });
    };
    /* bring card i (0 to n-1) to the middle by the shorter way */
    const to = (i) => { const base = Math.round(goal), d = mod(i - base, n); goal = base + (d > n / 2 ? d - n : d); wait = 0; dock?.show(mod(Math.round(goal), n)); wake(); };

    const frame = (t) => {
      run = 0; const dt = last ? Math.min(64, t - last) : 16; last = t; const held = off || over || keys || drag || calm || document.documentElement.classList.contains('dlg');
      if (step) {
        if (!held) { wait += dt; if (wait > REST) { goal = Math.round(goal) + 1; wait = 0; dock.show(mod(goal, n)); } }
        if (!drag) pos = calm || Math.abs(goal - pos) < .0006 ? goal : pos + (goal - pos) * (1 - Math.exp(-dt / 165));
      } else {
        if (!held && wait < 0) wait += dt; const v = held || wait < 0 ? 0 : DRIFT / w / 1000; push += (v - push) * (1 - Math.exp(-dt / 260)); if (!drag) pos += push * dt; goal = pos; // eases in and out of a stop
      }
      draw(); const busy = dock?.draw(dt); if (seen && !document.hidden && (!held || drag || busy || pos !== goal || Math.abs(push) > 1e-6)) wake(); else last = 0;
    };
    const wake = () => { if (!run && seen) run = requestAnimationFrame(frame); };
    if (dock) dock.wake = wake;

    /* drag or swipe the pictures */
    row.addEventListener('pointerdown', (e) => { if (e.button) return; drag = { x: e.clientX, at: pos, id: e.pointerId, moved: false, v: 0, px: e.clientX, t: e.timeStamp }; });
    row.addEventListener('pointermove', (e) => {
      if (!drag || e.pointerId !== drag.id) return; const dx = (e.clientX - drag.x) * side; if (!drag.moved) { if (Math.abs(dx) < 7) return; drag.moved = true; row.setPointerCapture(e.pointerId); row.classList.add('grab'); }
      const dt = Math.max(1, e.timeStamp - drag.t); drag.v = .6 * drag.v + .4 * (e.clientX - drag.px) * side / dt; drag.px = e.clientX; drag.t = e.timeStamp; pos = drag.at - dx / w; goal = pos; if (step) dock.show(mod(Math.round(pos), n)); wake();
    });
    let swiped = false;
    const drop = (e) => {
      if (!drag || e.pointerId !== drag.id) return; const g = drag; drag = null; row.classList.remove('grab'); if (!g.moved) return; swiped = true; setTimeout(() => { swiped = false; }, 60);
      if (step) { goal = Math.round(pos - clamp(g.v * 170 / w, -1.4, 1.4)); wait = -1800; dock.show(mod(goal, n)); } else { push = calm ? 0 : -g.v / w; wait = -1200; } wake();
    };
    row.addEventListener('pointerup', drop); row.addEventListener('pointercancel', drop); row.addEventListener('dragstart', (e) => e.preventDefault());
    row.addEventListener('click', (e) => { if (swiped) { e.preventDefault(); return; } const c = step && e.target.closest('.cz-c'); if (c && !c.classList.contains('on')) { e.preventDefault(); to(cards.indexOf(c) % n); wait = -1800; } }); // a card at the side first comes to the middle
    row.addEventListener('wheel', (e) => { if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; e.preventDefault(); pos += e.deltaX * side / w; goal = pos; if (step) { dock.show(mod(Math.round(pos), n)); clearTimeout(row.t); row.t = setTimeout(() => { goal = Math.round(pos); wait = -1800; wake(); }, 140); } else wait = -900; wake(); }, { passive: false });

    /* stop while someone is looking closely */
    const box = [row, sec.querySelector('.cz-d')].filter(Boolean);
    for (const b of box) { b.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { over = true; wake(); } }); b.addEventListener('pointerleave', () => { over = false; wait = step ? 0 : wait; wake(); }); }
    sec.addEventListener('focusin', (e) => { keys = e.target.matches(':focus-visible') && !!e.target.closest('.cz-r,.cz-d'); const i = first.indexOf(e.target.closest('.cz-c')); if (keys && i >= 0) { if (step) to(i); else { const d = mod(i - pos, n); pos += d > n / 2 ? d - n : d; goal = pos; draw(); } } row.scrollLeft = 0; wake(); });
    sec.addEventListener('focusout', () => { keys = false; wake(); });
    if (calm) btn.hidden = true; btn.addEventListener('click', () => { off = !off; btn.setAttribute('aria-pressed', String(off)); btn.setAttribute('aria-label', off ? (AR ? 'تشغيل الحركة' : 'Play') : (AR ? 'إيقاف الحركة' : 'Pause')); wait = 0; wake(); });

    if (step) for (const c of first) { c.tabIndex = -1; c.setAttribute('aria-hidden', 'true'); } // the dock below holds the same links with names
    row.classList.add('mv'); size(); dock?.show(0); new ResizeObserver(size).observe(row);
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) sec.querySelectorAll('img').forEach((i) => { i.loading = 'eager'; }); if (seen) dock?.load(); wake(); }, { rootMargin: '15% 0px' }).observe(sec);
    document.addEventListener('visibilitychange', wake);
  };

  /* the dock. Mouse: icons grow near the pointer. Touch or narrow window: the dock scrolls sideways and the icon at the reading point grows.
     The reading point moves from the left edge to the right edge as the dock is scrolled, so the first and last icon can both be reached. */
  const makeDock = (box, n, pick, current) => {
    const sc = box.querySelector('.cz-s'), ul = sc.firstElementChild, li = [...ul.children], m = li.map(() => 0), api = { wake() {} };
    const fine = matchMedia('(hover:hover) and (pointer:fine)'); let wide = true, mx = null, sw = 0, view = 0, max = 0, x0 = 0, at = -1, hand = 0, sig = '';
    /* one turn of the 3D model, 24 views side by side in one file, fetched when the dock comes near */
    const icons = li.map((l) => l.querySelector('i')), turn = li.map(() => null);
    api.load = () => { if (calm || turn[0]) return; icons.forEach((el, i) => { const src = el.firstElementChild.src.replace('.webp', '-turn.webp'), im = new Image(); turn[i] = { ready: false, t: -1 }; im.onload = () => { el.style.backgroundImage = `url("${src}")`; turn[i].ready = true; }; im.src = src; }); };
    const spin = (dt) => { let busy = false; turn.forEach((q, i) => {
      if (!q || q.t < 0) return; q.t += dt / 1150; const el = icons[i]; if (q.t >= 1) { q.t = -1; el.classList.remove('go'); return; }
      const k = q.t * q.t * (3 - 2 * q.t), f = Math.floor(k * 24) % 24; el.style.backgroundPosition = `${f / 23 * 100}% 0`; el.classList.add('go'); busy = true;
    }); return busy; };
    const smooth = (t) => { t = clamp(1 - t, 0, 1); return t * t * (3 - 2 * t); };
    api.size = () => {
      wide = fine.matches && innerWidth > 900; box.classList.toggle('wide', wide); m.fill(0); sig = ''; li.forEach((l) => l.style.setProperty('--m', 0)); ul.style.transform = '';
      sw = li[0].offsetWidth; view = sc.clientWidth; max = sc.scrollWidth - view; x0 = ul.offsetLeft + Math.min(...li.map((l) => l.offsetLeft)); if (at >= 0) place(false);
    };
    const flip = (i) => RTL ? n - 1 - i : i, mid = (i) => x0 + (flip(i) + .5) * sw; // place of icon i, counted from the left
    const place = (soft) => { if (!wide && max > 4) sc.scrollTo({ left: clamp(mid(at) * max / (max + view), 0, max), behavior: soft && !calm ? 'smooth' : 'instant' }); };
    api.show = (i) => { if (i === at) return; li[at]?.classList.remove('on'); li[at]?.firstElementChild.removeAttribute('aria-current'); at = i; li[i].classList.add('on'); if (turn[i]?.ready && turn[i].t < 0) turn[i].t = 0; li[i].firstElementChild.setAttribute('aria-current', 'true'); if (performance.now() - hand > 500) place(true); };
    api.draw = (dt) => {
      const reach = wide ? sw * 2.1 : sw * 1.7, eye = wide ? mx : max > 4 ? sc.scrollLeft * (max + view) / max : mid(at); let busy = false, total = 0, before = 0;
      for (let i = 0; i < n; i++) {
        const aim = calm || eye === null ? 0 : smooth(Math.abs(mid(i) - eye) / reach); m[i] += (aim - m[i]) * (1 - Math.exp(-dt / 70)); if (Math.abs(aim - m[i]) > .002) busy = true; else m[i] = aim;
        if (wide && eye !== null) before += m[i] * clamp((eye - mid(i)) / sw + .5, 0, 1); total += m[i];
      }
      const s = m.map((v) => v.toFixed(3)).join(); if (s !== sig) { sig = s; li.forEach((l, i) => l.style.setProperty('--m', m[i].toFixed(3))); if (wide) { api.tx = eye === null ? (api.tx || 0) * (total ? .8 : 0) : (total / 2 - before) * api.grow(); ul.style.transform = `translateX(${api.tx.toFixed(2)}px)`; } } // keeps the icon under the pointer still while its neighbours move apart
      return spin(dt) || busy;
    };
    api.grow = () => parseFloat(getComputedStyle(box).getPropertyValue('--g')) || 0;
    /* mouse */
    box.addEventListener('pointermove', (e) => { if (!wide || e.pointerType !== 'mouse') return; const r = sc.getBoundingClientRect(); mx = clamp(e.clientX - r.left, x0, x0 + n * sw - 1); const i = flip(clamp(Math.floor((mx - x0) / sw), 0, n - 1)); if (i !== current()) pick(i); api.wake(); });
    box.addEventListener('pointerleave', () => { mx = null; api.wake(); });
    /* touch */
    const mine = () => { hand = performance.now(); }; for (const t of ['touchstart', 'touchmove', 'wheel']) sc.addEventListener(t, mine, { passive: true });
    let still = 0;
    sc.addEventListener('scroll', () => {
      if (wide) return; api.wake(); if (performance.now() - hand > 500) return; mine(); // moved by hand, also while it glides on after the finger has left
      const i = flip(clamp(Math.floor((sc.scrollLeft * (max + view) / (max || 1) - x0) / sw), 0, n - 1)); if (i !== current()) pick(i); clearTimeout(still); still = setTimeout(() => { hand = 0; place(true); }, 260);
    }, { passive: true });
    li.forEach((l, i) => { l.addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible')) pick(i); }); l.addEventListener('click', (e) => { if (!wide && i !== at) { e.preventDefault(); hand = 0; pick(i); } }); }); // on a phone the first tap shows the picture, the second opens the page
    return api;
  };
  document.querySelectorAll('[data-row]').forEach(start);
}
