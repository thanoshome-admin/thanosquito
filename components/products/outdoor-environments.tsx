import { HtmlContent } from "./html-content";

const html = `<section aria-labelledby="pm-outdoor-title" class="pm pm-outdoor" id="outdoor">
<div class="pm-inner container">
<div class="pm-head pm-head-light">
<p class="pm-eyebrow">Outdoor Environments</p>
<h2 class="pm-title" id="pm-outdoor-title">Made for Outdoor Spaces.</h2>
<p class="pm-lead">From private gardens to hospitality venues, the X9 is at home wherever people gather outdoors.</p>
</div>
<div class="pm-outdoor-band">
<img alt="THANOSQUITO X9 in a premium outdoor pool courtyard" height="1054" src="/assets/images/x9-outdoor-pool.webp" width="1920"/>
</div>
<div class="pm-outdoor-tips">
<div class="pm-tip"><h3>Keep Its Distance</h3><p>Place the X9 away from seating areas, so mosquitoes are drawn to the device — not to people.</p></div>
<div class="pm-tip"><h3>Pick a Sheltered Spot</h3><p>A shaded, wind-sheltered position near shrubs or walls helps the attraction cues travel and keeps the unit protected.</p></div>
<div class="pm-tip"><h3>Let It Work Continuously</h3><p>Consistent, unattended operation is what the X9 is built for — set the loop and let the system run.</p></div>
</div>
</div>
</section>`;

export function OutdoorEnvironments() {
  return <HtmlContent html={html} />;
}
