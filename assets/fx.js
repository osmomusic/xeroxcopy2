/* Scroll-reveal for xeroxmusic.com. Skipped when the visitor prefers reduced motion. */
(function(){
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  var sel = 'main .section .eyebrow, main .section h2, main .section .large, main .prose p, main .seo-intro, main .release, main .stats > div, main .two-columns > *, main .mix-feature > *, main .mix-row, main .live-photo, main .collaborators, main .labels p, main .booking-contacts > *, main .legal h3, main .legal p, main .legal ul';
  var els = [].slice.call(document.querySelectorAll(sel)).filter(function(el){ return el.getBoundingClientRect().top > innerHeight * 0.9; });
  if (!els.length) return;
  document.documentElement.classList.add('fx');
  var groups = new Map();
  els.forEach(function(el){
    var p = el.parentElement, i = groups.get(p) || 0; groups.set(p, i + 1);
    el.style.setProperty('--d', Math.min(i, 5) * 0.08 + 's');
    el.setAttribute('data-reveal', '');
  });
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){ if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  els.forEach(function(el){ io.observe(el); });
  // safety: never leave content hidden (e.g. printing, anchors)
  addEventListener('beforeprint', function(){ els.forEach(function(el){ el.classList.add('in'); }); });
})();

document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.yt-play');if(!b)return;var i=document.createElement('iframe');i.src=b.dataset.embed||('https://www.youtube-nocookie.com/embed/'+b.dataset.yt+'?autoplay=1&rel=0');i.title=b.dataset.title||'YouTube video';i.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';i.allowFullscreen=true;b.replaceWith(i);i.focus();});
