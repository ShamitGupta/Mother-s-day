export function AudioToggle({
  isMuted,
  isPlaying,
  onToggleMute,
  trackLabel,
  audioStatus,
}) {
  return (
    <button
      type="button"
      className="audio-toggle"
      onClick={onToggleMute}
      aria-pressed={isMuted}
      aria-label={isMuted ? `Unmute ${trackLabel}` : `Mute ${trackLabel}`}
    >
      <span className="audio-toggle__icon" aria-hidden="true">
        {isMuted ? "♫" : "♪"}
      </span>
      <span className="audio-toggle__meta">
        <strong>{isPlaying && !isMuted ? "Music on" : "Music off"}</strong>
        <small>{audioStatus || trackLabel}</small>
      </span>
    </button>
  );
}
