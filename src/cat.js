// Category pages: mark the section being read in the section links
{
  const links = [...document.querySelectorAll('.jump a[href^="#"]')], bar = document.querySelector('.jump .wrap');
  const map = new Map(links.map((a) => [document.getElementById(a.hash.slice(1)), a]));
  if ('IntersectionObserver' in window && bar) {
    const io = new IntersectionObserver((es) => { for (const e of es) {
      const a = map.get(e.target);
      if (!e.isIntersecting) { a.removeAttribute('aria-current'); if (e.boundingClientRect.top > 0 && !links.some((l) => l.hasAttribute('aria-current'))) bar.scrollTo({ left: 0 }); continue; }
      links.forEach((l) => l.removeAttribute('aria-current')); a.setAttribute('aria-current', 'true');
      bar.scrollTo({ left: a.offsetLeft - 40, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
    } }, { rootMargin: '-35% 0px -60% 0px' });
    for (const s of map.keys()) if (s) io.observe(s);
  }
}
