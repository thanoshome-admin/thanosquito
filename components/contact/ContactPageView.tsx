"use client";

import { ContactForm } from "./ContactForm";
import { Hero } from "./Hero";
import { GlobeIcon, HandshakeIcon, MessageIcon } from "./Icons";
import { RevealController } from "./RevealController";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { LocalizedTree } from "../i18n/LocalizedTree";

export function ContactPageView() {
  return (
    <div className="tq-page-contact" id="top">
      <RevealController />
      <SiteHeader current="contact" />
      <LocalizedTree>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <main id="main">
          <Hero />

          <section className="ct-form-section" id="contact-form" aria-labelledby="ct-form-title">
            <div className="container">
              <div className="ct-form-grid">
                <div className="ct-intro ct-reveal">
                  <p className="ct-intro-eyebrow">Contact THANOSQUITO</p>
                  <h2 className="ct-intro-title" id="ct-form-title">Tell Us About Your Inquiry.</h2>
                  <p className="ct-intro-text">
                    Every message reaches a real member of the THANOSQUITO team. Share a few details about your project, market, or partnership goals, and we’ll route your inquiry to the right people.
                  </p>
                  <hr className="ct-intro-divider" />
                  <div className="ct-intro-partner">
                    <div className="ct-intro-partner-icon"><HandshakeIcon /></div>
                    <div>
                      <h3 className="ct-intro-partner-title">Distribution Opportunities</h3>
                      <p className="ct-intro-partner-text">We actively review new regional partnerships and welcome inquiries from qualified distributors worldwide.</p>
                    </div>
                  </div>
                </div>

                <div className="ct-form-card ct-reveal">
                  <h3 className="ct-form-heading">Send Your Message</h3>
                  <ContactForm />
                </div>
              </div>
            </div>
          </section>

          <section className="ct-touch-section" aria-labelledby="ct-touch-title">
            <div className="container">
              <div className="ct-touch-head ct-reveal">
                <p className="ct-intro-eyebrow">Get in Touch</p>
                <h2 className="ct-intro-title" id="ct-touch-title">Connect With THANOSQUITO.</h2>
                <p className="ct-intro-text">Have a question about THANOSQUITO X9 or interested in exploring a distribution partnership? Use the inquiry form above to get in touch with our team.</p>
              </div>
              <div className="ct-touch-grid">
                <div className="ct-touch-item ct-reveal">
                  <div className="ct-touch-icon"><MessageIcon /></div>
                  <div>
                    <h3 className="ct-touch-title">Product Inquiries</h3>
                    <p className="ct-touch-text">Questions about THANOSQUITO X9 and its technology.</p>
                  </div>
                </div>
                <div className="ct-touch-item ct-reveal">
                  <div className="ct-touch-icon"><GlobeIcon /></div>
                  <div>
                    <h3 className="ct-touch-title">Global Partnerships</h3>
                    <p className="ct-touch-text">Explore distribution opportunities in your market.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      </LocalizedTree>
      <SiteFooter current="contact" />
    </div>
  );
}
