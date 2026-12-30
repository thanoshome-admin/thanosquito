"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon } from "./Icons";
import { LocalizedTree } from "../i18n/LocalizedTree";

export function SiteFooter({ current = "contact" }: { current?: string }) {
  const contactHref = "/contact/";

  return (
    <LocalizedTree>
      <footer className="x9-footer" aria-label="THANOSQUITO global footer">
        <div className="x9-footer-inner">
          <div className="x9-footer-grid">
            <div className="x9-footer-brand">
              <Link href="/" aria-label="THANOSQUITO home">
                <Image
                  className="x9-footer-logo"
                  src="/assets/thanosquito-logo.svg"
                  alt="THANOSQUITO"
                  width={610}
                  height={120}
                />
              </Link>
            </div>
            <nav className="x9-footer-col x9-footer-col-explore" aria-label="Explore">
              <h4 className="x9-footer-heading">Explore</h4>
              <ul>
                <li><Link href="/technology/">Technology</Link></li>
                <li><Link href="/products/">Products</Link></li>
                <li><Link href="/products/#outdoor">Applications</Link></li>
              </ul>
            </nav>
            <nav className="x9-footer-col x9-footer-col-company" aria-label="Company">
              <h4 className="x9-footer-heading">Company</h4>
              <ul>
                <li><Link href="/about/">About Us</Link></li>
                <li><Link href="/distributors/">Distributors</Link></li>
                <li><Link href={contactHref} aria-current={current === "contact" ? "page" : undefined}>Contact</Link></li>
              </ul>
            </nav>
            <div className="x9-footer-col x9-footer-connect">
              <h4 className="x9-footer-heading">Let&rsquo;s Connect.</h4>
              <Link className="x9-footer-contact" href={contactHref} aria-current={current === "contact" ? "page" : undefined}>
                Contact Us <ArrowUpRightIcon />
              </Link>
            </div>
          </div>
          <div className="x9-footer-bottom">
            <p className="x9-footer-copy">&copy; 2026 THANOSQUITO. All rights reserved.</p>
            <p className="x9-footer-legal">
              <Link href="/privacy-policy/">Privacy Policy</Link>
              <span className="x9-footer-sep">|</span>
              <Link href="/terms-of-use/">Terms of Use</Link>
            </p>
          </div>
        </div>
      </footer>
    </LocalizedTree>
  );
}
