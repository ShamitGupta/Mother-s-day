export function MysteryPhotoRound({
  content,
  revealed,
  selectedOption,
  onSelect,
  feedback,
  onContinue,
}) {
  return (
    <section className="panel round-panel">
      <div className="section-heading">
        <p className="eyebrow">Round One</p>
        <h2>{content.title}</h2>
        <p>{content.prompt}</p>
      </div>

      <div className="mystery-photo">
        <img
          src={revealed ? content.afterImage : content.beforeImage}
          alt={revealed ? content.caption : "Family memory waiting to be revealed"}
          className={revealed ? "is-clear" : "is-blurred"}
        />
        {revealed ? <p className="memory-caption">{content.caption}</p> : null}
      </div>

      <div className="answer-stack">
        {content.options.map((option) => {
          const isSelected = option === selectedOption;
          return (
            <button
              key={option}
              type="button"
              className={`answer-button ${isSelected ? "is-selected" : ""}`}
              onClick={() => onSelect(option)}
            >
              {option}
            </button>
          );
        })}
      </div>

      {feedback ? (
        <div className={`feedback-card ${feedback.type === "success" ? "is-success" : "is-error"}`}>
          <p>{feedback.message}</p>
        </div>
      ) : null}

      <div className="action-row">
        <button
          type="button"
          className="primary-button"
          onClick={onContinue}
          disabled={!revealed}
        >
          {content.continueLabel}
        </button>
      </div>
    </section>
  );
}
