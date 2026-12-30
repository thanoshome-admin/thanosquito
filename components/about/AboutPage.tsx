"use client";

import { Header } from "./Header";
import { Footer } from "./Footer";
import { RevealController } from "./RevealController";
import { PartnerInquiry } from "./PartnerInquiry";
import { LocalizedTree } from "../i18n/LocalizedTree";

export function AboutPage() {
  return (
    <>
      <Header />
      <RevealController />
      <LocalizedTree>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <main id="main-content">
        <section className="au-hero" id="top" aria-labelledby="au-hero-title">
          <div className="container au-hero-inner">
            <div className="au-hero-copy au-reveal">
              <p className="au-eyebrow">ABOUT THANOSQUITO</p>
              <h1 className="au-hero-title" id="au-hero-title">Rethinking<br />Mosquito Control.</h1>
              <p className="au-hero-desc">A different perspective on mosquito behavior. A more purposeful approach to mosquito control.</p>
              <a className="au-scroll-link" href="#our-story">
                Explore Our Story
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 5v14" /><path d="M18.5 11.5L12 18l-6.5-6.5" />
                </svg>
              </a>
            </div>
            <figure className="au-hero-figure au-reveal">
              <img src="/images/hero-leaf.webp" alt="Macro photograph of a green leaf with water droplets in natural light" fetchPriority="high" />
            </figure>
          </div>
        </section>

        <section className="au-section au-story scroll-mt-[92px]" id="our-story" aria-labelledby="au-story-title">
          <div className="au-section-inner">
            <div className="au-story-grid">
              <div className="au-reveal">
                <p className="au-eyebrow au-eyebrow-light">OUR STORY</p>
                <h2 className="au-title" id="au-story-title">The Thinking Behind THANOSQUITO.</h2>
                <p className="au-text">THANOSQUITO began with a different question: What if better mosquito control starts with understanding how mosquitoes find their hosts?</p>
                <p className="au-text">Rather than approaching mosquito control from a human perspective alone, we looked closer at the behaviors that guide mosquitoes toward their targets.</p>
                <p className="au-text">That shift in perspective became the foundation of THANOSQUITO — a brand shaped by understanding, purposeful design, and a different way of thinking.</p>
              </div>
              <figure className="au-figure au-reveal">
                <div className="au-figure-frame">
                  <img src="/images/story-mosquito.webp" alt="Mosquito resting on a dew-covered leaf in natural light" className="object-[66%_40%]" loading="lazy" />
                </div>
              </figure>
            </div>
          </div>
        </section>

        <section className="au-section au-philosophy" id="philosophy" aria-labelledby="au-philo-title">
          <div className="au-section-inner">
            <div className="au-philo-grid">
              <div className="au-philo-visual au-reveal" aria-hidden="true">
                <svg viewBox="0 0 560 400" fill="none" role="img" aria-label="Abstract teal sensory trajectory visualization">
                  <defs>
                    <linearGradient id="auw1" x1="0" y1="0" x2="560" y2="0" gradientUnits="userSpaceOnUse">
                      <stop offset="0" stopColor="#0D7E88" stopOpacity="0" />
                      <stop offset=".42" stopColor="#34F1C7" stopOpacity=".68" />
                      <stop offset=".62" stopColor="#34F1C7" stopOpacity="1" />
                      <stop offset="1" stopColor="#73EF91" stopOpacity=".35" />
                    </linearGradient>
                    <linearGradient id="auw2" x1="0" y1="0" x2="560" y2="0" gradientUnits="userSpaceOnUse">
                      <stop offset="0" stopColor="#73EF91" stopOpacity="0" />
                      <stop offset=".55" stopColor="#34F1C7" stopOpacity=".28" />
                      <stop offset="1" stopColor="#0D7E88" stopOpacity="0" />
                    </linearGradient>
                    <radialGradient id="auglow" cx=".5" cy=".5" r=".5">
                      <stop offset="0" stopColor="#34F1C7" stopOpacity=".10" />
                      <stop offset=".65" stopColor="#34F1C7" stopOpacity=".035" />
                      <stop offset="1" stopColor="#34F1C7" stopOpacity="0" />
                    </radialGradient>
                    <filter id="aublur" x="-40%" y="-40%" width="180%" height="180%">
                      <feGaussianBlur stdDeviation="6" />
                    </filter>
                  </defs>
                  <g transform="translate(-28 -20) scale(1.1)">
                    <ellipse cx="280" cy="210" rx="250" ry="170" fill="url(#auglow)" />
                    <path d="M-10 250 C 110 170, 230 320, 360 225 S 520 175, 580 215" stroke="#34F1C7" strokeWidth="5" strokeLinecap="round" opacity=".25" filter="url(#aublur)" />
                    <path d="M-10 250 C 110 170, 230 320, 360 225 S 520 175, 580 215" stroke="url(#auw1)" strokeWidth="2.4" strokeLinecap="round" />
                    <path d="M-10 292 C 130 226, 235 348, 365 262 S 525 222, 580 252" stroke="url(#auw2)" strokeWidth="1.3" strokeLinecap="round" opacity=".55" />
                    <path d="M-10 212 C 105 140, 235 282, 365 196 S 530 150, 590 188" stroke="url(#auw2)" strokeWidth="1" strokeLinecap="round" opacity=".38" />
                    <g fill="#34F1C7">
                      <circle cx="150" cy="222" r="2.4" opacity=".85" />
                      <circle cx="290" cy="243" r="2" opacity=".7" />
                      <circle cx="415" cy="207" r="2.6" opacity=".9" />
                      <circle cx="500" cy="196" r="1.6" opacity=".55" />
                    </g>
                    <g stroke="#73EF91" strokeWidth="1" opacity=".22">
                      <path d="M150 222 q 55 -22 108 4" /><path d="M290 243 q 55 -28 112 -30" />
                    </g>
                  </g>
                </svg>
              </div>
              <div className="au-reveal">
                <p className="au-eyebrow">OUR PHILOSOPHY</p>
                <h2 className="au-title" id="au-philo-title">Think Like a Mosquito.</h2>
                <p className="au-text">Better mosquito control begins with understanding how mosquitoes perceive and locate their hosts.</p>
                <p className="au-text">By studying the signals that guide mosquito behavior, we rethink how outdoor mosquito control should work.</p>
                <p className="au-text">This perspective is more than a slogan. It is the thinking behind THANOSQUITO and the foundation of our approach to innovation.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="au-section au-design" id="design" aria-labelledby="au-design-title">
          <div className="au-section-inner">
            <div className="au-design-grid">
              <figure className="au-design-figure au-reveal">
                <div className="au-design-frame">
                  <img src="/images/x9-product.webp" alt="THANOSQUITO X9 product — deep gray and black finish" loading="lazy" />
                </div>
                <figcaption className="au-figure-cap">THANOSQUITO X9 — OFFICIAL PRODUCT RENDER</figcaption>
              </figure>
              <div className="au-reveal">
                <p className="au-eyebrow au-eyebrow-light">DESIGN &amp; ENGINEERING</p>
                <h2 className="au-title" id="au-design-title">Engineered with Purpose.</h2>
                <p className="au-text">Every detail of THANOSQUITO X9 reflects a thoughtful approach to design and engineering.</p>
                <p className="au-text">From its overall form to the integration of its systems, every element is designed to work together as one cohesive product.</p>
                <p className="au-text">Built around real outdoor use, our engineering focuses on practicality, usability, and purposeful performance.</p>
                <div className="au-principles">
                  <div className="au-principle">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3.2" /><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5 5l2.1 2.1M16.9 16.9L19 19M19 5l-2.1 2.1M7.1 16.9L5 19" /></svg>
                    <h3>Thoughtful Design</h3><p>Every detail is considered, from form to everyday interaction.</p>
                  </div>
                  <div className="au-principle">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l9 5-9 5-9-5 9-5z" /><path d="M3.5 12.5L12 17l8.5-4.5" /><path d="M3.5 16.5L12 21l8.5-4.5" /></svg>
                    <h3>Integrated Engineering</h3><p>Systems work together in one cohesive product experience.</p>
                  </div>
                  <div className="au-principle">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 19C5 9 13 4 20 4c0 8-4 15-13 15" /><path d="M5 19c3-5 7-8 11-10" /></svg>
                    <h3>Outdoor-Oriented Design</h3><p>Built for real outdoor environments and long-term use.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="au-section au-mfg" id="manufacturing" aria-labelledby="au-mfg-title">
          <div className="au-section-inner">
            <div className="au-mfg-grid">
              <div className="au-reveal">
                <p className="au-eyebrow au-eyebrow-light">MANUFACTURING FOUNDATION</p>
                <h2 className="au-title" id="au-mfg-title">Built on Manufacturing Experience.</h2>
                <p className="au-text">Behind THANOSQUITO is a foundation of manufacturing experience, engineering knowledge, and a commitment to product quality.</p>
                <p className="au-text">From product development to production and quality control, this foundation supports our approach to thoughtful design, consistency, and long-term reliability.</p>
              </div>
              <figure className="au-figure au-reveal">
                <div className="au-figure-frame">
                  <img src="/images/manufacturing-environment.webp" alt="Industrial manufacturing environment illustration for THANOSQUITO." className="object-center" loading="lazy" />
                </div>
              </figure>
            </div>
          </div>
        </section>

        <section className="au-section au-partner" id="partnership" aria-labelledby="au-partner-title">
          <svg className="au-globe" viewBox="0 0 1200 320" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="augl1" x1="0" y1="0" x2="1200" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor="#0D7E88" stopOpacity="0" />
                <stop offset=".5" stopColor="#34F1C7" stopOpacity=".5" />
                <stop offset="1" stopColor="#0D7E88" stopOpacity="0" />
              </linearGradient>
            </defs>
            <ellipse cx="600" cy="330" rx="560" ry="230" stroke="url(#augl1)" strokeWidth="1.2" opacity=".55" />
            <ellipse cx="600" cy="330" rx="440" ry="170" stroke="url(#augl1)" strokeWidth="1" opacity=".35" />
          </svg>
          <div className="au-partner-inner au-reveal">
            <p className="au-eyebrow">GLOBAL PARTNERSHIP</p>
            <h2 className="au-partner-title" id="au-partner-title">Let&apos;s Shape What&apos;s Next.</h2>
            <p className="au-partner-desc">Partner with THANOSQUITO to bring a different approach to outdoor mosquito control to more markets worldwide.</p>
            <PartnerInquiry />
          </div>
        </section>
      </main>
      </LocalizedTree>
      <Footer />
    </>
  );
}
