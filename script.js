const button=document.querySelector('.menu');
const nav=document.querySelector('#navigation');
const isHebrew=document.documentElement.lang==='he';
const label=isHebrew?'תפריט':'Menu';
const closeLabel=isHebrew?'סגירה':'Close';
function closeMenu(){nav.classList.remove('open');button.setAttribute('aria-expanded','false');button.textContent=label;}
button.addEventListener('click',()=>{const open=button.getAttribute('aria-expanded')!=='true';nav.classList.toggle('open',open);button.setAttribute('aria-expanded',String(open));button.textContent=open?closeLabel:label;});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
const languages=document.querySelectorAll('.language-switch a');
function syncLanguageLinks(){languages.forEach(a=>{a.hash=location.hash;});}
window.addEventListener('hashchange',syncLanguageLinks);syncLanguageLinks();
