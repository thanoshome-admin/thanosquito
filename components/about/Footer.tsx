"use client";

import { LocalizedTree } from "../i18n/LocalizedTree";

const exploreLinks = [
  { label: "Technology", href: "/technology/" },
  { label: "Products", href: "/products/" },
  { label: "Applications", href: "/products/#outdoor" },
];

const companyLinks = [
  { label: "About Us", href: "/about/" },
  { label: "Distributors", href: "/distributors/" },
  { label: "Contact", href: "/contact/" },
];

export function Footer() {
  return (
    <LocalizedTree>
      <footer className="x9-footer" aria-label="THANOSQUITO global footer">
        <div className="x9-footer-inner">
          <div className="x9-footer-grid">
            <div className="x9-footer-brand">
              <img className="x9-footer-logo" src="/images/thanosquito-logo.svg" alt="THANOSQUITO official logo" width="610" height="120" />
            </div>
            <nav className="x9-footer-col x9-footer-col-explore" aria-label="Explore">
              <h2 className="x9-footer-heading">Explore</h2>
              <ul>
                {exploreLinks.map((link) => <li key={link.label}><a href={link.href}>{link.label}</a></li>)}
              </ul>
            </nav>
            <nav className="x9-footer-col x9-footer-col-company" aria-label="Company">
              <h2 className="x9-footer-heading">Company</h2>
              <ul>
                {companyLinks.map((link) => <li key={link.label}><a href={link.href}>{link.label}</a></li>)}
              </ul>
            </nav>
            <div className="x9-footer-col x9-footer-connect">
              <h2 className="x9-footer-heading">Let’s Connect.</h2>
              <a className="x9-footer-contact" href="/contact/">
                Contact Us
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M7 17L17 7" /><path d="M9 7h8v8" />
                </svg>
              </a>
            </div>
          </div>
          <div className="x9-footer-bottom">
            <p className="x9-footer-copy">© 2026 THANOSQUITO. All rights reserved.</p>
            <p className="x9-footer-legal">
              <a href="/privacy-policy/">Privacy Policy</a><span className="x9-footer-sep">|</span><a href="/terms-of-use/">Terms of Use</a>
            </p>
          </div>
        </div>
      </footer>
    </LocalizedTree>
  );
}
