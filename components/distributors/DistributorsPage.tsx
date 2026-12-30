"use client";

import { Footer } from "./Footer";
import { Header } from "./Header";
import { OpportunityIcon } from "./OpportunityIcon";
import { ScrollReveal } from "./ScrollReveal";
import { partnerTypes } from "./site-data";
import { LocalizedTree } from "../i18n/LocalizedTree";

const opportunities = [
  { type: "design" as const, title: "Different by Design", text: "A distinctive approach informed by mosquito host-seeking behavior." },
  { type: "premium" as const, title: "Premium Positioning", text: "Purposeful engineering and a refined product identity." },
  { type: "global" as const, title: "Global Perspective", text: "Building partnerships with businesses that understand their markets and share our long-term vision." },
];

const reasons = [
  ["A Distinctive Brand", "A clear identity built around a different perspective on mosquito control."],
  ["Engineering Experience", "A product development approach supported by engineering and manufacturing experience."],
  ["Collaborative Thinking", "Open communication and a collaborative approach to understanding local markets and exploring opportunities together."],
  ["Long-Term Perspective", "A commitment to building lasting business relationships through mutual understanding and shared goals."],
];

const steps = [
  ["Get in Touch", "Introduce your company, your market, and your interest in distributing the THANOSQUITO X9."],
  ["Explore the Fit", "We discuss your business, distribution channels, and potential market opportunities."],
  ["Discuss Next Steps", "Together, we explore a suitable path forward based on mutual interests and market needs."],
];

export function DistributorsPage() {
  return (
    <>
      <Header />
      <ScrollReveal />
      <LocalizedTree>
      <main id="main-content">
        <section className="dist-hero" id="top" aria-labelledby="dist-title">
          <div className="dist-hero-inner">
            <figure className="dist-media" aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/hero-distributors.webp" alt="" width="2400" height="1318" fetchPriority="high" />
            </figure>
            <div className="dist-copy">
              <p className="dist-eyebrow">GLOBAL DISTRIBUTION PARTNERSHIPS</p>
              <h1 className="dist-title" id="dist-title">Bring THANOSQUITO<br />to Your Market.</h1>
              <p className="dist-desc">Partner with THANOSQUITO to introduce a different approach to outdoor mosquito control to customers around the world.</p>
              <div className="dist-actions"><a className="btn btn-primary dist-cta" href="/contact/">Contact Our Team</a></div>
            </div>
          </div>
        </section>

        <span className="dist-modules-anchor" id="opportunity" aria-hidden="true" />
        <section className="dist-section opp-section" aria-labelledby="opp-title">
          <div className="dist-container opp-grid">
            <div className="opp-copy dist-reveal">
              <p className="dist-eyebrow">THE OPPORTUNITY</p>
              <h2 className="opp-headline" id="opp-title">A Different Approach.<br />A New Opportunity.</h2>
              <div className="opp-body">
                <p>THANOSQUITO was created around a different way of thinking about outdoor mosquito control.</p>
                <p>By focusing on how mosquitoes perceive and locate their hosts, we bring together behavioral understanding, purposeful engineering, and a distinctive product concept.</p>
                <p>For distribution partners, THANOSQUITO offers an opportunity to introduce a distinctive, premium-positioned mosquito control product to their local markets.</p>
              </div>
            </div>
            <ul className="opp-points dist-reveal" style={{ "--rd": "120ms" } as React.CSSProperties}>
              {opportunities.map((item) => (
                <li className="opp-point" key={item.title}>
                  <span className="opp-icon"><OpportunityIcon type={item.type} /></span>
                  <div><h3>{item.title}</h3><p>{item.text}</p></div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="dist-section why-section" aria-labelledby="why-title">
          <div className="dist-container">
            <p className="dist-eyebrow why-eyebrow dist-reveal">WHY PARTNER WITH THANOSQUITO</p>
            <h2 className="why-headline dist-reveal" id="why-title" style={{ "--rd": "60ms" } as React.CSSProperties}>Built for Meaningful Partnerships.</h2>
            <p className="why-intro dist-reveal" style={{ "--rd": "120ms" } as React.CSSProperties}>We believe strong partnerships begin with a distinctive product, a clear brand vision, and a shared commitment to long-term development.</p>
            <div className="why-grid">
              {reasons.map(([title, text], index) => (
                <div className="why-item dist-reveal" style={{ "--rd": `${index * 80}ms` } as React.CSSProperties} key={title}>
                  <span className="why-num">{String(index + 1).padStart(2, "0")}</span>
                  <h3>{title}</h3><p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="dist-section who-section" aria-labelledby="who-title">
          <div className="dist-container">
            <p className="dist-eyebrow dist-reveal">WHO WE WORK WITH</p>
            <h2 className="who-headline dist-reveal" id="who-title" style={{ "--rd": "60ms" } as React.CSSProperties}>Partnerships Across Markets and Channels.</h2>
            <p className="who-intro dist-reveal" style={{ "--rd": "120ms" } as React.CSSProperties}>We welcome conversations with established businesses that understand their local markets and see potential in introducing THANOSQUITO to their customers.</p>
            <div className="who-grid">
              {partnerTypes.map((item, index) => (
                <article className="who-card dist-reveal" style={{ "--rd": `${index * 80}ms` } as React.CSSProperties} key={item.title}>
                  <figure className="who-frame">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.image} alt="" loading="lazy" width="1448" height="1086" style={{ objectPosition: item.position }} />
                  </figure>
                  <h3>{item.title}</h3><p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="dist-section how-section" aria-labelledby="how-title">
          <div className="dist-container">
            <p className="dist-eyebrow dist-reveal">HOW TO PARTNER</p>
            <h2 className="how-headline dist-reveal" id="how-title" style={{ "--rd": "60ms" } as React.CSSProperties}>A Clear Path to Partnership.</h2>
            <p className="how-intro dist-reveal" style={{ "--rd": "120ms" } as React.CSSProperties}>Every market is different. We start by understanding your business, your market, and the opportunities we may explore together.</p>
            <div className="how-steps">
              {steps.map(([title, text], index) => (
                <div className="how-step dist-reveal" style={{ "--rd": `${index * 90}ms` } as React.CSSProperties} key={title}>
                  <span className="how-num">{String(index + 1).padStart(2, "0")}</span>
                  <h3>{title}</h3><p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="dist-section fin-section" aria-labelledby="fin-title">
          <div className="dist-container fin-inner dist-reveal">
            <p className="dist-eyebrow fin-eyebrow">START A CONVERSATION</p>
            <h2 className="fin-headline" id="fin-title">Let&apos;s Build What&apos;s Next.</h2>
            <p className="fin-desc">Interested in bringing the THANOSQUITO X9 to your market? Tell us about your business, and let&apos;s explore the possibilities of working together.</p>
            <a className="btn btn-primary fin-cta" href="/contact/">Inquire About Distribution</a>
          </div>
        </section>
      </main>
      </LocalizedTree>
      <Footer />
    </>
  );
}
