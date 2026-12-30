import { HtmlContent } from "./html-content";

const html = `<section aria-labelledby="pxh-title" class="pxh" id="top">
<div class="pxh-inner container">
<p class="pxh-eyebrow">THE ARTIFICIAL HOST</p>
<h1 class="pxh-title" id="pxh-title">THANOSQUITO X9</h1>
<p class="pxh-subtitle">A New Form of Mosquito Control.</p>
<p class="pxh-desc">An integrated outdoor mosquito capture system, designed around host-seeking behavior and engineered for everyday use.</p>
<div class="pxh-actions">
<a class="btn btn-primary pxh-cta" data-pxh-cta="" href="#order-x9">Buy Now</a>
</div>
<div class="pxh-stage">
<div class="pxh-product-wrap">
<div aria-hidden="true" class="pxh-glow"></div>
<div aria-hidden="true" class="pxh-floor-band"></div>
<img alt="THANOSQUITO X9 — artificial host mosquito capture system" class="pxh-product" height="1512" src="/assets/images/x9-all-black.webp" width="680"/>
<div aria-hidden="true" class="pxh-ground-light"></div>
<div aria-hidden="true" class="pxh-ground"></div>
</div>
</div>
</div>
</section>`;

export function ProductHero() {
  return <HtmlContent html={html} />;
}
