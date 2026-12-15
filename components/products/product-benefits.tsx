import { HtmlContent } from "./html-content";

const html = `<section aria-labelledby="pm-benefits-title" class="pm pm-benefits" id="benefits">
<div class="pm-inner container">
<div class="pm-head">
<p class="pm-eyebrow">Key Product Benefits</p>
<h2 class="pm-title" id="pm-benefits-title">Everything Works as One.</h2>
<p class="pm-lead">Four core ideas shape the X9 — from how it attracts mosquitoes to how it fits into daily care.</p>
</div>
<div class="pm-benefits-grid">
<div class="pm-benefit">
<span aria-hidden="true" class="pm-benefit-icon"><svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.0" viewbox="0 0 64 64"><circle cx="32.0" cy="32.0" r="4.0"></circle><path d="M42.6 24.5 A13.0 13.0 0 0 1 42.6 39.5M39.5 42.6 A13.0 13.0 0 0 1 24.5 42.6M21.4 39.5 A13.0 13.0 0 0 1 21.4 24.5M24.5 21.4 A13.0 13.0 0 0 1 39.5 21.4M52.1 38.1 A21.0 21.0 0 0 1 38.1 52.1M25.9 52.1 A21.0 21.0 0 0 1 11.9 38.1M11.9 25.9 A21.0 21.0 0 0 1 25.9 11.9M38.1 11.9 A21.0 21.0 0 0 1 52.1 25.9"></path></svg></span>
<h3>Artificial Host Attraction</h3>
<p>Host-inspired cues draw mosquitoes toward the device — and away from people.</p>
</div>
<div class="pm-benefit">
<span aria-hidden="true" class="pm-benefit-icon"><svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.0" viewbox="0 0 64 64"><circle cx="13.0" cy="32.0" r="5.0"></circle><circle cx="32.0" cy="32.0" r="6.5"></circle><circle cx="51.0" cy="32.0" r="5.0"></circle><path d="M18.6 29.6L25.2 29.6M38.8 29.6L45.4 29.6M18.6 34.4L25.2 34.4M38.8 34.4L45.4 34.4M9.8 21.6 A24.5 24.5 0 0 1 54.2 21.6M54.2 21.6L49.9 18.7M54.2 21.6L54.7 16.5M9.8 42.4 A24.5 24.5 0 0 0 54.2 42.4M54.2 42.4L54.7 47.5M54.2 42.4L49.9 45.3"></path></svg></span>
<h3>Integrated CO₂ System</h3>
<p>Captures CO₂ from ambient air and releases it in a controlled cycle. No gas cylinders required.</p>
</div>
<div class="pm-benefit">
<span aria-hidden="true" class="pm-benefit-icon"><svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.0" viewbox="0 0 64 64"><circle cx="32.0" cy="32.0" r="21.0"></circle><circle cx="32.0" cy="32.0" r="4.0"></circle><path d="M32.0 23.0 A12 12 0 0 1 45.8 21.2M41.0 32.0 A12 12 0 0 1 42.8 45.8M32.0 41.0 A12 12 0 0 1 18.2 42.8M23.0 32.0 A12 12 0 0 1 21.2 18.2M56.5 26.0L61.5 26.0M56.5 38.0L61.5 38.0"></path></svg></span>
<h3>Fan-Powered Capture</h3>
<p>A steady, quiet airflow guides approaching mosquitoes into the collection chamber.</p>
</div>
<div class="pm-benefit">
<span aria-hidden="true" class="pm-benefit-icon"><svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.0" viewbox="0 0 64 64"><path d="M14 40H50V49H14ZM14 40L22 32H58L50 40M58 32V41L50 49M20 22H44V29H20ZM20 22L26 15H50L44 22M50 15V22L44 29M32 9V2.5M27.5 6L32 1.5L36.5 6"></path></svg></span>
<h3>Effortless Daily Care</h3>
<p>Removable collection chamber and replaceable modules, designed for everyday use.</p>
</div>
</div>
</div>
</section>`;

export function ProductBenefits() {
  return <HtmlContent html={html} />;
}
