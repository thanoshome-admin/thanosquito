import { HtmlContent } from "./html-content";

const html = `<section aria-labelledby="pm-specs-title" class="pm pm-specs" id="specs">
<div class="pm-inner container">
<div class="pm-head">
<p class="pm-eyebrow">Technical Specifications</p>
<h2 class="pm-title" id="pm-specs-title">X9 at a Glance.</h2>
<p class="pm-lead">A closer look at the design, operating system, and essential specifications of THANOSQUITO X9.</p>
</div>
<div class="pm-specs-grid">
<figure class="pm-figure pm-specs-visual">
<div class="pm-frame"><img alt="THANOSQUITO X9 — official dimension drawing, 300 × 300 × 868 mm" height="1265" src="/assets/images/x9-dimensions.jpg" width="720"/></div>
</figure>
<div class="pm-specs-table-wrap">
<table class="pm-specs-table">
<tbody>
<tr><th scope="row">Rated Power</th><td>350 W</td></tr>
<tr><th scope="row">Rated Voltage</th><td>48 V</td></tr>
<tr><th scope="row">Water Resistance</th><td>IPX4</td></tr>
<tr><th scope="row">Net Weight</th><td>23 kg</td></tr>
<tr><th scope="row">Dimensions (W × D × H)</th><td>300 × 300 × 868 mm</td></tr>
<tr><th scope="row">CO₂ Capture Module</th><td>12-Month Replacement Interval*</td></tr>
<tr><th scope="row">External Gas Supply</th><td>Not Required</td></tr>
<tr><th scope="row">Stated Coverage Area</th><td>Up to 750 m²**</td></tr>
</tbody>
</table>
<!-- Datasheet download entry point: hidden until the official PDF URL is confirmed.
                 To enable, restore the button below with the real file link.
                 <div class="pm-specs-actions">
                   <a class="btn btn-outline pm-specs-btn" href="PATH-TO-OFFICIAL-DATASHEET.pdf" download>Download Product Datasheet (PDF)</a>
                 </div> -->
</div>
</div>
<div class="pm-specs-footnotes">
<p>*The replacement interval is based on the current product specification and is subject to the manufacturer's maintenance guidance.</p>
<p>**Coverage depends on mosquito species, placement, and environmental conditions. The stated coverage area requires supporting validation before publication as a verified performance claim.</p>
</div>
</div>
</section>`;

export function TechnicalSpecifications() {
  return <HtmlContent html={html} />;
}
