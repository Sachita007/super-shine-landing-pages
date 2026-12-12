// Variant F build source. Run `node build-daylight.mjs` after changing this or shared content.
// Hero: assets/hero-shop.webp, the Super Shine shop on Teepee Dr from their Google Business listing (see research.md).
// Saved in GHL Custom CSS (the parent cannot style a cross-origin form):
// .hl-app .hl_form-builder--main, #_builder-form .fields-container { padding: 0 !important; }
// .ghl-form-wrap { margin: 0 !important; }
// #_builder-form { padding: 0 !important; border: 0 !important; box-shadow: none !important; }
window.VariantF = () => {
  const {header, benefits, why, portfolio, faq, footer, button, phoneIcon} = window.UI;
  // Plain inline frames avoid GHL's layout wrappers reparenting and reloading the document.
  const form = index => `<iframe class="ghl-form-frame" id="inline-aOzToGS2zimSOi3gUPpY-${index}"
    src="https://api.leadconnectorhq.com/widget/form/aOzToGS2zimSOi3gUPpY"
    title="Request your free ceramic coating quote" height="390" loading="eager"
    sandbox="allow-scripts allow-forms allow-same-origin allow-popups"
    data-form-id="aOzToGS2zimSOi3gUPpY"></iframe>`;
  return `${header()}
  <main id="main">
    <section class="daylight-hero" aria-labelledby="daylight-title">
      <img class="daylight-backdrop" src="assets/hero-shop.webp" alt="" width="1600" height="900" fetchpriority="high">
      <div class="container daylight-grid">
        <div class="daylight-copy">
          <span class="eyebrow holiday-eyebrow"><b>✦ HOLIDAY SPECIAL</b>STOCKTON, CA</span>
          <h1 id="daylight-title">Stockton's 10-&#8288;Year<br><span>Ceramic Coating.</span></h1>
          <div class="daylight-offer"><strong>$499</strong><div><s>Normally $1,200</s><span>SAVE $701</span></div></div>
          <p>Exceptional gloss. Everyday protection. Premium ceramic coating with up to a 10-year warranty, applied by your local, multi-certified coating experts in Stockton.</p>
          <div class="hero-buttons"><a class="button hero-call" href="tel:+18559411950" aria-label="Call Super Shine at (855) 941-1950">${phoneIcon}(855) 941-1950</a><a class="text-link" href="#portfolio">See the finish ↗</a></div>
          <div class="hero-assurance"><span>Free, no-pressure quote</span><span>Local certified coating pros</span></div>
        </div>
        <aside class="daylight-card" aria-labelledby="daylight-form-title">
          <h2 id="daylight-form-title">Your Shine Starts Here.</h2>
          <p>Your free Stockton quote starts with your name, number, and vehicle.</p>
          <div id="hero-quote">${form(0)}</div>
        </aside>
      </div>
    </section>
    <div class="daylight-dark">
    <div class="studio-trust container"><div class="google-rating"><span class="google-letter">G</span><div><span class="stars" aria-label="Google rating">★★★★★</span><b>4.9 On Google</b><small>Trusted by Stockton area drivers</small></div></div><div><strong>100+ Happy Local Customers</strong><small>A Stockton reputation built on care</small></div><div><strong>Up To 10-Year Warranty</strong><small>Ask about coverage and care</small></div><div><strong>No Surprises. Just Shine.</strong><small>Honest work. Transparent pricing.</small></div></div>
    </div>
    ${benefits()}
    <div class="daylight-dark daylight-story">
    <div class="container"><section class="studio-statement"><img src="assets/coating.webp" alt="Close-up of a ceramic-coated finish at Super Shine Auto Detailing in Stockton, CA" width="800" height="600" loading="lazy"><div><span class="eyebrow">PROTECT WHAT MOVES YOU</span><h2>Built For The Road.<br>Ready For The<br>Second Looks.</h2><p>Valley sun, dust, and everyday Stockton driving take a toll on paint. Our premium ceramic coating puts a durable layer between your finish and the elements — without hiding what makes it yours.</p>${button('Give your paint an upgrade')}</div></section></div>
      ${why()}
    </div>
    ${portfolio()}
    <section id="reviews" class="reviews-section" aria-labelledby="reviews-title">
      <div class="section container">
        <div class="section-heading"><span class="eyebrow">GOOGLE REVIEWS · CERAMIC COATING</span><h2 id="reviews-title">Stockton Drivers.<br>Real Reviews.</h2><div class="review-summary"><strong>4.9 <span class="stars" aria-hidden="true">★★★★★</span></strong><a href="https://maps.app.goo.gl/FLv91iT5DFukFXYB7" target="_blank" rel="noopener noreferrer">78 reviews on Google ↗</a></div></div>
        <div class="review-carousel">
          <div id="review-track" class="review-track" role="region" aria-label="Ceramic coating customer reviews" aria-describedby="reviews-help" tabindex="0">
          <article class="review-card" aria-label="Review 1 of 5">
            <div class="review-top"><span class="stars" aria-label="5 out of 5 stars">★★★★★</span><span class="google-letter" aria-hidden="true">G</span></div>
            <img class="review-photo" src="assets/review-oke-iese.webp" alt="Black Audi A8 L under the hexagon lights at Super Shine, from Oke Iese’s Google review" width="900" height="675" loading="lazy" decoding="async">
            <blockquote>“I brought my Audi 8A L Quattro to Super Shine and they came through for me! Driving from West Sacramento, I wasn’t sure what I was going to get but Jesus and his team came through. My car looks beautiful! Thank you Super Shine!”</blockquote>
            <div class="review-author"><span class="avatar" aria-hidden="true">OI</span><div><strong>Oke Iese</strong><small>Google review · Ceramic coating</small></div></div>
            <a class="review-source" href="https://maps.app.goo.gl/FLv91iT5DFukFXYB7" target="_blank" rel="noopener noreferrer">Read reviews on Google ↗</a>
          </article>
          <article class="review-card" aria-label="Review 2 of 5">
            <div class="review-top"><span class="stars" aria-label="5 out of 5 stars">★★★★★</span><span class="google-letter" aria-hidden="true">G</span></div>
            <img class="review-photo" src="assets/review-jstn-tczn.webp" alt="White 2026 Toyota Prius after its ceramic coating, from Jstn Tczn’s Google review" width="900" height="506" loading="lazy" decoding="async">
            <blockquote>“Just got my 2026 Prius a ceramic coating this afternoon, and I absolutely love it! The paint looks incredible and has a crazy glossy finish now. Jesus was super professional and got it done right on schedule. Highly recommend if you want to keep your car looking pristine!”</blockquote>
            <div class="review-author"><span class="avatar" aria-hidden="true">JT</span><div><strong>Jstn Tczn</strong><small>Google review · Ceramic coating</small></div></div>
            <a class="review-source" href="https://maps.app.goo.gl/FLv91iT5DFukFXYB7" target="_blank" rel="noopener noreferrer">Read reviews on Google ↗</a>
          </article>
          <article class="review-card" aria-label="Review 3 of 5">
            <div class="review-top"><span class="stars" aria-label="5 out of 5 stars">★★★★★</span><span class="google-letter" aria-hidden="true">G</span></div>
            <img class="review-photo" src="assets/review-jeff-bean.webp" alt="Gray RAM pickup after its ceramic coating, from Jeff Bean’s Google review" width="900" height="675" loading="lazy" decoding="async">
            <blockquote>“Jesus applied a ceramic coating and my truck looks great! Scheduling my appointment with Jesus was easy and communication was great. He kept me updated via text as to when the truck would be finished. Very professional and a pleasure to work with. Will definitely recommend his services to others.”</blockquote>
            <div class="review-author"><span class="avatar" aria-hidden="true">JB</span><div><strong>Jeff Bean</strong><small>Google review · Ceramic coating</small></div></div>
            <a class="review-source" href="https://maps.app.goo.gl/FLv91iT5DFukFXYB7" target="_blank" rel="noopener noreferrer">Read reviews on Google ↗</a>
          </article>
          <article class="review-card" aria-label="Review 4 of 5">
            <div class="review-top"><span class="stars" aria-label="5 out of 5 stars">★★★★★</span><span class="google-letter" aria-hidden="true">G</span></div>
            <img class="review-photo" src="assets/review-andrew-gonzalez.webp" alt="Blue Ford Ranger after its 5-year ceramic coating, from Andrew Gonzalez’s Google review" width="900" height="800" loading="lazy" decoding="async">
            <blockquote>“Was a great experience, I got the 5 year Ceramic Coating done. Jesus was great and professional. My truck looks amazing and is now well protected. They did it all from my driveway and were just awsome. They also polished it and corrected some scratches I had. Thank you again and definitely recommend calling them!”</blockquote>
            <div class="review-author"><span class="avatar" aria-hidden="true">AG</span><div><strong>Andrew “Rafael” Gonzalez</strong><small>Google review · 5-year ceramic coating</small></div></div>
            <a class="review-source" href="https://maps.app.goo.gl/FLv91iT5DFukFXYB7" target="_blank" rel="noopener noreferrer">Read reviews on Google ↗</a>
          </article>
          <article class="review-card" aria-label="Review 5 of 5">
            <div class="review-top"><span class="stars" aria-label="5 out of 5 stars">★★★★★</span><span class="google-letter" aria-hidden="true">G</span></div>
            <div class="review-photo review-photo-quote" aria-hidden="true"><span>“</span><small>Would recommend 10/10.</small></div>
            <blockquote>“Very impressed with the ceramic coating service they did for me. Communication was great! Very professional and they take their work very serious to ensure an amazing finished product. I reached out and they were able to get me in the very next morning. I will definitely be using them again for future vehicles and detail work. Would recommend 10/10.”</blockquote>
            <div class="review-author"><span class="avatar" aria-hidden="true">KB</span><div><strong>Kyle Bean</strong><small>Google review · Ceramic coating</small></div></div>
            <a class="review-source" href="https://maps.app.goo.gl/FLv91iT5DFukFXYB7" target="_blank" rel="noopener noreferrer">Read reviews on Google ↗</a>
          </article>
          </div>
          <div class="reviews-toolbar">
            <p id="reviews-help">Swipe to explore or use the arrows.</p>
            <div class="review-controls" hidden>
              <button type="button" data-review-step="-1" aria-label="Previous review" aria-controls="review-track">←</button>
              <output class="review-position" aria-live="polite" aria-atomic="true">1 / 5</output>
              <button type="button" data-review-step="1" aria-label="Next review" aria-controls="review-track">→</button>
            </div>
          </div>
        </div>
        <p class="fine-print">Selected Google reviews, shown with each reviewer’s own photo. Rating and review count may change.</p>
      </div>
    </section>
    <div class="daylight-dark"><section id="quote" class="section container"><div class="quote-layout qx">
      <img class="qx-bg" src="assets/corvette.webp" alt="" width="1142" height="1324" loading="lazy">
      <div class="quote-copy qx-copy"><span class="qx-eyebrow">YOUR NEXT GREAT FIRST IMPRESSION</span>
        <h2>Let's Make Your <em>Car Shine.</em></h2>
        <p>Get a free quote for premium 10-year ceramic coating at our Stockton shop. Tell us a little about your vehicle.</p>
        <div class="qx-price"><strong>$499</strong><div><s>$1,200</s><span class="qx-save">SAVE $701</span></div><small class="holiday-chip">✦ Holiday Special</small></div>
        <ol class="qx-steps" aria-label="What happens after you send the form"><li><i>1</i><b>Send Your Details</b><span>Name, number and vehicle. Under a minute.</span></li><li><i>2</i><b>Get Your Quote</b><span>We reach out to confirm what your car needs.</span></li><li><i>3</i><b>Pick Your Day</b><span>Choose a time, and we bring back the shine.</span></li></ol>
        <div class="qx-foot"><a class="button qx-parent-call" href="tel:+18559411950" aria-label="Call Super Shine at (855) 941-1950">${phoneIcon}(855) 941-1950</a><span class="qx-rating"><b class="stars" aria-hidden="true">★★★★★</b> 4.9 on Google</span></div>
      </div>
      <div class="qx-panel"><div class="qx-panel-head"><strong>Your Free Quote</strong></div><div class="ghl-quote">${form(1)}</div>
        <p class="qx-note">Up to a 10-year warranty. Confirm offer eligibility, vehicle preparation, and warranty terms with the shop.</p></div>
    </div></section></div>
    ${faq()}
  </main>${footer().replace('Independent design prototype · Not a live booking page', '<a href="privacy">Privacy Policy</a> · Free quotes · Super Shine Auto Detailing')}`;
};
