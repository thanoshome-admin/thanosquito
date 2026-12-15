import { HtmlContent } from "./html-content";

const html = `<section aria-labelledby="pm-cta-title" class="pm pm-cta" id="contact">
<div class="pm-cta-inner container">
<p class="pm-eyebrow">Discover THANOSQUITO X9</p>
<h2 class="pm-cta-title" id="pm-cta-title">Experience a New Form of Mosquito Control.</h2>
<p class="pm-cta-desc">Connect with our team to explore product availability, distribution opportunities, and the future of outdoor mosquito control.</p>
<div class="pm-cta-actions">
<a class="btn btn-primary pm-cta-btn" href="/contact/">Contact Our Team</a>
</div>
</div>
</section>`;

export function FinalCta() {
  return <HtmlContent html={html} />;
}
