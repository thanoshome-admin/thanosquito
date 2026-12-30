export default function Co2Supply() {
  return (
    <section aria-labelledby="t02-title" className="tx9-co2 tx9-section" id="co2-supply">
      <div className="tx9-inner">
        <div className="tx9-head-center">
          <p className="tx9-eyebrow">INTEGRATED CO₂ SUPPLY</p>
          <h2 className="tx9-title" id="t02-title">CO₂ Attraction. Without External Gas Cylinders.</h2>
          <p className="tx9-lead">Conventional gas-supplied mosquito traps rely on an external source of CO₂ or propane. THANOSQUITO X9 takes a different approach, capturing CO₂ from ambient air and releasing it as an attraction cue.</p>
        </div>
        <div className="tx9-compare">
          <article className="tx9-compare-card">
            <span className="tx9-compare-tag">Conventional</span>
            <h3>CONVENTIONAL PROPANE-POWERED TRAPS</h3>
            <p>Requires an external propane tank and regular refills.</p>
            <figure className="tx9-compare-fig tx9-compare-fig--conventional">
              <div className="tx9-compare-stage tx9-compare-stage--conventional">
                <img alt="Conventional gas-supplied mosquito trap with an external gas cylinder." height={1024} src="/assets/images/conventional-gas-supplied-mosquito-trap.webp" width={819} />
              </div>
              <figcaption className="tx9-compare-note">Illustrative representation of a conventional propane-powered mosquito trap.</figcaption>
            </figure>
          </article>
          <article className="tx9-compare-card is-x9">
            <span className="tx9-compare-tag">THANOSQUITO X9</span>
            <h3>THANOSQUITO X9</h3>
            <p>Integrated ambient-air CO₂ capture.</p>
            <figure className="tx9-compare-fig">
              <div className="tx9-compare-stage">
                <img alt="THANOSQUITO X9 tower unit" height={1024} src="/assets/images/x9-tower-unit-dark-gray.webp" width={460} />
              </div>
            </figure>
            <div aria-label="Simplified diagram: CO2 from ambient air is captured on site and released near the capture zone. No external gas cylinder is required." className="tx9-airflow" role="img">
              <div className="tx9-airflow-row">
                <span className="tx9-airflow-chip">Ambient air · CO₂</span>
                <svg aria-hidden="true" className="tx9-airflow-arrow" viewBox="0 0 26 12"><path d="M1 6h19m0 0-4.5-4.5M20 6l-4.5 4.5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" /></svg>
                <span className="tx9-airflow-chip is-strong">Captured on site</span>
                <svg aria-hidden="true" className="tx9-airflow-arrow" viewBox="0 0 26 12"><path d="M1 6h19m0 0-4.5-4.5M20 6l-4.5 4.5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" /></svg>
                <span className="tx9-airflow-chip">Released near the capture zone</span>
              </div>
              <p className="tx9-airflow-note">Uses CO₂ from ambient air — no external gas cylinder.</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
