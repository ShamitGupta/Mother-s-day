export function LandingHero({ content, onStart, isStarting }) {
  return (
    <section className={`landing ${isStarting ? "is-starting" : ""}`}>
      <div className="landing__backdrop">
        <img src={content.backgroundImage} alt="Mother's Day portrait placeholder" />
      </div>

      <div className="landing__curtains" aria-hidden="true">
        <span />
        <span />
      </div>

      <div className="landing__overlay">
        <p className="eyebrow">{content.eyebrow}</p>
        <h1>{content.title}</h1>
        <p className="landing__subtitle">{content.subtitle}</p>
        <button type="button" className="primary-button primary-button--hero" onClick={onStart}>
          {content.ctaLabel}
        </button>
        <p className="support-copy">{content.helperText}</p>
      </div>
    </section>
  );
}
