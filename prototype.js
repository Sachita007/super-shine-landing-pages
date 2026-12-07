// Run locally: python3 -m http.server 4173 --bind 127.0.0.1. A–E are previews; F submits through GHL.
function VariantA() {
  const {header, benefits, why, portfolio, quote, faq, footer, button} = window.UI;
  return `${header()}
  <main id="main">
    <section class="studio-hero container">
      <div class="studio-copy">
        <div class="hero-location"><span class="status-dot"></span> LIMITED-TIME OFFER · STOCKTON, CA</div>
        <h1>10-year premium<br><em>ceramic coating.</em></h1>
        <div class="studio-offer"><strong>$499</strong><div><s>Normally $1,200</s><span class="offer-save">SAVE $701</span></div></div>
        <p>Exceptional gloss. Everyday protection. Premium ceramic coating with up to a 10-year warranty.</p>
        <div class="hero-buttons">${button('Claim my $499 offer')}<a class="text-link" href="#portfolio">See the finish ↗</a></div>
        <div class="hero-assurance"><span>Free, no-pressure quote</span><span>Up to 10-year warranty</span></div>
      </div>
      <div class="studio-visual">
        <img src="assets/corvette.webp" alt="Glossy gray Corvette reflecting the lights of a detailing studio" width="1142" height="1324" fetchpriority="high">
        <div class="image-topline"><span>THE ART OF PROTECTION</span><span>SUPER SHINE / 01</span></div>
        <div class="warranty-badge"><small>UP TO</small><strong>10</strong><span>YEAR<br>WARRANTY</span></div>
        <div class="image-caption"><span>PREMIUM CERAMIC COATING</span><span>DETAILS MAKE THE DIFFERENCE ↗</span></div>
      </div>
    </section>
    <div class="studio-trust container"><div class="google-rating"><span class="google-letter">G</span><div><span class="stars" aria-label="Google rating">★★★★★</span><b>4.9 on Google</b><small>Trusted by Stockton area drivers</small></div></div><div><strong>100+ happy customers</strong><small>A local reputation built on care</small></div><div><strong>Multi-certified specialists</strong><small>Expert hands. Exceptional finish.</small></div><div><strong>No surprises. Just shine.</strong><small>Honest work. Transparent pricing.</small></div></div>
    ${benefits()}
    <div class="container"><section class="studio-statement"><img src="assets/coating.webp" alt="Close-up showing a ceramic-coated automotive finish" width="800" height="600" loading="lazy"><div><span class="eyebrow">PROTECT WHAT MOVES YOU</span><h2>Built for the road.<br>Ready for the<br>second looks.</h2><p>Sun, dirt, and everyday driving take a toll on paint. Our premium ceramic coating puts a durable layer between your finish and the elements — without hiding what makes it yours.</p>${button('Give your paint an upgrade')}</div></section></div>
    ${why()}${portfolio()}${quote()}${faq()}
  </main>${footer()}`;
}
const variants = {A: {name: 'Midnight Studio', render: VariantA}, B: {name: 'The Atelier', render: window.VariantB}, C: {name: 'Performance', render: window.VariantC}, D: {name: 'Purple Noir', render: window.VariantD}, E: {name: 'Silver Signature', render: window.VariantE}, F: {name: 'Daylight Studio'}};
const keys = Object.keys(variants);
let current;
// The pre-rendered Daylight page (F) is the live landing page. Off localhost it is locked to F so
// in-page #links (popstate), arrow keys or ?variant= can never swap in a preview-only design.
const isLocalPreview = ['localhost','127.0.0.1','[::1]',''].includes(location.hostname);
const initialVariant = document.getElementById('app').dataset.variant || 'A';
const liveLocked = initialVariant === 'F' && !isLocalPreview;
const quoteDialog = document.getElementById('quote-dialog');
let quoteTrigger;
function renderVariant(key, updateUrl = false) {
  if (quoteDialog.open) quoteDialog.close();
  current = liveLocked ? 'F' : (keys.includes(key) ? key : 'A');
  const app = document.getElementById('app');
  if (current === 'F' && app.dataset.variant !== 'F') {
    const url = new URL('daylight.html', location.href);
    url.search = location.search;
    url.searchParams.set('variant', 'F');
    url.hash = updateUrl ? '' : location.hash;
    location[updateUrl ? 'assign' : 'replace'](url.href);
    return;
  }
  if (updateUrl) {
    const url = new URL(location.href);
    url.pathname = new URL(current === 'F' ? 'daylight.html' : './', location.href).pathname;
    url.searchParams.set('variant', current);
    url.hash = '';
    history.pushState({}, '', url);
  }
  document.body.className = `variant-${current.toLowerCase()}`;
  // The static F page already contains live frames. Never replace or reparent them.
  if (current !== 'F') app.innerHTML = variants[current].render();
  app.dataset.variant = current;
  const dialogForm = quoteDialog.querySelector('.dialog-form');
  dialogForm.replaceChildren();
  if (current !== 'F') {
    const quoteForm = document.querySelector('#quote .quote-form').cloneNode(true);
    quoteForm.querySelector('input').autofocus = true;
    dialogForm.append(quoteForm);
  }
  document.getElementById('variant-label').textContent = `${current} — ${variants[current].name}`;
  // The live page (F) keeps its SEO title from build-daylight.mjs.
  if (current !== 'F') document.title = `${variants[current].name} | Super Shine Auto Detailing`;
  document.querySelectorAll('.variant-dots a').forEach(a => {
    if (new URL(a.href).searchParams.get('variant') === current) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  if (updateUrl) window.scrollTo({top: 0, behavior: 'instant'});
}
function cycle(direction) { if (liveLocked) return; renderVariant(keys[(keys.indexOf(current) + direction + keys.length) % keys.length], true); }
document.querySelector('.prototype-switcher').addEventListener('click', event => {
  const arrow = event.target.closest('[data-direction]');
  if (arrow) cycle(Number(arrow.dataset.direction));
  const link = event.target.closest('.variant-dots a');
  if (link) { event.preventDefault(); renderVariant(new URL(link.href).searchParams.get('variant'), true); }
});
document.addEventListener('keydown', event => {
  if (quoteDialog.open || event.target.closest('input,textarea,select,[contenteditable]:not([contenteditable="false"])') || event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') { event.preventDefault(); cycle(event.key === 'ArrowRight' ? 1 : -1); }
});
document.addEventListener('click', event => {
  const toggle = event.target.closest('.menu-toggle');
  const menu = document.getElementById('mobile-menu');
  if (toggle) { menu.hidden = !menu.hidden; toggle.setAttribute('aria-expanded', String(!menu.hidden)); }
  if (event.target.closest('#mobile-menu a')) { menu.hidden = true; document.querySelector('.menu-toggle').setAttribute('aria-expanded', 'false'); }
  const trigger = event.target.closest('a[href="#quote"]');
  if (trigger && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
    event.preventDefault();
    const inlineQuote = document.getElementById('hero-quote');
    if (inlineQuote) {
      inlineQuote.closest('.daylight-card').scrollIntoView({block: 'start'});
      inlineQuote.querySelector('iframe').focus({preventScroll: true});
    } else {
      quoteTrigger = trigger.closest('#mobile-menu') ? document.querySelector('.menu-toggle') : trigger;
      quoteDialog.showModal();
    }
  }
});
quoteDialog.querySelector('.dialog-close').addEventListener('click', () => quoteDialog.close());
quoteDialog.addEventListener('click', event => {
  if (event.target !== quoteDialog) return;
  const bounds = quoteDialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) quoteDialog.close();
});
quoteDialog.addEventListener('close', () => {
  if (quoteTrigger?.isConnected) quoteTrigger.focus({preventScroll: true});
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !document.getElementById('mobile-menu').hidden) {
    document.getElementById('mobile-menu').hidden = true;
    const toggle = document.querySelector('.menu-toggle');
    toggle.setAttribute('aria-expanded','false'); toggle.focus();
  }
});
document.addEventListener('submit', event => {
  if (!event.target.matches('.quote-form')) return;
  event.preventDefault();
  const form = event.target;
  const status = form.querySelector('.form-status');
  const data = new FormData(form);
  status.textContent = `Preview ready for ${data.get('vehicle').trim()}. This request has not been sent. Call (855) 941-1950 or use the live website to claim the $499 offer.`;
  status.hidden = false;
  status.focus();
});
window.addEventListener('popstate', () => { if (!liveLocked) renderVariant(new URLSearchParams(location.search).get('variant') || initialVariant); });
renderVariant(new URLSearchParams(location.search).get('variant') || document.getElementById('app').dataset.variant);
// Keep comparison controls out of non-local deployment previews; all variant URLs still work.
if (!isLocalPreview) document.querySelector('.prototype-switcher').hidden = true;
