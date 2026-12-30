export default function HostAttraction() {
  return (
    <section aria-labelledby="t03-title" className="tx9-signals tx9-section" id="attraction">
      <div className="tx9-inner">
        <div className="tx9-head-center">
          <p className="tx9-eyebrow">HOST-INSPIRED ATTRACTION</p>
          <h2 className="tx9-title" id="t03-title">Inspired by How Mosquitoes Find Their Hosts.</h2>
          <p className="tx9-lead">Mosquitoes use multiple sensory cues to locate potential hosts. X9 brings four host-inspired attraction signals together in one integrated system.</p>
        </div>
        <div className="tx9-signals-grid">
          <div className="tx9-signal-stack">
            <article className="tx9-signal">
              <span aria-hidden="true" className="tx9-signal-link" />
              <div className="tx9-signal-body">
                <span className="tx9-signal-num">01</span>
                <h3>CO₂ Release</h3>
                <p>A cue associated with human breathing.</p>
              </div>
            </article>
            <article className="tx9-signal">
              <span aria-hidden="true" className="tx9-signal-link" />
              <div className="tx9-signal-body">
                <span className="tx9-signal-num">02</span>
                <h3>Thermal Cues</h3>
                <p>Warmth associated with a potential host.</p>
              </div>
            </article>
          </div>
          <figure className="tx9-signals-center">
            <div className="tx9-frame">
              <img alt="Scientific visualization of a human host profile with a mosquito approaching, illustrating host-seeking cues" height={1200} src="/assets/images/host-attraction-visualization.webp" width={900} />
            </div>
            <figcaption className="tx9-cap">THANOSQUITO X9 — four signals, one integrated attraction</figcaption>
          </figure>
          <div className="tx9-signal-stack">
            <article className="tx9-signal">
              <span aria-hidden="true" className="tx9-signal-link" />
              <div className="tx9-signal-body">
                <span className="tx9-signal-num">03</span>
                <h3>Odor Cues</h3>
                <p>Scent signals associated with potential hosts.</p>
              </div>
            </article>
            <article className="tx9-signal">
              <span aria-hidden="true" className="tx9-signal-link" />
              <div className="tx9-signal-body">
                <span className="tx9-signal-num">04</span>
                <h3>Visual Cues</h3>
                <p>Dark target and UV light.</p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
