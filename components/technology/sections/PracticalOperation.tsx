export default function PracticalOperation() {
  return (
    <section aria-labelledby="t06-title" className="tx9-ops tx9-section" id="operation">
      <div className="tx9-inner">
        <div className="tx9-head-center">
          <p className="tx9-eyebrow">ENGINEERED FOR EVERYDAY USE</p>
          <h2 className="tx9-title" id="t06-title">Designed for Practical Operation.</h2>
          <p className="tx9-lead">Beyond attraction and capture, THANOSQUITO X9 is designed with accessible servicing, replaceable components, and an outdoor-ready enclosure.</p>
        </div>
        <div className="tx9-ops-grid">
          <article className="tx9-op">
            <div className="tx9-frame">
              <img alt="THANOSQUITO X9 with open access for the removable collection chamber" height={842} src="/assets/images/x9-collection-chamber.webp" width={1300} />
            </div>
            <h3>Removable Collection Chamber</h3>
            <p>Designed for convenient access during routine cleaning and mosquito disposal.</p>
          </article>
          <article className="tx9-op">
            <div className="tx9-frame">
              <img alt="Replaceable CO2 capture module of THANOSQUITO X9" height={1043} src="/assets/images/x9-co2-capture-module.webp" style={{objectPosition: 'center 42%'}} width={1200} />
            </div>
            <h3>Replaceable CO₂ Capture Module</h3>
            <p>Designed for periodic replacement as part of scheduled maintenance.</p>
          </article>
          <article className="tx9-op">
            <div className="tx9-frame">
              <img alt="THANOSQUITO X9 operating in an outdoor park environment" height={877} src="/assets/images/x9-outdoor-park.webp" width={1600} />
            </div>
            <h3>Outdoor-Ready Design</h3>
            <p>An IPX4-rated enclosure with a distinctive tower profile.</p>
          </article>
        </div>
        <div className="tx9-specs">
          <div className="tx9-specs-head">
            <h3>Technical Specifications</h3>
            <p>Values as stated in the THANOSQUITO X9 product documentation.</p>
          </div>
          <dl className="tx9-spec-table">
            <div className="tx9-spec-cell"><dt data-tech-energy-label="">Daily Energy Use</dt><dd data-tech-energy-val="">Approx. 2 kWh/day</dd></div>
            <div className="tx9-spec-cell"><dt>Rated Voltage</dt><dd>48 V</dd></div>
            <div className="tx9-spec-cell"><dt>Water Resistance</dt><dd>IPX4</dd></div>
            <div className="tx9-spec-cell"><dt>Net Weight</dt><dd>23 kg</dd></div>
            <div className="tx9-spec-cell"><dt>Dimensions</dt><dd>300 × 300 × 868 mm</dd></div>
            <div className="tx9-spec-cell"><dt>External Gas Supply</dt><dd>Not Required</dd></div>
          </dl>
          <p className="tx9-ops-note"><span className="tx9-ops-note-label">Maintenance Note</span>The CO₂ capture module is designed for periodic replacement. Follow the manufacturer’s maintenance guidance for the recommended replacement interval.</p>
        </div>
      </div>
    </section>
  );
}
