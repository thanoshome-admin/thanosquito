"use client";

import { LocalizedTree } from "../i18n/LocalizedTree";

export default function SiteFooter() {
  return (
    <LocalizedTree>
      <footer aria-label="THANOSQUITO global footer" className="x9-footer">
        <div className="x9-footer-inner">
          <div className="x9-footer-grid">
            <div className="x9-footer-brand">
              <img alt="THANOSQUITO official logo" className="x9-footer-logo" height={120} src="/assets/images/thanosquito-logo.svg" width={610} />
            </div>
            <nav aria-label="Explore" className="x9-footer-col x9-footer-col-explore">
              <h4 className="x9-footer-heading">Explore</h4>
              <ul>
                <li><a href="/technology/">Technology</a></li>
                <li><a href="/products/">Products</a></li>
                <li><a href="/products/#outdoor">Applications</a></li>
              </ul>
            </nav>
            <nav aria-label="Company" className="x9-footer-col x9-footer-col-company">
              <h4 className="x9-footer-heading">Company</h4>
              <ul>
                <li><a href="/about/">About Us</a></li>
                <li><a href="/distributors/">Partners</a></li>
                <li><a href="/contact/">Contact</a></li>
              </ul>
            </nav>
            <div className="x9-footer-col x9-footer-connect">
              <h4 className="x9-footer-heading">Let’s Connect.</h4>
              <a className="x9-footer-contact" href="/contact/">Contact Us <svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} viewBox="0 0 24 24"><path d="M7 17L17 7" /><path d="M9 7h8v8" /></svg></a>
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
