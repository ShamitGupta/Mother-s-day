export function FinaleReveal({
  content,
  isOpened,
  onOpen,
  onRestart,
  hasVideo,
}) {
  return (
    <section className="panel finale">
      <div className="section-heading">
        <p className="eyebrow">Grand Finale</p>
        <h2>{content.title}</h2>
        <p>{content.subtitle}</p>
      </div>

      <div className={`gift-stage ${isOpened ? "is-open" : ""}`}>
        {!isOpened ? (
          <button type="button" className="gift-box" onClick={onOpen}>
            <span className="gift-box__lid" />
            <span className="gift-box__body" />
            <span className="gift-box__label">{content.giftLabel}</span>
          </button>
        ) : (
          <div className="video-reveal">
            <div className="video-card">
              <div className="video-card__header">
                <p className="eyebrow">For Maa</p>
                <h3>{content.video.title}</h3>
              </div>

              {hasVideo ? (
                content.video.type === "youtube" ? (
                  <div className="video-embed-frame">
                    <iframe
                      className="finale-video"
                      src={content.video.embedUrl}
                      title={content.video.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                    />
                  </div>
                ) : null
              ) : (
                <div className="video-fallback">
                  <p>{content.video.fallback}</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="action-row">
        {isOpened ? (
          <>
            <button type="button" className="primary-button" onClick={onRestart}>
              {content.restartLabel}
            </button>
            <p className="support-copy">One more replay, one more little celebration.</p>
          </>
        ) : (
          <p className="support-copy">{content.prompt}</p>
        )}
      </div>
    </section>
  );
}
