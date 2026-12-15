import { HtmlContent } from "./html-content";

const html = `<section aria-labelledby="pm-faq-title" class="pm pm-faq" id="faq">
<div class="pm-inner pm-inner-narrow container">
<div class="pm-head">
<p class="pm-eyebrow">Product FAQ</p>
<h2 class="pm-title" id="pm-faq-title">Questions, Answered.</h2>
</div>
<div class="pm-faq-list">
<div class="pm-faq-item">
<button aria-expanded="false" class="pm-faq-q" type="button"><span>Does the X9 need CO₂ gas cylinders?</span><span aria-hidden="true" class="pm-faq-icon"></span></button>
<div class="pm-faq-a"><p>No. The X9 uses an integrated CO₂ capture and release system, eliminating the need for external gas cylinders.</p></div>
</div>
<div class="pm-faq-item">
<button aria-expanded="false" class="pm-faq-q" type="button"><span>How often does the X9 need maintenance?</span><span aria-hidden="true" class="pm-faq-icon"></span></button>
<div class="pm-faq-a"><p>Empty the removable collection chamber as needed and follow the recommended maintenance schedule. The CO₂ capture module has a stated 12-month replacement interval, subject to the manufacturer's maintenance guidance.</p></div>
</div>
<div class="pm-faq-item">
<button aria-expanded="false" class="pm-faq-q" type="button"><span>Can the X9 stay outdoors in changing weather?</span><span aria-hidden="true" class="pm-faq-icon"></span></button>
<div class="pm-faq-a"><p>The X9 features an IPX4-rated enclosure designed to resist water splashes. For optimal operation and longevity, install it in a shaded, wind-sheltered location and follow the official outdoor installation guidelines.</p></div>
</div>
<div class="pm-faq-item">
<button aria-expanded="false" class="pm-faq-q" type="button"><span>How do I power and operate the X9?</span><span aria-hidden="true" class="pm-faq-icon"></span></button>
<div class="pm-faq-a"><p>The X9 is rated at 48 V and 350 W. Its control panel provides LED status indication and MANUAL, LOOP, and START/STOP controls. Follow the official operating instructions for power connection and setup.</p></div>
</div>
<div class="pm-faq-item">
<button aria-expanded="false" class="pm-faq-q" type="button"><span>Where should I place the X9?</span><span aria-hidden="true" class="pm-faq-icon"></span></button>
<div class="pm-faq-a"><p>Position the X9 away from seating and gathering areas, ideally in a shaded, sheltered location near vegetation where mosquitoes may rest. Follow the recommended placement guidance for optimal performance.</p></div>
</div>
<div class="pm-faq-item">
<button aria-expanded="false" class="pm-faq-q" type="button"><span>How does the capture process work?</span><span aria-hidden="true" class="pm-faq-icon"></span></button>
<div class="pm-faq-a"><p>The X9 uses host-inspired attraction cues to draw mosquitoes toward the device. Once they approach, fan-powered airflow directs them into the removable collection chamber.</p></div>
</div>
</div>
</div>
</section>`;

export function ProductFaq() {
  return <HtmlContent html={html} />;
}
