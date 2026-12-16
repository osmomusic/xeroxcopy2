/* Marketing tags for xeroxmusic.com.
   Paste your IDs below and push — nothing loads while they are empty,
   and nothing loads before the visitor accepts the matching cookies (consent.js).
   GA4:        Google Analytics → Admin → Data streams → Measurement ID (G-XXXXXXX)
   Meta Pixel: Meta Events Manager → Data sources → Pixel ID (15–16 digits)
   Google Ads: Google Ads → Tools → Conversions → Tag ID (AW-XXXXXXXXX) */
(function(){
  var GA4_ID = '';
  var META_PIXEL_ID = '';
  var GOOGLE_ADS_ID = '';

  var started = {};
  function start(c) {
  // Loads only what the visitor agreed to in the cookie banner (consent.js)
  var gtagIds = [c.analytics && GA4_ID, c.marketing && GOOGLE_ADS_ID].filter(Boolean).filter(function(id){ return !started[id]; });
  gtagIds.forEach(function(id){ started[id] = true; });
  if (gtagIds.length) {
    var s = document.createElement('script'); s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + gtagIds[0];
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function(){ dataLayer.push(arguments); };
    gtag('js', new Date());
    gtagIds.forEach(function(id){ gtag('config', id, {anonymize_ip: true}); });
  }
  if (c.marketing && META_PIXEL_ID && !started.meta) {
    started.meta = true;
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', META_PIXEL_ID); fbq('track', 'PageView');
  }
  }
  if (window.xeroxConsent) start(window.xeroxConsent);
  document.addEventListener('xerox:consent', function(e){ start(e.detail); });
  // Conversion events: store clicks, booking email, EPK download
  function track(name, params){
    if (window.gtag) gtag('event', name, params);
    if (window.fbq) fbq('trackCustom', name, params);
  }
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('a'); if (!a) return;
    var h = a.getAttribute('href') || '';
    if (h.indexOf('mailto:') === 0) track('booking_email_click', {link_url: h});
    else if (a.hasAttribute('download')) track('epk_download', {file_name: a.getAttribute('download')});
    else if (a.classList.contains('az-store')) track('store_click', {store: (a.querySelector('.az-service')||{}).textContent, page: location.pathname});
    else if (/^https?:/.test(h) && h.indexOf(location.host) < 0) track('outbound_click', {link_url: h});
  }, true);
})();
