import { HtmlContent } from "./html-content";

const html = `<header aria-label="THANOSQUITO global header" class="site-header">
<div class="container header-inner">
<a aria-label="THANOSQUITO home" class="brand-lockup brand-lockup-official" href="/">
<img alt="THANOSQUITO official logo" class="brand-logo" height="120" src="/assets/images/thanosquito-logo.svg" width="610"/>
</a>
<nav aria-label="Primary navigation" class="main-nav">
<a class="nav-link" href="/">Home</a>
<a class="nav-link" href="/technology/">Technology</a>
<a aria-current="page" class="nav-link active" href="/products/">Products</a>
<a class="nav-link" href="/about/">About Us</a>
<a class="nav-link" href="/distributors/">Distributors</a>
</nav>
<div class="lang-selector" data-lang-selector="">
<button aria-expanded="false" aria-haspopup="true" aria-label="Select language" class="lang-selector-toggle" type="button">
          EN <span aria-hidden="true" class="lang-caret">▾</span>
</button>
<div aria-label="Language selector" class="lang-selector-panel" role="menu">
<button aria-current="true" class="lang-option is-current" data-lang="en" type="button"><span aria-hidden="true" class="lang-flag"><svg focusable="false" height="14" viewbox="0 0 20 14" width="20"><rect fill="#012169" height="14" width="20"></rect><path d="M0 0L20 14ZM20 0L0 14Z" stroke="#FFFFFF" stroke-linecap="square" stroke-width="2.8"></path><path d="M0 0L20 14ZM20 0L0 14Z" stroke="#C8102E" stroke-linecap="square" stroke-width="1.15"></path><path d="M10 0V14M0 7H20" stroke="#FFFFFF" stroke-width="4.4"></path><path d="M10 0V14M0 7H20" stroke="#C8102E" stroke-width="2.2"></path></svg></span><span>EN</span></button>
<button class="lang-option" data-lang="de" type="button"><span aria-hidden="true" class="lang-flag"><svg focusable="false" height="14" viewbox="0 0 20 14" width="20"><rect fill="#FFCE00" height="14" width="20"></rect><rect fill="#000000" height="4.7" width="20"></rect><rect fill="#DD0000" height="4.7" width="20" y="4.7"></rect></svg></span><span>DE</span></button>
<button class="lang-option" data-lang="fr" type="button"><span aria-hidden="true" class="lang-flag"><svg focusable="false" height="14" viewbox="0 0 20 14" width="20"><rect fill="#0055A4" height="14" width="6.7"></rect><rect fill="#FFFFFF" height="14" width="6.6" x="6.7"></rect><rect fill="#EF4135" height="14" width="6.7" x="13.3"></rect></svg></span><span>FR</span></button>
<button class="lang-option" data-lang="es" type="button"><span aria-hidden="true" class="lang-flag"><svg focusable="false" height="14" viewbox="0 0 20 14" width="20"><rect fill="#F1BF00" height="14" width="20"></rect><rect fill="#AA151B" height="3.5" width="20"></rect><rect fill="#AA151B" height="3.5" width="20" y="10.5"></rect><g transform="translate(4.2 5.2) scale(.62)"><path d="M0 0h7v6.5c0 2.1-1.5 3.7-3.5 4.4C1.5 10.2 0 8.6 0 6.5z" fill="#F1BF00" stroke="#AA151B" stroke-width="1"></path><path d="M1 1h5v5.4c0 1.4-1 2.5-2.5 3-1.5-.5-2.5-1.6-2.5-3z" fill="#AA151B" opacity=".92"></path><circle cx="3.5" cy="4.1" fill="#F1BF00" r="1.05"></circle><path d="M3.5 1.4l.7 1h-1.4z" fill="#F1BF00"></path></g></svg></span><span>ES</span></button>
<button class="lang-option" data-lang="nl" type="button"><span aria-hidden="true" class="lang-flag"><svg focusable="false" height="14" viewbox="0 0 20 14" width="20"><rect fill="#21468B" height="14" width="20"></rect><rect fill="#AE1C28" height="4.7" width="20"></rect><rect fill="#FFFFFF" height="4.6" width="20" y="4.7"></rect></svg></span><span>NL</span></button>
<button class="lang-option" data-lang="pl" type="button"><span aria-hidden="true" class="lang-flag"><svg focusable="false" height="14" viewbox="0 0 20 14" width="20"><rect fill="#FFFFFF" height="7" width="20"></rect><rect fill="#DC143C" height="7" width="20" y="7"></rect></svg></span><span>PL</span></button>
<button class="lang-option" data-lang="sv" type="button"><span aria-hidden="true" class="lang-flag"><svg focusable="false" height="14" viewbox="0 0 20 14" width="20"><rect fill="#006AA7" height="14" width="20"></rect><rect fill="#FECC02" height="14" width="3" x="6"></rect><rect fill="#FECC02" height="3" width="20" y="5.5"></rect></svg></span><span>SV</span></button>
<button class="lang-option" data-lang="no" type="button"><span aria-hidden="true" class="lang-flag"><svg focusable="false" height="14" viewbox="0 0 20 14" width="20"><rect fill="#BA0C2F" height="14" width="20"></rect><rect fill="#FFFFFF" height="14" width="4" x="5"></rect><rect fill="#FFFFFF" height="4" width="20" y="5"></rect><rect fill="#00205B" height="14" width="2" x="6"></rect><rect fill="#00205B" height="2" width="20" y="6"></rect></svg></span><span>NO</span></button>
<button class="lang-option" data-lang="da" type="button"><span aria-hidden="true" class="lang-flag"><svg focusable="false" height="14" viewbox="0 0 20 14" width="20"><rect fill="#C8102E" height="14" width="20"></rect><rect fill="#FFFFFF" height="14" width="3" x="6"></rect><rect fill="#FFFFFF" height="3" width="20" y="5.5"></rect></svg></span><span>DA</span></button>
</div>
</div>
<a class="btn btn-primary btn-small header-partner" href="/contact/">Contact</a>
<button aria-controls="mobile-drawer" aria-expanded="false" aria-label="Open navigation menu" class="menu-toggle" type="button">
<span aria-hidden="true" class="menu-lines"></span>
</button>
</div>
<nav aria-label="Mobile navigation" class="mobile-drawer" id="mobile-drawer">
<div class="mobile-drawer-inner">
<a href="/">Home</a>
<a href="/technology/">Technology</a>
<a aria-current="page" href="/products/">Products</a>
<a href="/about/">About Us</a>
<a href="/distributors/">Distributors</a>
<div class="mobile-lang" data-mobile-lang="">
<button aria-controls="mobile-lang-panel" aria-expanded="false" class="mobile-lang-toggle" type="button">
<span class="mobile-lang-label">Language</span>
<span class="mobile-lang-current">EN</span>
<span aria-hidden="true" class="mobile-lang-arrow">▾</span>
</button>
<div class="mobile-lang-panel" id="mobile-lang-panel">
<button aria-current="true" class="mobile-lang-option is-current" data-mobile-lang-option="en" type="button"><span aria-hidden="true" class="lang-flag"><svg focusable="false" height="14" viewbox="0 0 20 14" width="20"><rect fill="#012169" height="14" width="20"></rect><path d="M0 0L20 14ZM20 0L0 14Z" stroke="#FFFFFF" stroke-linecap="square" stroke-width="2.8"></path><path d="M0 0L20 14ZM20 0L0 14Z" stroke="#C8102E" stroke-linecap="square" stroke-width="1.15"></path><path d="M10 0V14M0 7H20" stroke="#FFFFFF" stroke-width="4.4"></path><path d="M10 0V14M0 7H20" stroke="#C8102E" stroke-width="2.2"></path></svg></span><span>EN</span></button>
<button class="mobile-lang-option" data-mobile-lang-option="de" type="button"><span aria-hidden="true" class="lang-flag"><svg focusable="false" height="14" viewbox="0 0 20 14" width="20"><rect fill="#FFCE00" height="14" width="20"></rect><rect fill="#000000" height="4.7" width="20"></rect><rect fill="#DD0000" height="4.7" width="20" y="4.7"></rect></svg></span><span>DE</span></button>
<button class="mobile-lang-option" data-mobile-lang-option="fr" type="button"><span aria-hidden="true" class="lang-flag"><svg focusable="false" height="14" viewbox="0 0 20 14" width="20"><rect fill="#0055A4" height="14" width="6.7"></rect><rect fill="#FFFFFF" height="14" width="6.6" x="6.7"></rect><rect fill="#EF4135" height="14" width="6.7" x="13.3"></rect></svg></span><span>FR</span></button>
<button class="mobile-lang-option" data-mobile-lang-option="es" type="button"><span aria-hidden="true" class="lang-flag"><svg focusable="false" height="14" viewbox="0 0 20 14" width="20"><rect fill="#F1BF00" height="14" width="20"></rect><rect fill="#AA151B" height="3.5" width="20"></rect><rect fill="#AA151B" height="3.5" width="20" y="10.5"></rect><g transform="translate(4.2 5.2) scale(.62)"><path d="M0 0h7v6.5c0 2.1-1.5 3.7-3.5 4.4C1.5 10.2 0 8.6 0 6.5z" fill="#F1BF00" stroke="#AA151B" stroke-width="1"></path><path d="M1 1h5v5.4c0 1.4-1 2.5-2.5 3-1.5-.5-2.5-1.6-2.5-3z" fill="#AA151B" opacity=".92"></path><circle cx="3.5" cy="4.1" fill="#F1BF00" r="1.05"></circle><path d="M3.5 1.4l.7 1h-1.4z" fill="#F1BF00"></path></g></svg></span><span>ES</span></button>
<button class="mobile-lang-option" data-mobile-lang-option="nl" type="button"><span aria-hidden="true" class="lang-flag"><svg focusable="false" height="14" viewbox="0 0 20 14" width="20"><rect fill="#21468B" height="14" width="20"></rect><rect fill="#AE1C28" height="4.7" width="20"></rect><rect fill="#FFFFFF" height="4.6" width="20" y="4.7"></rect></svg></span><span>NL</span></button>
<button class="mobile-lang-option" data-mobile-lang-option="pl" type="button"><span aria-hidden="true" class="lang-flag"><svg focusable="false" height="14" viewbox="0 0 20 14" width="20"><rect fill="#FFFFFF" height="7" width="20"></rect><rect fill="#DC143C" height="7" width="20" y="7"></rect></svg></span><span>PL</span></button>
<button class="mobile-lang-option" data-mobile-lang-option="sv" type="button"><span aria-hidden="true" class="lang-flag"><svg focusable="false" height="14" viewbox="0 0 20 14" width="20"><rect fill="#006AA7" height="14" width="20"></rect><rect fill="#FECC02" height="14" width="3" x="6"></rect><rect fill="#FECC02" height="3" width="20" y="5.5"></rect></svg></span><span>SV</span></button>
<button class="mobile-lang-option" data-mobile-lang-option="no" type="button"><span aria-hidden="true" class="lang-flag"><svg focusable="false" height="14" viewbox="0 0 20 14" width="20"><rect fill="#BA0C2F" height="14" width="20"></rect><rect fill="#FFFFFF" height="14" width="4" x="5"></rect><rect fill="#FFFFFF" height="4" width="20" y="5"></rect><rect fill="#00205B" height="14" width="2" x="6"></rect><rect fill="#00205B" height="2" width="20" y="6"></rect></svg></span><span>NO</span></button>
<button class="mobile-lang-option" data-mobile-lang-option="da" type="button"><span aria-hidden="true" class="lang-flag"><svg focusable="false" height="14" viewbox="0 0 20 14" width="20"><rect fill="#C8102E" height="14" width="20"></rect><rect fill="#FFFFFF" height="14" width="3" x="6"></rect><rect fill="#FFFFFF" height="3" width="20" y="5.5"></rect></svg></span><span>DA</span></button>
</div>
</div>
<a class="btn btn-primary" href="/contact/">Contact</a>
</div>
</nav>
</header>`;

export function SiteHeader() {
  return <HtmlContent html={html} />;
}
