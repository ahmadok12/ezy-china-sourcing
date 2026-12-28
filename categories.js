/* Homepage categories: one row of cards.
   Wide screens: the section is pinned and scrolling down moves the row from right to left (GSAP ScrollTrigger).
   Phones, short windows, reduced motion, or no GSAP: an ordinary row to swipe. */
{
  const sec = document.getElementById('categories'), view = sec.querySelector('.cr-v'), track = sec.querySelector('.cr-t'), bar = sec.querySelector('.cr-p i'), tabs = [...sec.querySelectorAll('.cr-n button')], heads = [...sec.querySelectorAll('.cr-h')], cards = [...sec.querySelectorAll('.cr-c')];
  let trigger = null; // set while the section is pinned
  const room = () => Math.max(0, track.scrollWidth - view.clientWidth), edge = () => parseFloat(getComputedStyle(track).paddingLeft);
  const show = (k) => { // k: how far along the row is, 0 to 1
    bar.style.transform = `scaleX(${Math.max(.04, k)})`;
    const second = k >= .999 || k * room() > heads[1].offsetLeft - view.clientWidth * .5; tabs.forEach((t, i) => t.setAttribute('aria-current', String(+second === i)));
  };
  /* bring a card or group to the left edge, whichever way the row is moving at the moment */
  const reach = (el, smooth = true) => {
    const x = Math.min(room(), Math.max(0, el.offsetLeft - edge())), behavior = smooth && !matchMedia('(prefers-reduced-motion:reduce)').matches ? 'smooth' : 'instant';
    if (trigger) scrollTo({ top: trigger.start + (trigger.end - trigger.start) * x / (room() || 1), behavior }); else view.scrollTo({ left: x, behavior });
  };
  tabs.forEach((t, i) => t.addEventListener('click', () => reach(heads[i])));
  view.addEventListener('scroll', () => { if (trigger) view.scrollLeft = 0; else show(view.scrollLeft / (room() || 1)); }, { passive: true });
  /* keyboard: a focused card that is out of sight comes into view */
  track.addEventListener('focusin', (e) => { const el = e.target.closest('.cr-c,.cr-h'), r = el.getBoundingClientRect(); if (e.target.matches(':focus-visible') && (r.left < 0 || r.right > innerWidth)) reach(el, false); });
  /* fetch every photo a little before the section arrives, so none pops in while the row moves */
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); sec.querySelectorAll('img').forEach((i) => { i.loading = 'eager'; }); } }, { rootMargin: '120% 0px' }).observe(sec);
  show(0);

  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger); ScrollTrigger.config({ ignoreMobileResize: true });
    gsap.matchMedia().add('(min-width:901px) and (min-height:620px) and (prefers-reduced-motion:no-preference)', () => {
      sec.classList.add('pin'); view.scrollLeft = 0;
      const move = gsap.to(track, { x: () => -room(), ease: 'none', scrollTrigger: { trigger: sec, pin: true, start: 'top top', end: () => '+=' + Math.round(room() * .62), scrub: .7, anticipatePin: 1, invalidateOnRefresh: true, onRefresh: (s) => { trigger = s; } }, onUpdate() { show(this.progress()); } });
      trigger = move.scrollTrigger;
      cards.forEach((c) => gsap.fromTo(c.querySelector('img'), { xPercent: 0 }, { xPercent: -9, ease: 'none', scrollTrigger: { trigger: c, containerAnimation: move, start: 'left right', end: 'right left', scrub: true } })); // photos drift inside their cards
      return () => { trigger = null; sec.classList.remove('pin'); show(0); };
    });
    /* the pin makes the page longer, so an address such as #cost has to be found again */
    const again = () => { ScrollTrigger.refresh(); const t = location.hash.length > 1 && document.getElementById(location.hash.slice(1)); if (t && t.offsetTop > sec.offsetTop && scrollY > 0) t.scrollIntoView({ behavior: 'instant' }); };
    document.readyState === 'complete' ? again() : addEventListener('load', again, { once: true });
  }
}
