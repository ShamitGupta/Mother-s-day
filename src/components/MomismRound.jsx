export function MomismRound({
  content,
  selectedChoice,
  onChoose,
  isComplete,
  feedback,
  onContinue,
}) {
  return (
    <section className="panel round-panel">
      <div className="section-heading">
        <p className="eyebrow">Round Two</p>
        <h2>{content.title}</h2>
        <p>{content.prompt}</p>
      </div>

      <div className="quote-card">
        <span className="quote-mark">"</span>
        <p className="quote-card__line">
          {content.quoteLead} <span className="blank-chip">{selectedChoice || "__________"}</span>
        </p>
      </div>

      <div className="choice-grid">
        {content.choices.map((choice) => {
          const isSelected = choice === selectedChoice;
          return (
            <button
              key={choice}
              type="button"
              className={`choice-chip ${isSelected ? "is-selected" : ""}`}
              onClick={() => onChoose(choice)}
            >
              {choice}
            </button>
          );
        })}
      </div>

      {feedback ? (
        <div className={`feedback-card ${feedback.type === "success" ? "is-success" : "is-error"}`}>
          <p>{feedback.message}</p>
          {feedback.type === "success" ? (
            <div className="trophy-burst" aria-hidden="true">
              <div className="trophy-burst__cup">🏆</div>
              <span>{content.trophyTitle}</span>
            </div>
          ) : null}
        </div>
      ) : null}

      <div className="action-row">
        <button
          type="button"
          className="primary-button"
          onClick={onContinue}
          disabled={!isComplete}
        >
          {content.continueLabel}
        </button>
      </div>
    </section>
  );
}
