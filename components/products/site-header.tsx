import { HeaderCartButton } from "../commerce/HeaderCartButton";

export function SiteHeader() {
  return (
    <header aria-label="THANOSQUITO global header" className="site-header">
      <div className="container header-inner">
        <a aria-label="THANOSQUITO home" className="brand-lockup brand-lockup-official" href="/">
          <img
            alt="THANOSQUITO official logo"
            className="brand-logo"
            height={120}
            src="/assets/images/thanosquito-logo.svg"
            width={610}
          />
        </a>
        <nav aria-label="Primary navigation" className="main-nav">
          <a className="nav-link" href="/">Home</a>
          <a className="nav-link" href="/technology/">Technology</a>
          <a aria-current="page" className="nav-link active" href="/products/">Products</a>
          <a className="nav-link" href="/about/">About Us</a>
          <a className="nav-link" href="/distributors/">Distributors</a>
        </nav>
        <HeaderCartButton />
        <div className="lang-selector" data-lang-selector="">
          <button
            aria-expanded="false"
            aria-haspopup="true"
            aria-label="Select language"
            className="lang-selector-toggle"
            type="button"
          >
            EN <span aria-hidden="true" className="lang-caret">▾</span>
          </button>
          <div aria-label="Language selector" className="lang-selector-panel" role="menu">
            <button aria-current="true" className="lang-option is-current" data-lang="en" type="button"><span aria-hidden="true" className="lang-flag"><svg focusable="false" height={14} viewBox="0 0 20 14" width={20}><rect fill="#012169" height={14} width={20} /><path d="M0 0L20 14ZM20 0L0 14Z" stroke="#FFFFFF" strokeLinecap="square" strokeWidth="2.8" /><path d="M0 0L20 14ZM20 0L0 14Z" stroke="#C8102E" strokeLinecap="square" strokeWidth="1.15" /><path d="M10 0V14M0 7H20" stroke="#FFFFFF" strokeWidth="4.4" /><path d="M10 0V14M0 7H20" stroke="#C8102E" strokeWidth="2.2" /></svg></span><span>EN</span></button>
            <button className="lang-option" data-lang="de" type="button"><span aria-hidden="true" className="lang-flag"><svg focusable="false" height={14} viewBox="0 0 20 14" width={20}><rect fill="#FFCE00" height={14} width={20} /><rect fill="#000000" height="4.7" width={20} /><rect fill="#DD0000" height="4.7" width={20} y="4.7" /></svg></span><span>DE</span></button>
            <button className="lang-option" data-lang="fr" type="button"><span aria-hidden="true" className="lang-flag"><svg focusable="false" height={14} viewBox="0 0 20 14" width={20}><rect fill="#0055A4" height={14} width="6.7" /><rect fill="#FFFFFF" height={14} width="6.6" x="6.7" /><rect fill="#EF4135" height={14} width="6.7" x="13.3" /></svg></span><span>FR</span></button>
            <button className="lang-option" data-lang="es" type="button"><span aria-hidden="true" className="lang-flag"><svg focusable="false" height={14} viewBox="0 0 20 14" width={20}><rect fill="#F1BF00" height={14} width={20} /><rect fill="#AA151B" height="3.5" width={20} /><rect fill="#AA151B" height="3.5" width={20} y="10.5" /><g transform="translate(4.2 5.2) scale(.62)"><path d="M0 0h7v6.5c0 2.1-1.5 3.7-3.5 4.4C1.5 10.2 0 8.6 0 6.5z" fill="#F1BF00" stroke="#AA151B" strokeWidth={1} /><path d="M1 1h5v5.4c0 1.4-1 2.5-2.5 3-1.5-.5-2.5-1.6-2.5-3z" fill="#AA151B" opacity=".92" /><circle cx="3.5" cy="4.1" fill="#F1BF00" r="1.05" /><path d="M3.5 1.4l.7 1h-1.4z" fill="#F1BF00" /></g></svg></span><span>ES</span></button>
            <button className="lang-option" data-lang="nl" type="button"><span aria-hidden="true" className="lang-flag"><svg focusable="false" height={14} viewBox="0 0 20 14" width={20}><rect fill="#21468B" height={14} width={20} /><rect fill="#AE1C28" height="4.7" width={20} /><rect fill="#FFFFFF" height="4.6" width={20} y="4.7" /></svg></span><span>NL</span></button>
            <button className="lang-option" data-lang="pl" type="button"><span aria-hidden="true" className="lang-flag"><svg focusable="false" height={14} viewBox="0 0 20 14" width={20}><rect fill="#FFFFFF" height={7} width={20} /><rect fill="#DC143C" height={7} width={20} y={7} /></svg></span><span>PL</span></button>
            <button className="lang-option" data-lang="sv" type="button"><span aria-hidden="true" className="lang-flag"><svg focusable="false" height={14} viewBox="0 0 20 14" width={20}><rect fill="#006AA7" height={14} width={20} /><rect fill="#FECC02" height={14} width={3} x={6} /><rect fill="#FECC02" height={3} width={20} y="5.5" /></svg></span><span>SV</span></button>
            <button className="lang-option" data-lang="no" type="button"><span aria-hidden="true" className="lang-flag"><svg focusable="false" height={14} viewBox="0 0 20 14" width={20}><rect fill="#BA0C2F" height={14} width={20} /><rect fill="#FFFFFF" height={14} width={4} x={5} /><rect fill="#FFFFFF" height={4} width={20} y={5} /><rect fill="#00205B" height={14} width={2} x={6} /><rect fill="#00205B" height={2} width={20} y={6} /></svg></span><span>NO</span></button>
            <button className="lang-option" data-lang="da" type="button"><span aria-hidden="true" className="lang-flag"><svg focusable="false" height={14} viewBox="0 0 20 14" width={20}><rect fill="#C8102E" height={14} width={20} /><rect fill="#FFFFFF" height={14} width={3} x={6} /><rect fill="#FFFFFF" height={3} width={20} y="5.5" /></svg></span><span>DA</span></button>
          </div>
        </div>
        <a className="btn btn-primary btn-small header-partner" href="/contact/">Contact</a>
        <button aria-controls="mobile-drawer" aria-expanded="false" aria-label="Open navigation menu" className="menu-toggle" type="button">
          <span aria-hidden="true" className="menu-lines" />
        </button>
      </div>
      <nav aria-label="Mobile navigation" className="mobile-drawer" id="mobile-drawer">
        <div className="mobile-drawer-inner">
          <a href="/">Home</a>
          <a href="/technology/">Technology</a>
          <a aria-current="page" href="/products/">Products</a>
          <a href="/about/">About Us</a>
          <a href="/distributors/">Distributors</a>
          <div className="mobile-lang" data-mobile-lang="">
            <button aria-controls="mobile-lang-panel" aria-expanded="false" className="mobile-lang-toggle" type="button">
              <span className="mobile-lang-label">Language</span>
              <span className="mobile-lang-current">EN</span>
              <span aria-hidden="true" className="mobile-lang-arrow">▾</span>
            </button>
            <div className="mobile-lang-panel" id="mobile-lang-panel">
              <button aria-current="true" className="mobile-lang-option is-current" data-mobile-lang-option="en" type="button"><span aria-hidden="true" className="lang-flag"><svg focusable="false" height={14} viewBox="0 0 20 14" width={20}><rect fill="#012169" height={14} width={20} /><path d="M0 0L20 14ZM20 0L0 14Z" stroke="#FFFFFF" strokeLinecap="square" strokeWidth="2.8" /><path d="M0 0L20 14ZM20 0L0 14Z" stroke="#C8102E" strokeLinecap="square" strokeWidth="1.15" /><path d="M10 0V14M0 7H20" stroke="#FFFFFF" strokeWidth="4.4" /><path d="M10 0V14M0 7H20" stroke="#C8102E" strokeWidth="2.2" /></svg></span><span>EN</span></button>
              <button className="mobile-lang-option" data-mobile-lang-option="de" type="button"><span aria-hidden="true" className="lang-flag"><svg focusable="false" height={14} viewBox="0 0 20 14" width={20}><rect fill="#FFCE00" height={14} width={20} /><rect fill="#000000" height="4.7" width={20} /><rect fill="#DD0000" height="4.7" width={20} y="4.7" /></svg></span><span>DE</span></button>
              <button className="mobile-lang-option" data-mobile-lang-option="fr" type="button"><span aria-hidden="true" className="lang-flag"><svg focusable="false" height={14} viewBox="0 0 20 14" width={20}><rect fill="#0055A4" height={14} width="6.7" /><rect fill="#FFFFFF" height={14} width="6.6" x="6.7" /><rect fill="#EF4135" height={14} width="6.7" x="13.3" /></svg></span><span>FR</span></button>
              <button className="mobile-lang-option" data-mobile-lang-option="es" type="button"><span aria-hidden="true" className="lang-flag"><svg focusable="false" height={14} viewBox="0 0 20 14" width={20}><rect fill="#F1BF00" height={14} width={20} /><rect fill="#AA151B" height="3.5" width={20} /><rect fill="#AA151B" height="3.5" width={20} y="10.5" /><g transform="translate(4.2 5.2) scale(.62)"><path d="M0 0h7v6.5c0 2.1-1.5 3.7-3.5 4.4C1.5 10.2 0 8.6 0 6.5z" fill="#F1BF00" stroke="#AA151B" strokeWidth={1} /><path d="M1 1h5v5.4c0 1.4-1 2.5-2.5 3-1.5-.5-2.5-1.6-2.5-3z" fill="#AA151B" opacity=".92" /><circle cx="3.5" cy="4.1" fill="#F1BF00" r="1.05" /><path d="M3.5 1.4l.7 1h-1.4z" fill="#F1BF00" /></g></svg></span><span>ES</span></button>
              <button className="mobile-lang-option" data-mobile-lang-option="nl" type="button"><span aria-hidden="true" className="lang-flag"><svg focusable="false" height={14} viewBox="0 0 20 14" width={20}><rect fill="#21468B" height={14} width={20} /><rect fill="#AE1C28" height="4.7" width={20} /><rect fill="#FFFFFF" height="4.6" width={20} y="4.7" /></svg></span><span>NL</span></button>
              <button className="mobile-lang-option" data-mobile-lang-option="pl" type="button"><span aria-hidden="true" className="lang-flag"><svg focusable="false" height={14} viewBox="0 0 20 14" width={20}><rect fill="#FFFFFF" height={7} width={20} /><rect fill="#DC143C" height={7} width={20} y={7} /></svg></span><span>PL</span></button>
              <button className="mobile-lang-option" data-mobile-lang-option="sv" type="button"><span aria-hidden="true" className="lang-flag"><svg focusable="false" height={14} viewBox="0 0 20 14" width={20}><rect fill="#006AA7" height={14} width={20} /><rect fill="#FECC02" height={14} width={3} x={6} /><rect fill="#FECC02" height={3} width={20} y="5.5" /></svg></span><span>SV</span></button>
              <button className="mobile-lang-option" data-mobile-lang-option="no" type="button"><span aria-hidden="true" className="lang-flag"><svg focusable="false" height={14} viewBox="0 0 20 14" width={20}><rect fill="#BA0C2F" height={14} width={20} /><rect fill="#FFFFFF" height={14} width={4} x={5} /><rect fill="#FFFFFF" height={4} width={20} y={5} /><rect fill="#00205B" height={14} width={2} x={6} /><rect fill="#00205B" height={2} width={20} y={6} /></svg></span><span>NO</span></button>
              <button className="mobile-lang-option" data-mobile-lang-option="da" type="button"><span aria-hidden="true" className="lang-flag"><svg focusable="false" height={14} viewBox="0 0 20 14" width={20}><rect fill="#C8102E" height={14} width={20} /><rect fill="#FFFFFF" height={14} width={3} x={6} /><rect fill="#FFFFFF" height={3} width={20} y="5.5" /></svg></span><span>DA</span></button>
            </div>
          </div>
          <a className="btn btn-primary" href="/contact/">Contact</a>
        </div>
      </nav>
    </header>
  );
}
