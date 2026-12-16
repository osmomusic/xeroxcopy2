/* Accessibility menu for xeroxmusic.com (supplements the site's built-in accessibility per SI 5568 / WCAG 2.0 AA).
   Settings are saved in this browser only. */
(function () {
  var KEY = 'xerox-a11y-v1';
  var he = document.documentElement.lang === 'he';
  var root = (document.querySelector('meta[name="site-root"]') || {}).content || '/';
  var T = he ? {
    btn: 'תפריט נגישות', title: 'נגישות', bigger: 'הגדלת טקסט', smaller: 'הקטנת טקסט', contrast: 'ניגודיות גבוהה', light: 'רקע בהיר',
    links: 'הדגשת קישורים', font: 'גופן קריא', motion: 'עצירת אנימציות', cursor: 'סמן גדול', reset: 'איפוס הגדרות', statement: 'הצהרת נגישות', close: 'סגירה'
  } : {
    btn: 'Accessibility menu', title: 'Accessibility', bigger: 'Bigger text', smaller: 'Smaller text', contrast: 'High contrast', light: 'Light background',
    links: 'Highlight links', font: 'Readable font', motion: 'Stop animations', cursor: 'Big cursor', reset: 'Reset settings', statement: 'Accessibility statement', close: 'Close'
  };
  var s = {};
  try { s = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) {}
  var html = document.documentElement;

  var css = 'html.a11y-contrast,html.a11y-contrast body{background:#000!important}html.a11y-contrast body *:not(img):not(iframe):not(svg):not(.a11y-fab):not(.a11y-fab *){background-color:#000!important;color:#fff!important;border-color:#ff0!important}html.a11y-contrast a,html.a11y-contrast a *{color:#ff0!important}' +
    'html.a11y-light,html.a11y-light body{background:#fff!important}html.a11y-light body *:not(img):not(iframe):not(svg):not(.a11y-fab):not(.a11y-fab *){background-color:#fff!important;color:#111!important;border-color:#333!important}html.a11y-light a,html.a11y-light a *{color:#0033cc!important}html.a11y-light img[alt="XEROX"]{filter:invert(1)}' +
    'html.a11y-links a{text-decoration:underline!important;text-underline-offset:3px;outline:2px dashed currentColor;outline-offset:2px}' +
    'html.a11y-font body,html.a11y-font body *:not(.a11y-fab):not(.a11y-fab *){font-family:Arial,Helvetica,sans-serif!important;letter-spacing:.02em!important;word-spacing:.1em}' +
    'html.a11y-motion *,html.a11y-motion *::before,html.a11y-motion *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}' +
    'html.a11y-cursor,html.a11y-cursor *{cursor:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2740%27 height=%2740%27 viewBox=%270 0 24 24%27%3E%3Cpath d=%27M4 2l16 10-7 1 4 8-3 1-4-8-6 5z%27 fill=%27%23000%27 stroke=%27%23fff%27 stroke-width=%271.5%27/%3E%3C/svg%3E") 4 2,auto!important}' +
    '.a11y-fab{position:fixed;z-index:55;inset-inline-start:14px;bottom:14px;font:15px/1.4 Arial,Helvetica,sans-serif}' +
    '.a11y-fab>button{width:52px;height:52px;border-radius:50%;border:2px solid #fff;background:#0a58ca;color:#fff;cursor:pointer;display:grid;place-items:center;box-shadow:0 4px 18px rgba(0,0,0,.45)}' +
    '.a11y-fab>button svg{width:30px;height:30px}' +
    '.a11y-panel{position:absolute;bottom:62px;inset-inline-start:0;width:min(290px,calc(100vw - 28px));background:#fff;color:#111;border-radius:10px;padding:14px;box-shadow:0 10px 40px rgba(0,0,0,.45)}' +
    '.a11y-panel h2{font:700 18px Arial,Helvetica,sans-serif;margin:0 0 10px;color:#111;letter-spacing:0}' +
    '.a11y-panel .g{display:grid;grid-template-columns:1fr 1fr;gap:8px}' +
    '.a11y-panel button,.a11y-panel a{display:flex;align-items:center;justify-content:center;text-align:center;min-height:46px;padding:8px;border:1px solid #9aa4ad;border-radius:8px;background:#f4f6f8;color:#111;font:600 14px Arial,Helvetica,sans-serif;cursor:pointer;text-decoration:none}' +
    '.a11y-panel button[aria-pressed="true"]{background:#0a58ca;color:#fff;border-color:#0a58ca}' +
    '.a11y-panel .w{grid-column:1/-1}' +
    '.a11y-fab button:focus-visible,.a11y-panel a:focus-visible{outline:3px solid #f2b630;outline-offset:2px}' +
    '@media(max-width:700px){.a11y-fab{bottom:calc(68px + env(safe-area-inset-bottom))}.a11y-fab>button{width:46px;height:46px}}' +
    '@media print{.a11y-fab{display:none}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function apply() {
    ['contrast', 'light', 'links', 'font', 'motion', 'cursor'].forEach(function (k) { html.classList.toggle('a11y-' + k, !!s[k]); });
    html.style.zoom = s.size ? String(1 + s.size * 0.12) : '';
    document.querySelectorAll('.a11y-panel [data-k]').forEach(function (b) { b.setAttribute('aria-pressed', s[b.dataset.k] ? 'true' : 'false'); });
    try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {}
  }
  apply();

  function build() {
    var w = document.createElement('div'); w.className = 'a11y-fab'; w.dir = he ? 'rtl' : 'ltr';
    w.innerHTML = '<button type="button" aria-expanded="false" aria-controls="a11y-panel" aria-label="' + T.btn + '" title="' + T.btn + '">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><circle cx="12" cy="4" r="2"/><path d="M19 9h-5v13h-2v-6h-0v6h-2V9H5V7h14z"/></svg></button>' +
      '<div class="a11y-panel" id="a11y-panel" role="dialog" aria-label="' + T.title + '" hidden><h2>' + T.title + '</h2><div class="g">' +
      '<button type="button" data-size="1">A+ ' + T.bigger + '</button><button type="button" data-size="-1">A− ' + T.smaller + '</button>' +
      '<button type="button" data-k="contrast">' + T.contrast + '</button><button type="button" data-k="light">' + T.light + '</button>' +
      '<button type="button" data-k="links">' + T.links + '</button><button type="button" data-k="font">' + T.font + '</button>' +
      '<button type="button" data-k="motion">' + T.motion + '</button><button type="button" data-k="cursor">' + T.cursor + '</button>' +
      '<button type="button" data-reset class="w">' + T.reset + '</button>' +
      '<a class="w" href="' + root + (he ? 'he/' : '') + 'accessibility/">' + T.statement + '</a>' +
      '<button type="button" data-close class="w">' + T.close + '</button></div></div>';
    document.body.appendChild(w);
    var btn = w.firstElementChild, panel = w.querySelector('.a11y-panel');
    function toggle(open) { panel.hidden = !open; btn.setAttribute('aria-expanded', open); if (open) panel.querySelector('button').focus(); }
    btn.addEventListener('click', function () { toggle(panel.hidden); });
    panel.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.size) { s.size = Math.max(-1, Math.min(4, (s.size || 0) + (+b.dataset.size))); }
      else if (b.dataset.k) { s[b.dataset.k] = !s[b.dataset.k]; if (b.dataset.k === 'contrast' && s.contrast) s.light = false; if (b.dataset.k === 'light' && s.light) s.contrast = false; }
      else if (b.hasAttribute('data-reset')) { s = {}; }
      else if (b.hasAttribute('data-close')) { toggle(false); btn.focus(); return; }
      apply();
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) { toggle(false); btn.focus(); } });
    apply();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
