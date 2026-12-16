/* Scroll-reveal for xeroxmusic.com. The site's accessibility menu can stop all motion. */
(function(){
  if (!('IntersectionObserver' in window)) return;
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

/* extra spice: scroll progress, cursor light, count-up stats */
(function(){
  var reduce = false;
  function still(){ return reduce || document.documentElement.classList.contains('a11y-motion'); }
  var bar = document.createElement('div'); bar.className = 'fx-progress'; bar.setAttribute('aria-hidden','true'); document.body.appendChild(bar);
  var tick = false;
  function prog(){ tick = false; var h = document.documentElement.scrollHeight - innerHeight; bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, scrollY / h) : 0) + ')'; }
  addEventListener('scroll', function(){ if (!tick) { tick = true; requestAnimationFrame(prog); } }, {passive:true}); prog();
  if (matchMedia('(pointer:fine)').matches && !reduce) {
    var g = document.createElement('div'); g.className = 'fx-glow'; g.setAttribute('aria-hidden','true'); document.body.appendChild(g);
    var x = 0, y = 0, raf = 0;
    addEventListener('mousemove', function(e){ x = e.clientX; y = e.clientY; g.classList.add('on'); if (!raf) raf = requestAnimationFrame(function(){ raf = 0; g.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)'; }); }, {passive:true});
    document.addEventListener('mouseleave', function(){ g.classList.remove('on'); });
  }
  if (reduce || !('IntersectionObserver' in window)) return;
  [].forEach.call(document.querySelectorAll('.stats strong'), function(s){
    var n = s.firstChild; if (!n || n.nodeType !== 3) return;
    var m = n.nodeValue.match(/^(\d+)(.*)$/); if (!m) return;
    var end = +m[1], rest = m[2], start = end > 1900 ? 1980 : 0;
    s.setAttribute('aria-label', s.textContent.trim());
    var io = new IntersectionObserver(function(es){ if (!es[0].isIntersecting) return; io.disconnect(); if (still()) return;
      var t0 = performance.now(), dur = 1400;
      (function step(t){ var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3); n.nodeValue = Math.round(start + (end - start) * e) + rest; if (p < 1) requestAnimationFrame(step); })(t0);
    }, {threshold:.6});
    io.observe(s);
  });
})();

/* logo jolt when hovered or touched */
(function(){
  function jolt(el){ if (document.documentElement.classList.contains('a11y-motion') || el.classList.contains('jolt')) return; el.classList.add('jolt'); el.addEventListener('animationend', function f(e){ if (e.target !== el) return; el.classList.remove('jolt'); el.removeEventListener('animationend', f); }); }
  [].forEach.call(document.querySelectorAll('h1 .logo, .brand'), function(img){
    var el = img.closest('h1') || img;
    el.addEventListener('mouseenter', function(){ jolt(el); });
    el.addEventListener('touchstart', function(){ jolt(el); }, {passive:true});
  });
})();

/* phones: tap feedback (glow ripple at the finger + links/buttons pop) */
(function(){
  if (!matchMedia('(hover:none)').matches) return;
  var SEL = 'nav a,.language-switch a,footer a,.text-link,.section-title>a,.mix-row>a,.two-columns a,.listen-links a,.legal-links a,.sc-credit a,main p a,.booking-contacts a,.tabbar a,.button,.release .art,.yt-play,.rel-card';
  document.addEventListener('touchstart', function(e){
    if (document.documentElement.classList.contains('a11y-motion')) return;
    var t = e.touches[0]; if (!t) return;
    var r = document.createElement('div'); r.className = 'fx-touch'; r.setAttribute('aria-hidden','true');
    r.style.setProperty('--p', 'translate3d(' + t.clientX + 'px,' + t.clientY + 'px,0)'); r.style.transform = 'var(--p)';
    document.body.appendChild(r); setTimeout(function(){ r.remove(); }, 650);
    var el = e.target.closest && e.target.closest(SEL);
    if (el) { el.classList.add('tap'); setTimeout(function(){ el.classList.remove('tap'); }, 450); }
  }, {passive:true});
})();
