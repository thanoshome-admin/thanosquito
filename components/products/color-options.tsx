import { HtmlContent } from "./html-content";

const html = `<section aria-labelledby="pm-colors-title" class="pm pm-colors" id="colors">
<div class="pm-inner container">
<div class="pm-head pm-head-light">
<p class="pm-eyebrow">COLOR OPTIONS</p>
<h2 class="pm-title" id="pm-colors-title">One Design. Three Refined Finishes.</h2>
<p class="pm-lead">The same engineered body, expressed in three understated finishes for different outdoor settings.</p>
</div>
<div class="pm-colors-grid">
<div class="pm-colors-stage">
<div aria-hidden="true" class="pm-colors-glow"></div>
<img alt="THANOSQUITO X9 — All Black finish" class="pm-colors-img pm-finish-black" height="1512" id="pm-colors-img" src="/assets/images/x9-all-black.png" width="680"/>
<div aria-hidden="true" class="pm-colors-ground"></div>
</div>
<div class="pm-colors-panel">
<p class="pm-colors-label">SELECT YOUR FINISH</p>
<div aria-label="Choose a finish" class="pm-colors-list" role="group">
<button class="pm-color-btn is-active" data-key="black" data-name="All Black" data-src="/assets/images/x9-all-black.png" type="button">
<span class="pm-swatch" style="background:linear-gradient(135deg,#26292d 0 100%)"></span>
<span class="pm-color-text"><span class="pm-color-name">All Black</span><span class="pm-color-note">Deep, understated monochrome.</span></span>
<span aria-hidden="true" class="pm-color-check"><svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewbox="0 0 24 24"><path d="M4.5 12.5l5 5L19.5 7"></path></svg></span>
</button>
<button class="pm-color-btn" data-key="lgdg" data-name="Light Gray / Dark Gray" data-src="/assets/images/x9-light-gray-dark-gray.png" type="button">
<span class="pm-swatch" style="background:linear-gradient(135deg,#c9ccd0 0 50%,#3a3f42 50% 100%)"></span>
<span class="pm-color-text"><span class="pm-color-name">Light Gray / Dark Gray</span><span class="pm-color-note">A refined contrast of light and dark.</span></span>
<span aria-hidden="true" class="pm-color-check"><svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewbox="0 0 24 24"><path d="M4.5 12.5l5 5L19.5 7"></path></svg></span>
</button>
<button class="pm-color-btn" data-key="dgbk" data-name="Dark Gray / Black" data-src="/assets/images/x9-dark-gray-black.png" type="button">
<span class="pm-swatch" style="background:linear-gradient(135deg,#4a5054 0 50%,#17191c 50% 100%)"></span>
<span class="pm-color-text"><span class="pm-color-name">Dark Gray / Black</span><span class="pm-color-note">A subtle, architectural two-tone finish.</span></span>
<span aria-hidden="true" class="pm-color-check"><svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewbox="0 0 24 24"><path d="M4.5 12.5l5 5L19.5 7"></path></svg></span>
</button>
</div>
</div>
</div>
</div>
</section>`;

export function ColorOptions() {
  return <HtmlContent html={html} />;
}
