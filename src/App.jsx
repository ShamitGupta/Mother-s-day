import { useEffect, useMemo, useRef, useState } from "react";
import confetti from "canvas-confetti";
import { AudioToggle } from "./components/AudioToggle";
import { FinaleReveal } from "./components/FinaleReveal";
import { LandingHero } from "./components/LandingHero";
import { MomismRound } from "./components/MomismRound";
import { MysteryPhotoRound } from "./components/MysteryPhotoRound";
import { ProgressHearts } from "./components/ProgressHearts";
import { RoundShell } from "./components/RoundShell";
import { TimelineRound } from "./components/TimelineRound";
import { momQuestContent } from "./data/momQuestContent";

const roundPhases = ["roundA", "roundB", "roundC"];

function App() {
  const audioRef = useRef(null);
  const [phase, setPhase] = useState("landing");
  const [isStarting, setIsStarting] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioStatus, setAudioStatus] = useState("Waiting for your entrance");

  const [roundASelection, setRoundASelection] = useState("");
  const [roundARevealed, setRoundARevealed] = useState(false);
  const [roundAFeedback, setRoundAFeedback] = useState(null);

  const [roundBSelection, setRoundBSelection] = useState("");
  const [roundBComplete, setRoundBComplete] = useState(false);
  const [roundBFeedback, setRoundBFeedback] = useState(null);

  const [selectedYear, setSelectedYear] = useState("");
  const [timelineAssignments, setTimelineAssignments] = useState({});
  const [roundCComplete, setRoundCComplete] = useState(false);
  const [roundCFeedback, setRoundCFeedback] = useState(null);

  const [giftOpened, setGiftOpened] = useState(false);

  useEffect(() => {
    if (!audioRef.current) {
      return;
    }

    audioRef.current.muted = isMuted;
  }, [isMuted]);

  const completedCount = useMemo(() => {
    return roundPhases.reduce((count, item) => {
      if (item === "roundA" && roundARevealed) {
        return count + 1;
      }

      if (item === "roundB" && roundBComplete) {
        return count + 1;
      }

      if (item === "roundC" && roundCComplete) {
        return count + 1;
      }

      return count;
    }, 0);
  }, [roundARevealed, roundBComplete, roundCComplete]);

  const currentPhaseLabel = useMemo(() => {
    switch (phase) {
      case "roundA":
        return "Memory 1 of 3";
      case "roundB":
        return "Memory 2 of 3";
      case "roundC":
        return "Memory 3 of 3";
      case "finale":
        return "Finale unlocked";
      default:
        return "The hall is waiting";
    }
  }, [phase]);

  const hasVideo = momQuestContent.finale.video.isReady;

  async function startExperience() {
    setIsStarting(true);

    if (audioRef.current) {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
        setAudioStatus(momQuestContent.audio.label);
      } catch {
        setIsPlaying(false);
        setAudioStatus(momQuestContent.audio.unavailableMessage);
      }
    }

    window.setTimeout(() => {
      setPhase("roundA");
      setIsStarting(false);
    }, 1200);
  }

  function handleRoundASelect(option) {
    setRoundASelection(option);

    if (option === momQuestContent.roundA.answer) {
      setRoundARevealed(true);
      setRoundAFeedback({
        type: "success",
        message: momQuestContent.roundA.successMessage,
      });
      return;
    }

    setRoundAFeedback({
      type: "error",
      message: momQuestContent.roundA.retryMessage,
    });
  }

  function handleRoundBChoose(choice) {
    setRoundBSelection(choice);

    if (momQuestContent.roundB.acceptedAnswers.includes(choice)) {
      setRoundBComplete(true);
      setRoundBFeedback({
        type: "success",
        message: momQuestContent.roundB.successMessage,
      });
      return;
    }
  }

  function handleAssignYear(photoId) {
    if (!selectedYear) {
      return;
    }

    setTimelineAssignments((current) => ({
      ...current,
      [photoId]: selectedYear,
    }));
    setRoundCFeedback(null);
  }

  function handleTimelineSubmit() {
    const hasAllAssignments = momQuestContent.roundC.photos.every(
      (photo) => timelineAssignments[photo.id],
    );

    if (!hasAllAssignments) {
      setRoundCComplete(false);
      setRoundCFeedback({
        type: "error",
        message: "Place all three years before checking the timeline.",
      });
      return;
    }

    const isCorrect = momQuestContent.roundC.photos.every(
      (photo) => timelineAssignments[photo.id] === photo.year,
    );

    if (isCorrect) {
      setRoundCComplete(true);
      setRoundCFeedback({
        type: "success",
        message: momQuestContent.roundC.successMessage,
      });
      return;
    }

    setRoundCComplete(false);
    setRoundCFeedback({
      type: "error",
      message: momQuestContent.roundC.retryMessage,
    });
  }

  function openGift() {
    setGiftOpened(true);
    confetti({
      particleCount: 180,
      spread: 120,
      origin: { y: 0.6 },
      colors: ["#f4c542", "#d97b93", "#89b4a2", "#f6efe4", "#a54d6f"],
    });
  }

  function resetExperience(nextPhase = "landing") {
    setPhase(nextPhase);
    setIsStarting(false);
    setRoundASelection("");
    setRoundARevealed(false);
    setRoundAFeedback(null);
    setRoundBSelection("");
    setRoundBComplete(false);
    setRoundBFeedback(null);
    setSelectedYear("");
    setTimelineAssignments({});
    setRoundCComplete(false);
    setRoundCFeedback(null);
    setGiftOpened(false);

    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      if (nextPhase === "landing") {
        audioRef.current.pause();
        setIsPlaying(false);
        setAudioStatus("Waiting for your entrance");
      }
    }
  }

  return (
    <div className="app-shell">
      <audio
        ref={audioRef}
        src={momQuestContent.audio.src}
        loop
        preload="auto"
        onPlaying={() => {
          setIsPlaying(true);
          setAudioStatus(momQuestContent.audio.label);
        }}
        onPause={() => setIsPlaying(false)}
        onError={() => {
          setIsPlaying(false);
          setAudioStatus(momQuestContent.audio.unavailableMessage);
        }}
      />

      {phase !== "landing" ? (
        <AudioToggle
          isMuted={isMuted}
          isPlaying={isPlaying}
          onToggleMute={() => setIsMuted((current) => !current)}
          trackLabel={momQuestContent.audio.label}
          audioStatus={audioStatus}
        />
      ) : null}

      <div className="ambient ambient--one" aria-hidden="true" />
      <div className="ambient ambient--two" aria-hidden="true" />

      {phase === "landing" ? (
        <LandingHero
          content={momQuestContent.landing}
          onStart={startExperience}
          isStarting={isStarting}
        />
      ) : (
        <main className="app-main">
          <header className="app-header">
            <div>
              <p className="eyebrow">The Mom Quest</p>
              <h1>Mom's Hall of Fame</h1>
            </div>
            <ProgressHearts
              completedCount={completedCount}
              total={roundPhases.length}
              currentLabel={currentPhaseLabel}
            />
          </header>

          <RoundShell>
            {phase === "roundA" ? (
              <MysteryPhotoRound
                content={momQuestContent.roundA}
                revealed={roundARevealed}
                selectedOption={roundASelection}
                onSelect={handleRoundASelect}
                feedback={roundAFeedback}
                onContinue={() => setPhase("roundB")}
              />
            ) : null}

            {phase === "roundB" ? (
              <MomismRound
                content={momQuestContent.roundB}
                selectedChoice={roundBSelection}
                onChoose={handleRoundBChoose}
                isComplete={roundBComplete}
                feedback={roundBFeedback}
                onContinue={() => setPhase("roundC")}
              />
            ) : null}

            {phase === "roundC" ? (
              <TimelineRound
                content={momQuestContent.roundC}
                assignments={timelineAssignments}
                selectedYear={selectedYear}
                onSelectYear={setSelectedYear}
                onAssignYear={handleAssignYear}
                feedback={roundCFeedback}
                isComplete={roundCComplete}
                onSubmit={handleTimelineSubmit}
                onContinue={() => setPhase("finale")}
              />
            ) : null}

            {phase === "finale" ? (
              <FinaleReveal
                content={momQuestContent.finale}
                isOpened={giftOpened}
                onOpen={openGift}
                onRestart={() => resetExperience("landing")}
                hasVideo={hasVideo}
              />
            ) : null}
          </RoundShell>

          {phase === "finale" && giftOpened ? (
            <button
              type="button"
              className="text-button"
              onClick={() => resetExperience("roundA")}
            >
              {momQuestContent.finale.memoriesLabel}
            </button>
          ) : null}
        </main>
      )}
    </div>
  );
}

export default App;
