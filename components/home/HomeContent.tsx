"use client";

import type { CSSProperties } from "react";
import { LocalizedTree } from "../i18n/LocalizedTree";
import { BrandFilmSection } from "./BrandFilmSection";

export default function HomeContent() {
  return (
<LocalizedTree>
<main id="main-content">
<section aria-labelledby="hero-title" className="hero" id="top">
<div className="container hero-inner">
<div className="hero-copy">
<p className="eyebrow">THANOSQUITO X9 / THE ARTIFICIAL HOST</p>
<h1 className="hero-title" id="hero-title">THINK LIKE A MOSQUITO.</h1>
<p className="hero-subtitle">A New Generation of Outdoor Mosquito Control.</p>
<p className="hero-description">Designed around how mosquitoes find their hosts, X9 combines host-inspired attraction signals with CO₂ captured directly from the air.</p>
<div aria-label="Hero actions" className="hero-ctas">
<a className="btn btn-primary" href="/products/">Explore X9</a>
<a className="btn tq-wc-hero-order" href="/products/#order-x9">Shop X9</a>
</div>
</div>
<div aria-label="THANOSQUITO X9 deep gray and black product visual" className="hero-product">
<img alt="THANOSQUITO X9 product with transparent central hollow" className="hero-product-image" decoding="async" height="1870" src="/images/x9-hero-product.webp" width="841"/>
</div>
</div>
</section>
{/* PRODUCT INTRODUCTION V2.0 */}
<section aria-labelledby="product-intro-title" className="product-intro" id="products">
<div className="container product-intro-inner">
<div className="product-intro-copy reveal">
<p className="eyebrow">INTRODUCING THANOSQUITO X9</p>
<h2 className="product-intro-title" id="product-intro-title">Meet the Artificial Host.</h2>
<p className="product-intro-kicker">Designed Around the Mosquito.</p>
<p className="product-intro-description">THANOSQUITO X9 is an integrated outdoor mosquito capture system inspired by the way mosquitoes perceive and locate their hosts.</p>
<p className="product-intro-description">By bringing together host-inspired attraction and purposeful engineering, X9 offers a different approach to mosquito control for outdoor living spaces.</p>
</div>
<figure className="product-intro-figure reveal">
<div className="product-intro-frame">
<img alt="THANOSQUITO X9 artificial host unit in a dark outdoor environment" decoding="async" height="1350" loading="lazy" src="/images/x9-product-introduction.webp" width="2400"/>
</div>
</figure>
</div>
</section>
{/* BIOMIMETIC ATTRACTION & CAPTURE V1.0 */}
<section aria-labelledby="x9-bio-title" className="x9-bio" id="biomimetic">
<div className="container x9-bio-inner">
<div className="x9-bio-part x9-bio-attraction">
<header className="x9-bio-head reveal">
<p className="x9-bio-eyebrow" data-bio-attraction-eyebrow="">BIOMIMETIC ATTRACTION</p>
<h2 className="x9-bio-title" id="x9-bio-title"><span className="x9-bio-line" data-bio-title-line1="">Mosquitoes follow signals.</span>{" "}<span className="x9-bio-line" data-bio-title-line2="">We recreate them.</span></h2>
<p className="x9-bio-desc" data-bio-attraction-desc="">X9 mimics the sensory cues of a human host to attract female mosquitoes seeking a blood meal.</p>
</header>
<ul aria-label="Sensory cues" className="x9-bio-cues reveal">
<li className="x9-bio-cue">
<span aria-hidden="true" className="x9-bio-cue-icon"><svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3.1"></circle><circle cx="5.25" cy="15.9" r="2.3"></circle><circle cx="18.75" cy="8.1" r="2.3"></circle><path d="M7.7 16.04L10.13 14.64M6.35 13.71L8.78 12.31M13.87 9.36L16.3 7.96M15.22 11.69L17.65 10.29"></path></svg></span>
<span className="x9-bio-cue-label" data-bio-cue="0">CO₂ (Breath)</span>
</li>
<li className="x9-bio-cue">
<span aria-hidden="true" className="x9-bio-cue-icon"><svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" viewBox="0 0 24 24"><circle cx="12" cy="12" r="2.1"></circle><path d="M12 6.4a5.6 5.6 0 0 1 5.3 3.8"></path><path d="M12 17.6a5.6 5.6 0 0 1-5.3-3.8"></path><path d="M4.2 7.6A9 9 0 0 1 11.2 3.1"></path><path d="M19.8 16.4A9 9 0 0 1 12.8 20.9"></path><circle cx="18.2" cy="6.2" fill="currentColor" r="1.1" stroke="none"></circle><circle cx="5.8" cy="17.8" fill="currentColor" r="1.1" stroke="none"></circle><circle cx="19.6" cy="12.2" fill="currentColor" r="0.9" stroke="none"></circle><circle cx="4.4" cy="11.8" fill="currentColor" r="0.9" stroke="none"></circle></svg></span>
<span className="x9-bio-cue-label" data-bio-cue="1">Human Scent</span>
</li>
<li className="x9-bio-cue">
<span aria-hidden="true" className="x9-bio-cue-icon"><svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" viewBox="0 0 24 24"><path d="M14 14.76V5a2 2 0 0 0-4 0v9.76a4 4 0 1 0 4 0z"></path><path d="M12 11v5"></path></svg></span>
<span className="x9-bio-cue-label" data-bio-cue="2">Body Heat</span>
</li>
<li className="x9-bio-cue">
<span aria-hidden="true" className="x9-bio-cue-icon"><svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" viewBox="0 0 24 24"><path d="M12 3.2c-3.6 4.7-6 7.8-6 11a6 6 0 0 0 12 0c0-3.2-2.4-6.3-6-11z"></path><path d="M9.6 15a2.6 2.6 0 0 0 2.4 2.3"></path></svg></span>
<span className="x9-bio-cue-label" data-bio-cue="3">Humidity</span>
</li>
<li className="x9-bio-cue">
<span aria-hidden="true" className="x9-bio-cue-icon"><svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" viewBox="0 0 24 24"><path d="M2.5 12s3.6-6.2 9.5-6.2 9.5 6.2 9.5 6.2-3.6 6.2-9.5 6.2S2.5 12 2.5 12z"></path><circle cx="12" cy="12" r="2.8"></circle></svg></span>
<span className="x9-bio-cue-label" data-bio-cue="4">Visual Cues</span>
</li>
</ul>
<div className="x9-bio-stages">
<article className="x9-bio-stage reveal">
<figure className="x9-bio-stage-media">
<img alt="THANOSQUITO X9 emitting multi-signal biomimetic cues that attract mosquitoes" decoding="async" height={756} loading="lazy" src="/images/s01-x9-biomimetic-attraction-v3.webp" width={1344}/>
</figure>
<div className="x9-bio-stage-copy">
<p className="x9-bio-stage-eyebrow" data-bio-step1-eyebrow="">01 — ATTRACTION</p>
<h3 className="x9-bio-stage-title" data-bio-step1-title="">Attracted by Signals.</h3>
<p className="x9-bio-stage-desc" data-bio-step1-desc="">X9 recreates multiple host-associated sensory cues to attract host-seeking female mosquitoes.</p>
</div>
</article>
<article className="x9-bio-stage reveal">
<figure className="x9-bio-stage-media">
<img alt="THANOSQUITO X9 negative-pressure airflow drawing mosquitoes upward into the collection chamber" decoding="async" height={756} loading="lazy" src="/images/s02-x9-airflow-capture-v2.webp" width={1344}/>
</figure>
<div className="x9-bio-stage-copy">
<p className="x9-bio-stage-eyebrow" data-bio-step2-eyebrow="">02 — CAPTURE</p>
<h3 className="x9-bio-stage-title" data-bio-step2-title="">Captured by Airflow.</h3>
<p className="x9-bio-stage-desc" data-bio-step2-desc="">Our negative-pressure capture system draws mosquitoes into the collection chamber, where sustained airflow gradually dehydrates them.</p>
</div>
</article>
</div>
<p className="x9-bio-emphasis reveal" data-bio-capture-emphasis="">No spraying. No zapping.</p>
</div>
</div>
</section>
{/* PRODUCT DIFFERENTIATION V3.0 */}
<section aria-labelledby="x9-diff-title" className="x9-differentiation" id="differentiation">
<div className="container x9-diff-inner">
<header className="x9-diff-head reveal">
<p className="x9-diff-eyebrow">A DIFFERENT APPROACH</p>
<h2 className="x9-diff-title" id="x9-diff-title">Not Just Another Mosquito Trap.</h2>
<p className="x9-diff-sub">Engineered around the science of how mosquitoes find their hosts.</p>
</header>
<div className="x9-diff-grid">
<article className="x9-diff-card reveal">
<div className="x9-diff-top">
<span className="x9-diff-num">01</span>
<span className="x9-diff-icon"><svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24"><circle cx="12" cy="12" r="7.5"></circle><circle cx="12" cy="12" r="3.2"></circle><circle cx="12" cy="12" fill="currentColor" r=".6" stroke="none"></circle><path d="M12 1.8v3M12 19.2v3M1.8 12h3M19.2 12h3"></path></svg></span>
</div>
<h3>Host-Seeking Science</h3>
<p>Inspired by how mosquitoes detect and locate a host.</p>
</article>
<article className="x9-diff-card reveal">
<div className="x9-diff-top">
<span className="x9-diff-num">02</span>
<span className="x9-diff-icon"><svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3.4"></circle><path d="M12 2.6v3M12 18.4v3M2.6 12h3M18.4 12h3M5.4 5.4l2.1 2.1M16.5 16.5l2.1 2.1M18.6 5.4l-2.1 2.1M7.5 16.5l-2.1 2.1"></path></svg></span>
</div>
<h3>Purposeful Engineering</h3>
<p>A system designed around mosquito behavior.</p>
</article>
<article className="x9-diff-card reveal">
<div className="x9-diff-top">
<span className="x9-diff-num">03</span>
<span className="x9-diff-icon"><svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M12 2.8l7 5.2-2.7 8.2H7.7L5 8z"></path><path d="M5 8l7 3.4L19 8M12 11.4V21"></path></svg></span>
</div>
<h3>Premium by Design</h3>
<p>Distinctive form, considered details and engineered quality.</p>
</article>
</div>
</div>
</section>
{/* TECHNOLOGY & WORKING PRINCIPLE V4.1 — PART 01 */}
<section aria-labelledby="x9-sci-title" className="x9-science" id="x9-technology">
<div className="container x9-sci-inner">
<header className="x9-sci-head reveal">
<p className="x9-sci-eyebrow">THE SCIENCE OF ATTRACTION</p>
<h2 className="x9-sci-title" id="x9-sci-title">Understanding the Mosquito’s World.</h2>
<p className="x9-sci-lead">Mosquitoes locate their hosts through a combination of sensory cues, including carbon dioxide, odor, warmth and visual signals.</p>
<p className="x9-sci-lead">Understanding these natural host-seeking behaviors is the starting point for the technology behind THANOSQUITO X9.</p>
</header>
<div className="x9-sci-body">
<div aria-hidden="true" className="x9-sci-visual reveal">
<svg className="x9-sci-field" fill="none" viewBox="0 20 400 424">
<defs>
<radialGradient cx="50%" cy="50%" id="x9Thermal" r="50%">
<stop offset="0%" stopColor="#ff9e58" stopOpacity=".34"></stop>
<stop offset="55%" stopColor="#ff9e58" stopOpacity=".12"></stop>
<stop offset="100%" stopColor="#ff9e58" stopOpacity="0"></stop>
</radialGradient>
</defs>
{/* 背景低对比圆环 */}
<circle className="x9-sci-ring" cx="200" cy="232" r="152" stroke="rgba(92,241,206,.05)"></circle>
<circle className="x9-sci-ring" cx="200" cy="232" r="112" stroke="rgba(92,241,206,.08)"></circle>
<circle cx="86" cy="118" fill="rgba(140,240,220,.35)" r="1.6"></circle>
<circle cx="330" cy="156" fill="rgba(140,240,220,.3)" r="1.4"></circle>
<circle cx="72" cy="330" fill="rgba(140,240,220,.28)" r="1.5"></circle>
<circle cx="336" cy="362" fill="rgba(140,240,220,.3)" r="1.6"></circle>
<ellipse cx="200" cy="436" fill="rgba(92,241,206,.16)" rx="80" ry="9"></ellipse>
{/* PDF 原始点阵人体（透明背景，银灰微调，零重绘） */}
<image className="x9-sci-human" height="415.8" href="/images/x9-science-human.webp" preserveAspectRatio="xMidYMid meet" width="167.4" x="116.3" y="24"/>
{/* Thermal：胸腹体积暖感（低饱和橙，非圆块非全红） */}
<ellipse cx="200" cy="150" fill="url(#x9Thermal)" rx="38" ry="46"></ellipse>
{/* 01 CO₂ 呼吸粒子（口鼻定向扩散） */}
<g>
<circle className="x9-sci-breath-p" cx="216" cy="66" r="2.3" style={{animationDelay: '0s'}}></circle>
<circle className="x9-sci-breath-p" cx="219" cy="70" r="1.9" style={{animationDelay: '1.1s'}}></circle>
<circle className="x9-sci-breath-p" cx="213" cy="62" r="1.7" style={{animationDelay: '2.3s'}}></circle>
<circle className="x9-sci-breath-p" cx="221" cy="64" r="1.4" style={{animationDelay: '3.2s'}}></circle>
<circle className="x9-sci-breath-p" cx="218" cy="60" r="1.2" style={{animationDelay: '3.8s'}}></circle>
</g>
{/* 02 Odor 气味粒子（躯干两侧） */}
<g>
<circle className="x9-sci-odor-p" cx="140" cy="226" r="2.1" style={{animationDelay: '.4s'}}></circle>
<circle className="x9-sci-odor-p" cx="135" cy="240" r="1.8" style={{animationDelay: '1.8s'}}></circle>
<circle className="x9-sci-odor-p" cx="143" cy="248" r="1.5" style={{animationDelay: '3.1s'}}></circle>
<circle className="x9-sci-odor-p" cx="262" cy="230" r="1.9" style={{animationDelay: '.9s'}}></circle>
<circle className="x9-sci-odor-p" cx="266" cy="244" r="1.6" style={{animationDelay: '2.4s'}}></circle>
</g>
{/* 信号引导细线（仅微调起止点，适配新人体位置） */}
<path className="x9-sci-figline" d="M220,62 L262,76"></path>
<path className="x9-sci-figline" d="M152,394 L138,296"></path>
<path className="x9-sci-figline" d="M268,248 L254,178"></path>
<path className="x9-sci-figline" d="M168,362 L180,360"></path>
{/* 信号标签（文字/图标/顺序不变） */}
<g className="x9-sci-pill">
<rect height="36" rx="14" width="132" x="262" y="62"></rect>
<g className="x9-sci-pill-icon" transform="translate(277,73)">
<path d="M0 2h10a2.8 2.8 0 1 0-2.8-2.8"></path><path d="M0 8h14a2.8 2.8 0 1 1-2.8 2.8"></path>
</g>
<text className="t1" x="300" y="80">CO₂</text>
<text className="t2" x="300" y="93">(Breath)</text>
</g>
<g className="x9-sci-pill">
<rect height="36" rx="14" width="124" x="272" y="236"></rect>
<g className="x9-sci-pill-icon" transform="translate(287,247)">
<path d="M4 0a2 2 0 1 1 4 0v7.3a4.2 4.2 0 1 1-4 0z" transform="translate(-1,0)"></path><path d="M5 4v7"></path>
</g>
<text className="t1" x="310" y="254">Thermal</text>
<text className="t2" x="310" y="267">(Body Heat)</text>
</g>
<g className="x9-sci-pill">
<rect height="36" rx="14" width="156" x="8" y="344"></rect>
<g className="x9-sci-pill-icon" transform="translate(22,355)">
<path d="M0 7C3.5 2.8 8.5 2.8 12 7 8.5 11.2 3.5 11.2 0 7z"></path><circle cx="6" cy="7" r="2.2"></circle>
</g>
<text className="t1" x="40" y="361">Visual</text>
<text className="t2" x="40" y="374">(Contrast &amp; Silhouette)</text>
</g>
<g className="x9-sci-pill">
<rect height="36" rx="14" width="140" x="12" y="396"></rect>
<g className="x9-sci-pill-icon" transform="translate(26,407)">
<circle cx="2" cy="8" r="2.4"></circle><circle cx="10" cy="3" r="2"></circle><path d="M4.2 6.4L8 4.4"></path>
</g>
<text className="t1" x="44" y="413">Odor</text>
<text className="t2" x="44" y="426">(Chemical Cues)</text>
</g>
</svg>
<p className="x9-sci-visual-label">KEY HOST-SEEKING SIGNALS FOR MOSQUITOES</p>
</div>
<ol className="x9-sci-cues reveal">
<li className="x9-sci-cue">
<span className="x9-sci-num">01</span>
<span className="x9-sci-icon"><svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24"><circle cx="8" cy="14" r="2.6"></circle><circle cx="16.5" cy="9.5" r="2.2"></circle><path d="M10.3 12.9l4-1.8"></path><path d="M6.5 7.5c-1.2-1-1.2-2.4 0-3.4M11 6.6c-1.2-1-1.2-2.4 0-3.4"></path></svg></span>
<div className="x9-sci-cue-text">
<h3>CO₂ Detection</h3>
<p>Carbon dioxide helps mosquitoes detect potential hosts.</p>
</div>
</li>
<li className="x9-sci-cue">
<span className="x9-sci-num">02</span>
<span className="x9-sci-icon"><svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M4 8c2.5-1.8 5.5 1.8 8 0s5.5 1.8 8 0"></path><path d="M4 12.5c2.5-1.8 5.5 1.8 8 0s5.5 1.8 8 0"></path><path d="M4 17c2.5-1.8 5.5 1.8 8 0s5.5 1.8 8 0"></path></svg></span>
<div className="x9-sci-cue-text">
<h3>Odor Cues</h3>
<p>Chemical signals help guide host-seeking behavior.</p>
</div>
</li>
<li className="x9-sci-cue">
<span className="x9-sci-num">03</span>
<span className="x9-sci-icon"><svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M10 4a2 2 0 1 1 4 0v9.3a4.5 4.5 0 1 1-4 0z"></path><path d="M12 9v6"></path><circle cx="12" cy="17.2" fill="currentColor" r="1.4" stroke="none"></circle></svg></span>
<div className="x9-sci-cue-text">
<h3>Thermal Cues</h3>
<p>Warmth helps mosquitoes locate a host at close range.</p>
</div>
</li>
<li className="x9-sci-cue">
<span className="x9-sci-num">04</span>
<span className="x9-sci-icon"><svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12z"></path><circle cx="12" cy="12" r="3"></circle></svg></span>
<div className="x9-sci-cue-text">
<h3>Visual Cues</h3>
<p>Contrast and dark targets can influence mosquito approach.</p>
</div>
</li>
</ol>
</div>
</div>
</section>
{/* TECHNOLOGY & WORKING PRINCIPLE V4.1 — PART 02 */}
<section aria-labelledby="x9-eng-title" className="x9-engineering" id="x9-engineering">
<div className="container x9-eng-inner">
<header className="x9-eng-head reveal">
<p className="x9-eng-eyebrow">DIRECT AIR CAPTURE TECHNOLOGY</p>
<h2 className="x9-eng-title" id="x9-eng-title">A Different Way to Supply CO₂.</h2>
<p className="x9-eng-lead">Our Direct Air Capture technology captures CO₂ from ambient air, concentrates it, and releases it to attract mosquitoes.</p>
<p className="x9-eng-emphasis">No fuel to buy. No tanks to refill.</p>
</header>
<div className="x9-eng-steps reveal">
<div className="x9-eng-step">
<span className="x9-eng-step-num">01</span>
<h3>CAPTURE</h3>
<p>Collects CO₂ from ambient air.</p>
</div>
<div className="x9-eng-step">
<span className="x9-eng-step-num">02</span>
<h3>REGENERATE</h3>
<p>Uses controlled heating to release captured CO₂.</p>
</div>
<div className="x9-eng-step">
<span className="x9-eng-step-num">03</span>
<h3>RELEASE</h3>
<p>Delivers CO₂ as an attraction cue near the capture zone.</p>
</div>
</div>
</div>
</section>
{/* X9 BRAND FILM MODULE */}
<BrandFilmSection />
{/* CORE PRODUCT FEATURES V5.0 */}
<section aria-labelledby="x9-features-title" className="x9-features" id="x9-features">
<div className="container x9-features-inner">
<header className="x9-features-head reveal">
<p className="x9-features-eyebrow">THE X9 EXPERIENCE</p>
<h2 className="x9-features-title" id="x9-features-title">Engineered in Every Detail.</h2>
<p className="x9-features-sub">Discover the engineering, technology and purposeful design behind THANOSQUITO X9.</p>
</header>
<div className="x9-feature-list">
<div className="x9-feature reveal">
<div className="x9-feature-copy">
<p className="x9-feature-eyebrow">01 / INTELLIGENT ENGINEERING</p>
<h3 className="x9-feature-title">Designed with Purpose. Engineered with Precision.</h3>
<p className="x9-feature-desc">Every element of THANOSQUITO X9 is designed to support an integrated approach to outdoor mosquito control.</p>
<p className="x9-feature-desc">From its distinctive structure to its integrated control interface, X9 brings thoughtful engineering and purposeful design together in one system.</p>
</div>
<figure className="x9-feature-figure">
<div className="x9-feature-frame">
<img alt="THANOSQUITO X9 outdoor unit at night with purple attraction light and integrated control panel" decoding="async" height="1238" loading="lazy" src="/images/x9-night-environment.webp" width="2200"/>
</div>
</figure>
</div>
<div className="x9-feature x9-feature--segment x9-feature--flip reveal">
<div className="x9-feature-copy">
<p className="x9-feature-eyebrow">02 / THE SCIENCE INSIDE</p>
<h3 className="x9-feature-title">Technology Working Together.</h3>
<p className="x9-feature-desc">THANOSQUITO X9 combines its attraction system with an integrated airflow and capture mechanism.</p>
<p className="x9-feature-desc">Its engineering approach brings together host-inspired attraction cues and physical mosquito collection in one coordinated system.</p>
<p className="x9-feature-note">A closer look at the technology behind the artificial host.</p>
</div>
<figure className="x9-feature-figure">
<div className="x9-feature-frame">
<img alt="Conceptual visualization of the integrated THANOSQUITO X9 attraction and capture system at night" decoding="async" height="1238" loading="lazy" src="/images/x9-integrated-capture.webp" width="2200"/>
</div>
<figcaption className="x9-feature-cap">Conceptual visualization of the X9 system.</figcaption>
</figure>
</div>
<div className="x9-feature x9-feature--finale reveal">
<div className="x9-feature-copy">
<p className="x9-feature-eyebrow">03 / PREMIUM INDUSTRIAL DESIGN</p>
<h3 className="x9-feature-title">A Distinctive Form. A Purposeful Design.</h3>
<p className="x9-feature-desc">With its bold silhouette, refined proportions and distinctive visual identity, THANOSQUITO X9 brings a premium design language to outdoor mosquito control.</p>
<p className="x9-feature-desc">Its carefully considered exterior reflects an approach where engineering and aesthetics work together.</p>
</div>
<figure className="x9-feature-figure">
<div className="x9-feature-frame">
<img alt="THANOSQUITO X9 premium industrial design product visual in black and white" decoding="async" height="1080" loading="lazy" src="/images/x9-industrial-design.webp" width="1920"/>
</div>
</figure>
</div>
</div>
</div>
</section>
{/* APPLICATIONS V6.0 */}
<section aria-labelledby="x9-app-title" className="x9-applications" id="applications">
<div className="container x9-app-inner">
<header className="x9-app-head reveal">
<p className="x9-app-eyebrow">VERSATILE OUTDOOR APPLICATIONS</p>
<h2 className="x9-app-title" id="x9-app-title">Designed for the Spaces That Matter.</h2>
<div aria-label="Application category" className="x9-app-modes" role="tablist">
<button aria-selected="true" className="x9-app-mode is-active" data-app-mode="residential" role="tab" type="button">Residential</button>
<button aria-selected="false" className="x9-app-mode" data-app-mode="commercial" role="tab" type="button">Commercial</button>
</div>
</header>
<div className="x9-app-showcase reveal" data-active-mode="residential">
<div className="x9-app-intro">
<h3 className="x9-app-heading" data-app-heading="">Reclaim Your Outdoors.</h3>
<div className="x9-app-copy" data-app-copy="">
<p>Morning coffee on the patio. Afternoons by the pool. Dinner with friends.</p>
<p>X9 is designed to fit naturally into the places you spend time outdoors.</p>
</div>
</div>
<div className="x9-app-visual">
<img alt="THANOSQUITO X9 installed beside a modern residential garden and landscaped lawn" className="is-active" data-app-group="residential" data-app-shot="/images/x9-res-backyards-gardens.webp" decoding="async" height="468" loading="lazy" src="/images/x9-res-backyards-gardens.webp" width="1024"/>
<img alt="THANOSQUITO X9 on a sunlit stone patio beside outdoor lounge seating" data-app-group="residential" data-app-shot="/images/x9-res-patios-decks.webp" decoding="async" height="468" loading="lazy" src="/images/x9-res-patios-decks.webp" width="1024"/>
<img alt="THANOSQUITO X9 beside a modern residential pool and outdoor relaxation area" data-app-group="residential" data-app-shot="/images/x9-res-poolside-areas.webp" decoding="async" height="468" loading="lazy" src="/images/x9-res-poolside-areas.webp" width="1024"/>
<img alt="THANOSQUITO X9 complementing a residential outdoor dining area at sunset" data-app-group="residential" data-app-shot="/images/x9-res-outdoor-dining.webp" decoding="async" height="468" loading="lazy" src="/images/x9-res-outdoor-dining.webp" width="1024"/>
<img alt="THANOSQUITO X9 on a sunlit pale travertine terrace at a luxury resort infinity pool courtyard" data-app-group="commercial" data-app-shot="/images/x9-com-hotels-resorts.webp" decoding="async" height="756" loading="lazy" src="/images/x9-com-hotels-resorts.webp" width="1344"/>
<img alt="THANOSQUITO X9 on a limestone courtyard terrace at an upscale outdoor restaurant at twilight" data-app-group="commercial" data-app-shot="/images/x9-com-outdoor-dining.webp" decoding="async" height="756" loading="lazy" src="/images/x9-com-outdoor-dining.webp" width="1344"/>
<img alt="THANOSQUITO X9 on a limestone event promenade beside a manicured lawn and hospitality pavilion" data-app-group="commercial" data-app-shot="/images/x9-com-event-venues.webp" decoding="async" height="756" loading="lazy" src="/images/x9-com-event-venues.webp" width="1344"/>
<img alt="THANOSQUITO X9 on a modern architectural limestone plaza beside a dark-granite reflecting pool" data-app-group="commercial" data-app-shot="/images/x9-com-landscapes.webp" decoding="async" height="756" loading="lazy" src="/images/x9-com-landscapes.webp" width="1344"/>
</div>
<div aria-label="Outdoor scenes" className="x9-app-scenes" role="tablist">
<button aria-selected="true" className="x9-app-scene is-active" data-app-scene="0" role="tab" type="button">
<span className="x9-app-scene-num">01</span>
<span className="x9-app-scene-label">Backyards &amp; Gardens</span>
</button>
<button aria-selected="false" className="x9-app-scene" data-app-scene="1" role="tab" type="button">
<span className="x9-app-scene-num">02</span>
<span className="x9-app-scene-label">Patios &amp; Decks</span>
</button>
<button aria-selected="false" className="x9-app-scene" data-app-scene="2" role="tab" type="button">
<span className="x9-app-scene-num">03</span>
<span className="x9-app-scene-label">Poolside Areas</span>
</button>
<button aria-selected="false" className="x9-app-scene" data-app-scene="3" role="tab" type="button">
<span className="x9-app-scene-num">04</span>
<span className="x9-app-scene-label">Outdoor Dining</span>
</button>
</div>
<div className="x9-app-foot">
<div className="x9-app-coverage" data-app-coverage="">
<p className="x9-app-coverage-val" data-app-coverage-val="">Approx. 8,000 sq. ft. (750 m²)</p>
<p className="x9-app-coverage-label" data-app-coverage-label="">Rated Coverage Area</p>
</div>
<a className="btn btn-primary x9-app-cta" data-app-cta="" href="/products/#order-x9">Shop X9</a>
</div>
</div>
</div>
</section>
{/* THE X9 EXPERIENCE V1.1 */}
<section aria-labelledby="x9-exp-title" className="x9-exp" id="early-experiences">
<div className="x9-exp-inner">
<header className="x9-exp-head reveal">
<p className="x9-exp-eyebrow" data-exp-eyebrow="">THE X9 EXPERIENCE</p>
<h2 className="x9-exp-title" data-exp-title="" id="x9-exp-title">Experience the Difference.</h2>
<p className="x9-exp-desc" data-exp-desc="">A different approach to mosquito control, designed around everyday outdoor living.</p>
</header>
<div className="x9-exp-grid">
<article className="x9-exp-card reveal">
<div className="x9-exp-card-top">
<span className="x9-exp-num">01</span>
</div>
<h3 className="x9-exp-card-title" data-exp-card-title="0">Mosquito Capture</h3>
<p className="x9-exp-card-body" data-exp-card-body="0">See what X9 captures. The collection chamber makes it easy to check captured mosquitoes and observe the system in action.</p>
</article>
<article className="x9-exp-card reveal">
<div className="x9-exp-card-top">
<span className="x9-exp-num">02</span>
</div>
<h3 className="x9-exp-card-title" data-exp-card-title="1">Setup &amp; Everyday Use</h3>
<p className="x9-exp-card-body" data-exp-card-body="1">From initial setup to everyday operation, X9 is designed to fit naturally into your outdoor routine, with intuitive controls and straightforward maintenance.</p>
</article>
<article className="x9-exp-card reveal">
<div className="x9-exp-card-top">
<span className="x9-exp-num">03</span>
</div>
<h3 className="x9-exp-card-title" data-exp-card-title="2">Life Without Gas Tanks</h3>
<p className="x9-exp-card-body" data-exp-card-body="2">No external gas tanks to purchase, store, or replace. An integrated CO₂ supply simplifies everyday operation.</p>
</article>
</div>
</div>
</section>
{/* INTERACTIVE PRODUCT EXPLORER V7.1 */}
<section aria-labelledby="x9-v7-title" className="x9-v7" id="x9-explorer">
<div className="x9-v7-inner">
<header className="x9-v7-head reveal">
<p className="x9-v7-eyebrow">PRODUCT EXPLORER</p>
<h2 className="x9-v7-title" id="x9-v7-title">Explore X9 Up Close.</h2>
<p className="x9-v7-sub">Select a feature to see how X9 works in everyday use.</p>
</header>
<div className="x9-v7-stage">
<nav aria-label="X9 product features" className="x9-v7-nav">
<button aria-pressed="true" className="x9-v7-nav-item is-active" data-feature="1" type="button">
<span className="x9-v7-nav-num">01</span>
<span className="x9-v7-nav-text">
<span className="x9-v7-nav-name">Setup &amp; Controls</span>
<span className="x9-v7-nav-desc">Three simple steps to get started.</span>
</span>
</button>
<button aria-pressed="false" className="x9-v7-nav-item" data-feature="2" type="button">
<span className="x9-v7-nav-num">02</span>
<span className="x9-v7-nav-text">
<span className="x9-v7-nav-name">Automatic Operation</span>
<span className="x9-v7-nav-desc">Set it up and let it run.</span>
</span>
</button>
<button aria-pressed="false" className="x9-v7-nav-item" data-feature="3" type="button">
<span className="x9-v7-nav-num">03</span>
<span className="x9-v7-nav-text">
<span className="x9-v7-nav-name">Easy Maintenance</span>
<span className="x9-v7-nav-desc">Washable container. Replaceable consumables.</span>
</span>
</button>
</nav>
<div className="x9-v7-product">
<div aria-hidden="true" className="x9-v7-product-glow"></div>
<div className="x9-v7-product-frame">
<img alt="THANOSQUITO X9 full black product render, front view with purple capture light" className="x9-v7-product-img" decoding="async" height="1245" loading="lazy" src="/images/x9-black-product.webp" width="560"/>
<svg aria-hidden="true" className="x9-v7-leaders" preserveAspectRatio="none" viewBox="0 0 841 1870">
<line stroke="rgba(92,229,206,.55)" strokeLinecap="round" strokeWidth="2" vectorEffect="non-scaling-stroke" x1="639" x2="437" y1="84" y2="45"></line>
<circle cx="437" cy="45" fill="rgba(92,229,206,.65)" r="4"></circle>
<line stroke="rgba(92,229,206,.55)" strokeLinecap="round" strokeWidth="2" vectorEffect="non-scaling-stroke" x1="93" x2="225" y1="243" y2="265"></line>
<circle cx="225" cy="265" fill="rgba(92,229,206,.65)" r="4"></circle>
</svg>
<button aria-label="Show feature 1" aria-pressed="true" className="x9-v7-hotspot is-active" data-feature="1" style={{ "--x": "76%", "--y": "4.5%" } as CSSProperties} type="button">
<span className="x9-v7-hotspot-dot">01</span>
</button>
<button aria-label="Show feature 2" aria-pressed="false" className="x9-v7-hotspot" data-feature="2" style={{ "--x": "80%", "--y": "89%" } as CSSProperties} type="button">
<span className="x9-v7-hotspot-dot">02</span>
</button>
<button aria-label="Show feature 3" aria-pressed="false" className="x9-v7-hotspot" data-feature="3" style={{ "--x": "11%", "--y": "13%" } as CSSProperties} type="button">
<span className="x9-v7-hotspot-dot">03</span>
</button>
</div>
</div>
<aside className="x9-v7-detail">
<p aria-live="polite" className="x9-v7-detail-num">01 — Setup &amp; Controls</p>
<div className="x9-v7-detail-media">
<img alt="Close-up of the THANOSQUITO X9 integrated display and four-button control panel on the top face" className="is-active" data-shot="1" decoding="async" height="1004" loading="lazy" src="/images/x9-control-panel.webp" width="1000"/>
<img alt="THANOSQUITO X9 integrated CO2 supply system three-stage schematic" data-shot="2" decoding="async" height="900" loading="lazy" src="/images/x9-co2-supply-system.webp" width="1600"/>
<img alt="THANOSQUITO X9 removable and washable mosquito catch container" data-shot="3" decoding="async" height="768" loading="lazy" src="/images/x9-removable-catch-container.webp" width="1024"/>
</div>
<p className="x9-v7-detail-cap" data-cap="2" hidden>CO₂ CAPTURE &amp; RELEASE</p>
<h3 className="x9-v7-detail-title">Easy to Set Up. Easy to Use.</h3>
<p className="x9-v7-detail-desc">Insert the lure, plug in X9, and select LOOP mode. Use the built-in display to check the current mode, cycle progress, and module replacement reminders.</p>
<p className="x9-v7-detail-process" hidden>Approx. 2 kWh per day.</p>
</aside>
</div>
</div>
</section>
{/* BRING X9 HOME — C-END CONVERSION MODULE V1.0 */}
<section aria-labelledby="x9-shop-title" className="x9-shop" id="bring-x9-home">
<div className="x9-shop-inner">
<div className="x9-shop-grid">
<div className="x9-shop-media reveal">
<img alt="THANOSQUITO X9 outdoor mosquito control system in Dark Gray finish" className="x9-shop-img" decoding="async" height={1870} loading="lazy" src="/images/x9-hero-product.webp" width={841}/>
</div>
<div className="x9-shop-copy reveal">
<p className="x9-shop-eyebrow" data-shop-eyebrow="">THANOSQUITO X9</p>
<h2 className="x9-shop-title" data-shop-title="" id="x9-shop-title">Bring X9 Home.</h2>
<p className="x9-shop-desc" data-shop-desc="">A new approach to outdoor mosquito trapping. Built around mosquito science and designed for the way you live outdoors.</p>
<ul className="x9-shop-highlights">
<li data-shop-highlight="0">Biomimetic Attraction</li>
<li data-shop-highlight="1">Integrated CO₂ Supply</li>
<li data-shop-highlight="2">Automatic Operation</li>
</ul>
<a className="btn btn-primary x9-shop-cta" data-shop-cta="" href="/products/#order-x9">Shop X9</a>
</div>
</div>
</div>
</section>
{/* MODULE 08 — TECHNOLOGY MEETS BUSINESS OPPORTUNITY V8.0 */}
<section aria-labelledby="tx9-v8-title" className="tx9-v8" id="business">
<div className="tx9-v8-inner">
<header className="tx9-v8-head reveal">
<p className="tx9-v8-eyebrow">GLOBAL BUSINESS OPPORTUNITIES</p>
<h2 className="tx9-v8-title" id="tx9-v8-title">Technology Meets Business Opportunity.</h2>
<p className="tx9-v8-sub">Discover how THANOSQUITO X9 can complement professional solutions and international distribution channels.</p>
</header>
<div className="tx9-v8-grid">
<article className="tx9-v8-card reveal">
<div className="tx9-v8-top">
<span className="tx9-v8-icon"><svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"></circle><path d="M3.5 12h17"></path><path d="M12 3.5c2.4 2.3 3.6 5.2 3.6 8.5s-1.2 6.2-3.6 8.5c-2.4-2.3-3.6-5.2-3.6-8.5s1.2-6.2 3.6-8.5z"></path></svg></span>
<span className="tx9-v8-num">01</span>
</div>
<h3>Distribution &amp; Import</h3>
<p>Expand your portfolio with a differentiated mosquito-control solution designed for international market opportunities.</p>
</article>
<article className="tx9-v8-card reveal">
<div className="tx9-v8-top">
<span className="tx9-v8-icon"><svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M12 3l7 2.8v5.4c0 4.3-2.9 7.4-7 9.3-4.1-1.9-7-5-7-9.3V5.8z"></path><path d="M9 11.8l2.1 2.1 3.9-4"></path></svg></span>
<span className="tx9-v8-num">02</span>
</div>
<h3>Pest Control Professionals</h3>
<p>Explore technology-led mosquito control as a potential addition to professional pest management services.</p>
</article>
<article className="tx9-v8-card reveal">
<div className="tx9-v8-top">
<span className="tx9-v8-icon"><svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M4 21V5.5A1.5 1.5 0 0 1 5.5 4h7A1.5 1.5 0 0 1 14 5.5V21"></path><path d="M14 9h4.5A1.5 1.5 0 0 1 20 10.5V21"></path><path d="M3 21h18"></path><path d="M7.5 8h3M7.5 11.5h3M7.5 15h3M16.5 13h1.6M16.5 16.5h1.6"></path></svg></span>
<span className="tx9-v8-num">03</span>
</div>
<h3>Commercial Environments</h3>
<p>Discover how THANOSQUITO X9 could fit into mosquito-control planning for managed outdoor and commercial spaces.</p>
</article>
<article className="tx9-v8-card reveal">
<div className="tx9-v8-top">
<span className="tx9-v8-icon"><svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M3 11.5l4.2-4.2a1.8 1.8 0 0 1 2.6 0l1.2 1.2M3 11.5V17a2 2 0 0 0 2 2h5.5"></path><path d="M9.5 19.5l9.3-9.3a1.8 1.8 0 0 0-2.6-2.6l-4.4 4.4"></path><path d="M14 15l2.3 2.3a1.8 1.8 0 0 0 2.6 0l1.6-1.6"></path></svg></span>
<span className="tx9-v8-num">04</span>
</div>
<h3>Strategic Partnerships</h3>
<p>Connect with THANOSQUITO to explore distribution, market development, and long-term collaboration opportunities.</p>
</article>
</div>
<div className="tx9-v8-cta reveal">
<a className="tx9-v8-cta-link" href="/distributors/">
            Explore Partnership Opportunities
            <svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M7 17L17 7"></path><path d="M9 7h8v8"></path></svg>
</a>
</div>
</div>
</section>
{/* MODULE 09 — BRAND PHILOSOPHY & STORY V9.0D */}
<section aria-labelledby="tx9-m09-title" className="tx9-m09" id="thanosquito-module-09">
<div className="tx9-m09-inner">
<header className="tx9-m09-head tx9-m09-reveal">
<p className="tx9-m09-eyebrow">OUR PHILOSOPHY</p>
<h2 className="tx9-m09-title" id="tx9-m09-title">Think Like a Mosquito.</h2>
<p className="tx9-m09-sub">Rethinking mosquito trapping from the world mosquitoes perceive.</p>
</header>
<div className="tx9-m09-story">
<div className="tx9-m09-text tx9-m09-reveal">
<p>Mosquitoes don’t find their hosts by chance. They respond to a combination of sensory cues — from carbon dioxide and warmth to scent and visual contrast.</p>
<p>At THANOSQUITO, this understanding shapes the way we approach mosquito control. Rather than simply building another trap, we begin by studying how mosquitoes detect and approach a potential host.</p>
<p>This thinking inspired THANOSQUITO X9 — an integrated mosquito-trapping system designed around host-inspired attraction signals, engineered CO₂ delivery, and physical capture.</p>
<div className="tx9-m09-host">
<p className="tx9-m09-host-kicker">We call this approach</p>
<p className="tx9-m09-host-line">The Artificial Host.</p>
</div>
</div>
<figure className="tx9-m09-figure tx9-m09-reveal">
<img alt="THANOSQUITO X9 black tower product in a dark outdoor environment, full product view" decoding="async" height="1350" loading="lazy" src="/images/x9-product-introduction.webp" width="2400"/>
<figcaption className="tx9-m09-figure-cap">THANOSQUITO X9 — The Artificial Host</figcaption>
</figure>
</div>
<p className="tx9-m09-sig tx9-m09-reveal">
<span className="tx9-m09-sig-brand">THANOSQUITO</span><span className="tx9-m09-sig-sep">—</span><span className="tx9-m09-sig-accent">THINK LIKE A MOSQUITO.</span>
</p>
</div>
</section>
{/* MODULE 10 — GLOBAL PARTNERSHIP CTA V10.1 */}
<section aria-labelledby="m10-title" className="m10" id="thanosquito-module-10">
<div className="m10-inner">
<p className="m10-eyebrow" data-m10-eyebrow="">GLOBAL PARTNERSHIPS</p>
<h2 className="m10-title" data-m10-title="" id="m10-title">Bring THANOSQUITO to Your Market.</h2>
<p className="m10-desc" data-m10-desc="">We&apos;re seeking distribution and retail partners to bring X9 to new markets.</p>
<div className="m10-actions">
<a className="m10-btn m10-btn-primary" data-m10-cta="" href="/distributors/">Explore Partnerships</a>
</div>
</div>
</section>
</main>
</LocalizedTree>
  );
}
