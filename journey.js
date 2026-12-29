/* Homepage journey: text, route bar and scrolling. Works from the first moment with still pictures.
   film.js (the live 3D scene) loads behind them and takes over when it is ready. If it cannot run, the pictures stay. */
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), range = (v, a, b) => clamp((v - a) / (b - a)), ss = (v, a, b) => { const t = range(v, a, b); return t * t * (3 - 2 * t); };
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const forced = new URLSearchParams(location.search).has('3d'); // ?3d in the address always shows the live scene
const CHAPTERS = [[-1, .052], [.075, .155], [.185, .29], [.345, .48], [.525, .715], [.755, .84], [.9, 2]]; // where each text shows
const STOPS = [0, .115, .24, .42, .62, .81, 1]; // where the route links land, and where the still pictures were taken
const film = $('#journey'), copies = $$('.jr-s', film), rail = $$('.jr-r a', film), pics = $('.jr-v', film);
const road = $('#jr-road'), seaPath = $('#jr-sea'), rider = $('#jr-dot'), place = $('#jr-place'), day = $('#jr-day');
const roadLen = road.getTotalLength(), seaLen = seaPath.getTotalLength();
const AR = document.documentElement.lang === 'ar', t = (en, ar) => AR ? ar : en, home = new URL('.', import.meta.url);
const PLACES = [[0, t('East China Sea', 'بحر الصين الشرقي')], [.13, t('Taiwan Strait', 'مضيق تايوان')], [.2, t('South China Sea', 'بحر الصين الجنوبي')], [.42, t('Singapore Strait', 'مضيق سنغافورة')], [.49, t('Malacca Strait', 'مضيق ملقا')], [.6, t('Bay of Bengal', 'خليج البنغال')], [.71, t('South of Sri Lanka', 'جنوب سريلانكا')], [.8, t('Arabian Sea', 'بحر العرب')], [.985, t('Karachi', 'كراتشي')]];
let chapter = -1, tone = '', shownPlace = '', shownDay = '';
const text = (p) => {
  copies.forEach((el, i) => {
    const [a, b] = CHAPTERS[i], v = Math.min(ss(p, a, a + .018), 1 - ss(p, b - .001, b + .015)), dy = (1 - ss(p, a, a + .024)) * 22 - ss(p, b, b + .02) * 18;
    el.style.opacity = v; el.style.transform = `translate3d(0,${dy}px,0)`; el.style.visibility = v < .01 ? 'hidden' : 'visible';
  });
  const c = CHAPTERS.findIndex(([, b]) => p <= b + .02);
  if (c !== chapter) { chapter = c; rail.forEach((a, i) => i === c ? a.setAttribute('aria-current', 'step') : a.removeAttribute('aria-current')); }
  const tn = p > .328 && p < .86 ? 'night' : 'day'; if (tn !== tone) film.dataset.tone = tone = tn;
  $('.jr-r i', film).style.transform = `scaleX(${p})`;
  const r = ss(p, .135, .335), s = ss(p, .5, .752); road.style.strokeDashoffset = 1 - r; seaPath.style.strokeDashoffset = 1 - s;
  const q = s > 0 ? seaPath.getPointAtLength(seaLen * s) : road.getPointAtLength(roadLen * r); rider.setAttribute('transform', `translate(${q.x} ${q.y})`);
  let n = p < .15 ? t('Yiwu', 'ييوو') : p < .33 ? t('Road to Ningbo', 'الطريق إلى نينغبو') : p < .505 ? t('Ningbo port', 'ميناء نينغبو') : t('Karachi', 'كراتشي'); if (s > 0 && s < 1) for (const [k, l] of PLACES) if (s >= k) n = l;
  if (n !== shownPlace) place.textContent = shownPlace = n;
  const d = s > 0 && s < 1 ? t(`Sea day ${Math.max(1, Math.round(s * 20))} of about 20`, `اليوم ${Math.max(1, Math.round(s * 20))} من نحو 20 في البحر`) : p < .06 ? t('Scroll to follow it', 'مرّر لتتبعها') : p < .6 ? t('Before sailing', 'قبل الإبحار') : t('Arrived', 'وصلت'); if (d !== shownDay) day.textContent = shownDay = d;
};
const goal = () => { const r = film.getBoundingClientRect(); return { p: clamp(-r.top / Math.max(1, r.height - innerHeight)), on: r.bottom > 0 }; };
rail.forEach((a, i) => a.addEventListener('click', (e) => { e.preventDefault(); scrollTo({ top: film.offsetTop + STOPS[i] * (film.offsetHeight - innerHeight), behavior: still ? 'auto' : 'smooth' }); }));
$('#jr-go')?.addEventListener('click', () => window.openEnquiry());


