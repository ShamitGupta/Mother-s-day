export function TimelineRound({
  content,
  assignments,
  selectedYear,
  onSelectYear,
  onAssignYear,
  feedback,
  isComplete,
  onSubmit,
  onContinue,
}) {
  return (
    <section className="panel round-panel">
      <div className="section-heading">
        <p className="eyebrow">Round Three</p>
        <h2>{content.title}</h2>
        <p>{content.prompt}</p>
      </div>

      <div className="timeline-year-pool">
        {content.years.map((year) => {
          const isSelected = selectedYear === year;
          const assignedCount = Object.values(assignments).filter((value) => value === year).length;

          return (
            <button
              key={year}
              type="button"
              className={`year-token ${isSelected ? "is-selected" : ""}`}
              onClick={() => onSelectYear(year)}
            >
              {year}
              <small>{assignedCount ? "Assigned" : "Tap to pick"}</small>
            </button>
          );
        })}
      </div>

      <div className="timeline-grid">
        {content.photos.map((photo) => (
          <button
            key={photo.id}
            type="button"
            className={`timeline-card ${assignments[photo.id] ? "has-year" : ""}`}
            onClick={() => onAssignYear(photo.id)}
          >
            <img src={photo.image} alt={photo.label} />
            <div className="timeline-card__body">
              <p>{photo.label}</p>
              <span>{assignments[photo.id] || "Tap a year, then tap here"}</span>
            </div>
          </button>
        ))}
      </div>

      {feedback ? (
        <div className={`feedback-card ${feedback.type === "success" ? "is-success" : "is-error"}`}>
          <p>{feedback.message}</p>
        </div>
      ) : null}

      <div className="action-row action-row--split">
        <button type="button" className="secondary-button" onClick={onSubmit}>
          {content.submitLabel}
        </button>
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
