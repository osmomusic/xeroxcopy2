/* Cookie consent for xeroxmusic.com.
   Nothing non-essential runs before the visitor chooses:
   - analytics (Google Analytics) and marketing (Meta Pixel / Google Ads) load from tracking.js only with consent
   - media (Spotify / YouTube players) load only with consent, or when the visitor presses the player button
   The choice is stored in this browser (localStorage) for 12 months and can be changed via "Cookie settings". */
(function () {
  var KEY = 'xerox-consent-v1';
  var he = document.documentElement.lang === 'he';
  var root = (document.querySelector('meta[name="site-root"]') || {}).content || '/';
  var T = he ? {
    title: 'עוגיות ופרטיות',
    text: 'אנחנו משתמשים בעוגיות הכרחיות להפעלת האתר. בהסכמתך נשתמש גם בעוגיות סטטיסטיקה ושיווק ובנגני Spotify ויוטיוב, שעשויים לשמור עוגיות משלהם.',
    policy: 'מדיניות פרטיות ועוגיות',
    accept: 'אישור הכל', reject: 'דחייה', settings: 'הגדרות', save: 'שמירת הבחירה',
    necessary: 'הכרחיות — תמיד פעילות (שמירת הבחירה שלך והגדרות נגישות)',
    analytics: 'סטטיסטיקה — Google Analytics, למדידת כניסות',
    marketing: 'שיווק — Meta Pixel ו־Google Ads, למדידת קמפיינים',
    media: 'מדיה — נגני Spotify ויוטיוב בדפי הריליסים',
    load: 'הצגת הנגן', loadNote: 'הנגן נטען מ־{s} ועשוי לשמור עוגיות.'
  } : {
    title: 'Cookies & privacy',
    text: 'We use essential cookies to run this site. With your consent we also use analytics and marketing cookies and Spotify / YouTube players, which may set their own cookies.',
    policy: 'Privacy & cookie policy',
    accept: 'Accept all', reject: 'Reject', settings: 'Settings', save: 'Save my choice',
    necessary: 'Essential — always on (stores your choice and accessibility settings)',
    analytics: 'Analytics — Google Analytics, to count visits',
    marketing: 'Marketing — Meta Pixel and Google Ads, to measure campaigns',
    media: 'Media — Spotify and YouTube players on release pages',
    load: 'Show player', loadNote: 'The player loads from {s} and may set cookies.'
  };

  function read() {
    try {
      var v = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (v && Date.now() - v.ts < 365 * 864e5) return v;
    } catch (e) {}
    return null;
  }
  function write(c) {
    c.ts = Date.now();
    try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {}
    apply(c);
  }
  function apply(c) {
    window.xeroxConsent = c;
    document.dispatchEvent(new CustomEvent('xerox:consent', { detail: c }));
    if (c.media) loadAllEmbeds();
  }

  // ---- embeds: <iframe data-src> become live only with consent or a click
  function loadEmbed(f) {
    if (!f.dataset.src) return;
    f.src = f.dataset.src; f.removeAttribute('data-src');
    var ph = f.previousElementSibling;
    if (ph && ph.classList.contains('embed-ph')) ph.remove();
    f.hidden = false;
  }
  function loadAllEmbeds() { document.querySelectorAll('iframe[data-src]').forEach(loadEmbed); }
  function placeholders() {
    document.querySelectorAll('iframe[data-src]').forEach(function (f) {
      if (f.previousElementSibling && f.previousElementSibling.classList.contains('embed-ph')) return;
      var svc = /youtube/.test(f.dataset.src) ? 'YouTube' : 'Spotify';
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'embed-ph';
      b.innerHTML = '<strong>▶︎ ' + T.load + ' — ' + svc + '</strong><span>' + T.loadNote.replace('{s}', svc) + '</span>';
      b.addEventListener('click', function () { loadEmbed(f); });
      f.hidden = true; f.parentNode.insertBefore(b, f);
    });
  }

  // ---- banner
  var css = '.ck{position:fixed;z-index:80;left:12px;right:12px;bottom:12px;max-width:560px;margin:0 auto;background:#0b1a1c;color:#f6eedb;border:1px solid #f2b630;padding:18px;font:15px/1.55 Arial,Helvetica,sans-serif;box-shadow:0 10px 40px rgba(0,0,0,.5)}' +
    '.ck h2{font-size:17px;margin:0 0 6px;letter-spacing:0;line-height:1.3}.ck p{margin:0 0 12px;color:#d6dedb}.ck a{color:#f2b630;text-decoration:underline}' +
    '.ck .row{display:flex;flex-wrap:wrap;gap:8px}.ck button{font:700 14px Arial,Helvetica,sans-serif;min-height:44px;padding:10px 16px;border:1px solid #f2b630;cursor:pointer}' +
    '.ck .acc{background:#f2b630;color:#111}.ck .sec{background:transparent;color:#f6eedb;border-color:#5b8587}' +
    '.ck label{display:flex;gap:10px;align-items:flex-start;margin:0 0 10px;color:#e8eeec}.ck input{width:20px;height:20px;margin-top:2px;accent-color:#f2b630;flex:none}' +
    '.ck button:focus-visible,.ck input:focus-visible,.ck a:focus-visible{outline:3px solid #fff;outline-offset:2px}' +
    '@media(max-width:700px){.ck{bottom:calc(66px + env(safe-area-inset-bottom))}}' +
    '.embed-ph{display:flex;flex-direction:column;gap:4px;align-items:center;justify-content:center;width:100%;min-height:152px;border:1px dashed rgba(255,255,255,.35);border-radius:10px;background:#0d1720;color:#eef5fa;font:14px/1.5 "Space Grotesk",Arial,sans-serif;cursor:pointer;padding:16px;text-align:center}.embed-ph strong{font-size:16px}.embed-ph span{font-size:13px;color:#c3d2dd}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function open(showSettings) {
    var old = document.getElementById('ck'); if (old) old.remove();
    var c = read() || { analytics: false, marketing: false, media: false };
    var d = document.createElement('div');
    d.id = 'ck'; d.className = 'ck'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'false'); d.setAttribute('aria-labelledby', 'ck-t');
    d.dir = he ? 'rtl' : 'ltr';
    d.innerHTML = '<h2 id="ck-t">' + T.title + '</h2><p>' + T.text + ' <a href="' + root + (he ? 'he/' : '') + 'privacy/">' + T.policy + '</a></p>' +
      '<div class="ck-set"' + (showSettings ? '' : ' hidden') + '>' +
      '<label><input type="checkbox" checked disabled> ' + T.necessary + '</label>' +
      '<label><input type="checkbox" id="ck-a"' + (c.analytics ? ' checked' : '') + '> ' + T.analytics + '</label>' +
      '<label><input type="checkbox" id="ck-m"' + (c.marketing ? ' checked' : '') + '> ' + T.marketing + '</label>' +
      '<label><input type="checkbox" id="ck-v"' + (c.media ? ' checked' : '') + '> ' + T.media + '</label></div>' +
      '<div class="row"><button type="button" class="acc" data-a="all">' + T.accept + '</button>' +
      '<button type="button" class="sec" data-a="none">' + T.reject + '</button>' +
      '<button type="button" class="sec" data-a="' + (showSettings ? 'save' : 'settings') + '">' + (showSettings ? T.save : T.settings) + '</button></div>';
    document.body.appendChild(d);
    d.addEventListener('click', function (e) {
      var a = e.target.getAttribute && e.target.getAttribute('data-a'); if (!a) return;
      if (a === 'settings') { open(true); return; }
      if (a === 'all') write({ analytics: true, marketing: true, media: true });
      else if (a === 'none') write({ analytics: false, marketing: false, media: false });
      else write({ analytics: d.querySelector('#ck-a').checked, marketing: d.querySelector('#ck-m').checked, media: d.querySelector('#ck-v').checked });
      d.remove();
    });
    var first = d.querySelector('button'); if (first && showSettings) first.focus();
  }

  window.xeroxOpenCookies = function () { open(true); };
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-cookie-settings]');
    if (a) { e.preventDefault(); open(true); }
  });

  function init() {
    placeholders();
    var c = read();
    if (c) apply(c); else open(false);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