/* still pictures, one per stop, fetched only while the 3D is not there yet */
const phone = matchMedia('(max-width:860px)').matches, shots = [$('picture', pics)]; let shown = 0, scenes = null;
const fetchShot = (i) => {
  if (shots[i] || i > 6) return; const m = new Image(); m.alt = ''; m.className = 'jr-i'; m.decoding = 'async'; m.src = new URL(phone ? `journey/${i}-phone.webp` : `journey${AR ? '-ar' : ''}/${i}.webp`, home); shots[i] = m; pics.insertBefore(m, $('canvas', pics));
};
const picture = (p) => {
  const i = STOPS.reduce((b, s, k) => Math.abs(s - p) < Math.abs(STOPS[b] - p) ? k : b, 0); if (i || p > .02) { fetchShot(i); fetchShot(i + 1); }
  if (i !== shown && shots[i]) { shown = i; shots.forEach((m, k) => k && m?.classList.toggle('on', k === i)); }
};

let at = goal().p, last = 0, drawn = -1;
const loop = (time) => {
  requestAnimationFrame(loop);
  const { p, on } = goal(), dt = last ? Math.min(100, time - last) : 16;
  if (!on || document.hidden || document.documentElement.classList.contains('dlg')) { if (!on) at = p; last = 0; return; } // rest while off screen or under the quote dialog
  at = still || Math.abs(p - at) < .00004 ? p : at + (p - at) * (1 - Math.exp(-dt / 130)); // the picture follows a little behind, which hides wheel steps
  if (at !== drawn) { text(at); if (!scenes) picture(at); }
  if (scenes && (!still || at !== drawn)) { scenes.render(at, time / 1000); if (last && !scenes.pace(time - last) && !forced) { const s = scenes; scenes = null; film.classList.remove('live'); picture(at); setTimeout(s.stop, 900); } }
  drawn = at; last = time;
};
text(at); requestAnimationFrame(loop);

/* the live scene: not for visitors who save data, and not before the page itself has been drawn.
   It is built only while nobody is scrolling, so building it never makes the page stutter */
let moved = 0; for (const n of ['scroll', 'wheel', 'touchmove', 'keydown', 'pointerdown']) addEventListener(n, () => { moved = performance.now(); }, { passive: true });
const frame = () => new Promise(requestAnimationFrame);
const calm = async () => { do { await frame(); await new Promise((r) => setTimeout(r)); } while (!forced && (performance.now() - moved < 350 || film.getBoundingClientRect().bottom < 0)); };
const live = async () => {
  const { makeFilm } = await import('./film.js'); const s = await makeFilm($('canvas', film), () => at, calm);
  /* find a size this device draws easily, out of sight. If there is none, the pictures stay */
  if (!forced) for (;;) {
    const c = []; for (let i = 0; i < 4; i++) { await calm(); c.push(s.cost()); if (c[i] > 400 && i) break; } const ms = Math.min(...c.slice(1));
    if (ms <= 11) break; if (ms > 90 || !s.lower()) { if (ms > 20) { s.stop(); return; } break; }
  }
  await calm(); s.render(at, performance.now() / 1000); await calm(); // the change over happens at rest too
  scenes = s; last = 0; drawn = -1; requestAnimationFrame(() => requestAnimationFrame(() => film.classList.add('live')));
};
/* without a graphics chip the scene would be built, found too slow and thrown away, so do not start it */
const chip = () => {
  const c = document.createElement('canvas'), gl = c.getContext('webgl2', { failIfMajorPerformanceCaveat: true }); if (!gl) return false;
  const i = gl.getExtension('WEBGL_debug_renderer_info'), n = i ? gl.getParameter(i.UNMASKED_RENDERER_WEBGL) : ''; gl.getExtension('WEBGL_lose_context')?.loseContext();
  return !/swiftshader|llvmpipe|softpipe|software|basic render/i.test(n);
};
const begin = () => setTimeout(() => (forced || chip()) && live().catch((e) => console.warn('3D scene not available, keeping the pictures', e)), 300);
if (!navigator.connection?.saveData) document.readyState === 'complete' ? begin() : addEventListener('load', begin, { once: true });
