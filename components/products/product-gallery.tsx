import { HtmlContent } from "./html-content";

const html = `<section aria-labelledby="pm-gallery-title" class="pm pm-gallery" id="gallery">
<div class="pm-inner container">
<div class="pm-head">
<p class="pm-eyebrow">PRODUCT GALLERY</p>
<h2 class="pm-title" id="pm-gallery-title">Every Angle. Every Detail.</h2>
<p class="pm-lead">Walk around the X9 and inspect the details that make up the system.</p>
</div>
<div class="pm-gallery-stage">
<button aria-label="Open full-size preview" class="pm-gallery-main" id="pm-gallery-main" type="button">
<img alt="THANOSQUITO X9 — Front View" class="pm-gallery-img" data-view="front" height="900" id="pm-gallery-img" src="/assets/images/x9-gallery-front.webp" width="900"/>
</button>
</div>
<div aria-label="Choose a viewing angle" class="pm-thumbs" role="group">
<button class="pm-thumb is-active" data-name="Front View" data-src="/assets/images/x9-gallery-front.webp" data-view="front" type="button"><img alt="Front View" src="/assets/images/x9-thumb-front.webp"/><span>Front View</span></button>
<button class="pm-thumb" data-name="Left View" data-src="/assets/images/x9-gallery-left.webp" data-view="left" type="button"><img alt="Left View" src="/assets/images/x9-thumb-left.webp"/><span>Left View</span></button>
<button class="pm-thumb" data-name="Right View" data-src="/assets/images/x9-gallery-right.webp" data-view="right" type="button"><img alt="Right View" src="/assets/images/x9-thumb-right.webp"/><span>Right View</span></button>
<button class="pm-thumb" data-name="Rear View" data-src="/assets/images/x9-gallery-rear.webp" data-view="rear" type="button"><img alt="Rear View" src="/assets/images/x9-thumb-rear.webp"/><span>Rear View</span></button>
<button class="pm-thumb" data-name="Top View" data-src="/assets/images/x9-gallery-top.webp" data-view="top" type="button"><img alt="Top View" src="/assets/images/x9-thumb-top.webp"/><span>Top View</span></button>
</div>
</div>
</section>`;

export function ProductGallery() {
  return <HtmlContent html={html} />;
}
