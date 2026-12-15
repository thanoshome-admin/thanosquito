import { HtmlContent } from "./html-content";

const html = `<footer aria-label="THANOSQUITO global footer" class="x9-footer">
<div class="x9-footer-inner">
<div class="x9-footer-grid">
<div class="x9-footer-brand">
<img alt="THANOSQUITO official logo" class="x9-footer-logo" height="120" src="/assets/images/thanosquito-logo.svg" width="610"/>
</div>
<nav aria-label="Explore" class="x9-footer-col x9-footer-col-explore">
<h4 class="x9-footer-heading">Explore</h4>
<ul>
<li><a href="/technology/">Technology</a></li>
<li><a href="/products/">Products</a></li>
<li><a href="/products/#outdoor">Applications</a></li>
</ul>
</nav>
<nav aria-label="Company" class="x9-footer-col x9-footer-col-company">
<h4 class="x9-footer-heading">Company</h4>
<ul>
<li><a href="/about/">About Us</a></li>
<li><a href="/distributors/">Distributors</a></li>
<li><a href="/contact/">Contact</a></li>
</ul>
</nav>
<div class="x9-footer-col x9-footer-connect">
<h4 class="x9-footer-heading">Let’s Connect.</h4>
<a class="x9-footer-contact" href="/contact/">Contact Us <svg aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewbox="0 0 24 24"><path d="M7 17L17 7"></path><path d="M9 7h8v8"></path></svg></a>
</div>
</div>
<div class="x9-footer-bottom">
<p class="x9-footer-copy">© 2026 THANOSQUITO. All rights reserved.</p>

</div>
</div>
</footer>`;

export function SiteFooter() {
  return <HtmlContent html={html} />;
}
