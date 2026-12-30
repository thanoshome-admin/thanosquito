import { HtmlContent } from "./html-content";

const html = `<section aria-labelledby="pm-care-title" class="pm pm-care" id="care">
<div class="pm-inner container">
<div class="pm-head">
<p class="pm-eyebrow">Care &amp; Maintenance</p>
<h2 class="pm-title" id="pm-care-title">Designed for Everyday Care.</h2>
<p class="pm-lead">Routine upkeep is limited to two simple, tool-free tasks.</p>
</div>
<div class="pm-care-grid">
<figure class="pm-care-card">
<div class="pm-frame"><img alt="THANOSQUITO X9 — removable collection chamber" height="900" src="/assets/images/x9-collection-chamber.webp" width="1200"/></div>
<h3>Removable Collection Chamber</h3>
<p>Lift out the collection chamber to empty captured mosquitoes — quick, clean and tool-free.</p>
</figure>
<figure class="pm-care-card">
<div class="pm-frame"><img alt="THANOSQUITO X9 — replaceable CO₂ capture module area" height="900" src="/assets/images/x9-co2-capture-module.webp" width="1200"/></div>
<h3>Replaceable CO₂ Capture Module</h3>
<p>The CO₂ capture module is designed as a replaceable part, swapped on a regular schedule to keep the system working as intended.</p>
</figure>
</div>
</div>
</section>`;

export function CareMaintenance() {
  return <HtmlContent html={html} />;
}
