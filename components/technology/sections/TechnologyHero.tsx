export default function TechnologyHero() {
  return (
    <>
      <section aria-labelledby="txh-title" className="txh-section" id="top">
        <div className="txh-inner">
          <div className="txh-grid">
            <div className="txh-copy">
              <p className="txh-eyebrow">TECHNOLOGY / THANOSQUITO X9</p>
              <h1 className="txh-title" id="txh-title">The Engineering Behind the Artificial Host.</h1>
              <p className="txh-desc">Explore how THANOSQUITO X9 integrates CO₂ capture and release, host-inspired attraction cues, and fan-powered mosquito collection into one coordinated system.</p>
            </div>
            <div aria-label="Mosquito with host-seeking signal visualization and technology callouts" className="txh-visual">
              <div className="txh-product">
                <img alt="Mosquito with glowing host-seeking signal trails in teal, orange and blue" className="txh-product-img txh-img-wide" height={941} src="/assets/images/hero-mosquito-signals.webp" width={1672} />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section aria-label="Core technology overview" className="txh-overview">
        <div className="txh-overview-inner">
          <div className="txh-band">
            <div className="txh-band-item">
              <span className="txh-anno-num">01</span>
              <div><p className="txh-anno-title">CO₂ SYSTEM</p><p className="txh-anno-text">Captures and releases CO₂ as an attraction cue.</p></div>
            </div>
            <div className="txh-band-item">
              <span className="txh-anno-num">02</span>
              <div><p className="txh-anno-title">ATTRACTION CUES</p><p className="txh-anno-text">Combines host-inspired attraction signals.</p></div>
            </div>
            <div className="txh-band-item">
              <span className="txh-anno-num">03</span>
              <div><p className="txh-anno-title">CAPTURE MECHANISM</p><p className="txh-anno-text">Fan-powered intake and mosquito collection.</p></div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
