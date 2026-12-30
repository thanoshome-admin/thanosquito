import { HtmlContent } from "./html-content";

const html = `<section aria-labelledby="pm-overview-title" class="pm pm-overview" id="overview">
<div class="pm-inner container">
<div class="pm-split">
<div class="pm-split-copy">
<p class="pm-eyebrow">PRODUCT OVERVIEW</p>
<h2 class="pm-title" id="pm-overview-title">More Than a<br/>Mosquito Trap.</h2>
<p class="pm-text">THANOSQUITO X9 brings host-inspired attraction, an integrated CO₂ system and fan-powered capture together in one purpose-built outdoor device.</p>
<p class="pm-text">From its distinctive tower architecture to its accessible components, every detail is designed to make mosquito control an integrated part of outdoor living.</p>
<ul class="pm-highlights">
<li><svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" viewbox="0 0 24 24"><circle cx="12" cy="12" r="9.5"></circle><path d="M8.3 12.4l2.5 2.5 5-5.4"></path></svg>Purpose-Built Outdoor Architecture</li>
<li><svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" viewbox="0 0 24 24"><circle cx="12" cy="12" r="9.5"></circle><path d="M8.3 12.4l2.5 2.5 5-5.4"></path></svg>Fully Integrated System Design</li>
<li><svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" viewbox="0 0 24 24"><circle cx="12" cy="12" r="9.5"></circle><path d="M8.3 12.4l2.5 2.5 5-5.4"></path></svg>Accessible, Serviceable Components</li>
</ul>
</div>
<div class="pm-figure">
<div class="pm-frame"><img alt="THANOSQUITO X9 — tower architecture with detachable top module and base component" height="1094" src="/assets/images/x9-overview.webp" width="1400"/></div>
</div>
</div>
</div>
</section>`;

export function ProductOverview() {
  return <HtmlContent html={html} />;
}
