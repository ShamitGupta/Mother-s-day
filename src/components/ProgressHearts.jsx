export function ProgressHearts({ completedCount, total, currentLabel }) {
  return (
    <div className="progress-hearts" aria-label={`Progress: ${completedCount} of ${total} rounds complete`}>
      <div className="progress-hearts__icons" aria-hidden="true">
        {Array.from({ length: total }, (_, index) => (
          <span key={index} className={index < completedCount ? "is-filled" : ""}>
            ♥
          </span>
        ))}
      </div>
      <p>{currentLabel}</p>
    </div>
  );
}
