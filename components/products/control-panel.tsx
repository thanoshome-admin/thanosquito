import { HtmlContent } from "./html-content";

const html = `<section aria-labelledby="pm-panel-title" class="pm pm-panel" id="control-panel">
<div class="pm-inner container">
<div class="pm-split pm-split-panel">
<div class="pm-split-copy pm-panel-copy">
<p class="pm-eyebrow">Control Panel</p>
<h2 class="pm-title" id="pm-panel-title">Control at Your Fingertips.</h2>
<p class="pm-text">Four clearly labelled keys on the top panel put the X9 through its daily routine — no apps, no configuration.</p>
</div>
<figure class="pm-figure pm-figure-panel">
<div class="pm-panel-visual">
<div aria-hidden="true" class="pm-panel-glow"></div>
<img alt="THANOSQUITO X9 — top control panel with display and four control keys" class="pm-panel-img" height="1100" src="/assets/images/x9-control-panel.webp" width="1100"/>
</div>
<figcaption class="pm-cap pm-cap-light">Top control panel — LED · MANUAL · LOOP · START/STOP</figcaption>
</figure>
<ul class="pm-panel-list">
<li><span class="pm-panel-key">LED</span><div><h3>Status Indicator</h3><p>Shows the current working state of the device at a glance.</p></div></li>
<li><span class="pm-panel-key">MANUAL</span><div><h3>Manual Cycle</h3><p>Trigger a capture cycle on demand, whenever you need it.</p></div></li>
<li><span class="pm-panel-key">LOOP</span><div><h3>Automatic Loop</h3><p>Hands-free cyclic operation for consistent daily coverage.</p></div></li>
<li><span class="pm-panel-key">START/STOP</span><div><h3>Power Control</h3><p>Start or stop the system with a single press.</p></div></li>
</ul>
</div>
</div>
</section>`;

export function ControlPanel() {
  return <HtmlContent html={html} />;
}
