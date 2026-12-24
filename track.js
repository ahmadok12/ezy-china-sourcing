/* Visitor log. Sends one record per visit (city, country, pages, source, device) to the Google Apps Script in config.js.
   No cookies and no IP address in the sheet. Skipped for bots, local previews and browsers that ask not to be tracked. */
(() => {
  const S = window.SITE || {}, UA = navigator.userAgent, KEY = 'ecs-visit';
  const off = !S.endpoint || S.trackVisitors === false || navigator.webdriver || navigator.globalPrivacyControl || /^(localhost|127\.|\[::1\]|$)/.test(location.hostname) || /bot|crawl|spider|slurp|lighthouse|headless|preview|facebookexternalhit/i.test(UA);
  window.visitInfo = () => undefined;
  if (off) return;
  const store = { get() { try { return JSON.parse(sessionStorage.getItem(KEY)); } catch { return null; } }, set(v) { try { sessionStorage.setItem(KEY, JSON.stringify(v)); } catch {} } };
  const has = (re) => re.test(UA), page = location.pathname.slice(1).replace(/\.html$/, '').replace(/(^|\/)(index)?$/, '$1home'), q = new URLSearchParams(location.search);
  const source = () => {
    let h = ''; try { h = new URL(document.referrer).hostname.replace(/^www\./, ''); } catch {}
    return q.get('utm_source') || (q.has('gclid') ? 'google ads' : q.has('fbclid') ? 'facebook' : h && h !== location.hostname ? h : 'Direct');
  };
  const v = store.get() || {
    id: Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 12), page, pages: 0, path: '', seconds: 0, clicks: '',
    source: source(), campaign: [q.get('utm_medium'), q.get('utm_campaign')].filter(Boolean).join(' / '),
    device: has(/iPad|Tablet/i) || (has(/Android/) && !has(/Mobile/)) ? 'Tablet' : has(/Mobi|iPhone/i) ? 'Phone' : 'Computer',
    browser: has(/Edg/) ? 'Edge' : has(/OPR|Opera/) ? 'Opera' : has(/SamsungBrowser/) ? 'Samsung Internet' : has(/Firefox|FxiOS/) ? 'Firefox' : has(/Chrome|CriOS/) ? 'Chrome' : has(/Safari/) ? 'Safari' : 'Other',
    system: has(/Windows/) ? 'Windows' : has(/iPhone|iPad/) ? 'iOS' : has(/Android/) ? 'Android' : has(/Mac OS/) ? 'macOS' : has(/Linux/) ? 'Linux' : 'Other',
    language: navigator.language, timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
  };
  v.pages++; v.path = (v.path ? v.path + ' > ' : '') + page; if (v.path.length > 900) v.path = v.path.slice(-900);
  store.set(v);
  window.visitInfo = () => ({ id: v.id, city: v.city, country: v.country });

  // "trap" makes an older version of the script ignore this message instead of logging it as a request
  const send = () => fetch(S.endpoint, { method: 'POST', mode: 'no-cors', keepalive: true, body: JSON.stringify({ kind: 'visit', trap: 'visit', visit: v }) }).catch(() => {});
  const look = async (url) => { const r = await fetch(url, { signal: AbortSignal.timeout(5000), referrerPolicy: 'no-referrer' }), j = await r.json(); return r.ok && j.success !== false ? j : {}; };
  const locate = async () => {
    if (v.country) return;
    for (const url of ['https://get.geojs.io/v1/ip/geo.json', 'https://ipwho.is/?fields=success,city,region,country']) {
      try { const g = await look(url); v.country ||= g.country; v.city ||= g.city; v.region ||= g.region; } catch {}
      if (v.country && v.city) break;
    }
    store.set(v);
  };
  // The record waits for the city, but a visitor who leaves early is still logged by the handler below
  let sent = false;
  const start = () => locate().then(() => { sent = true; send(); });
  if (document.prerendering) document.addEventListener('prerenderingchange', start, { once: true }); else start();

  let since = Date.now(), last = 0;
  const pause = () => { if (since) { v.seconds += Math.round((Date.now() - since) / 1000); since = 0; store.set(v); } if (!sent || v.seconds - last >= 5) { last = v.seconds; sent = true; send(); } };
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); else since = Date.now(); });
  addEventListener('pagehide', pause);
  document.addEventListener('click', (e) => {
    const a = e.target.closest?.('a[href]'); if (!a) return;
    const k = /wa\.me|whatsapp/.test(a.href) ? 'WhatsApp' : a.protocol === 'mailto:' ? 'Email' : a.protocol === 'tel:' ? 'Call' : '';
    if (k && !v.clicks.includes(k)) { v.clicks += (v.clicks ? ', ' : '') + k; store.set(v); send(); }
  }, true);
})();
