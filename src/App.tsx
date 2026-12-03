import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { RotateCcw, Star, Trophy, Users, User, Volume2, VolumeX, X, Sparkles } from 'lucide-react';
import {
  COUNTABLE_OBJECTS,
  OBJECT_IDS,
  ObjectIllustration,
} from './components/CountableObjects';
import { FireworksCanvas } from './components/FireworksCanvas';
import { NumberPad } from './components/NumberPad';
import { ProgressStarBar } from './components/ProgressStarBar';
import { GameMode, GameState, RoundQuestion } from './types/game';
import {
  cancelSpeech,
  playCorrectStarSound,
  playCountNote,
  playFireworkCelebrationSound,
  playWrongXSound,
  speakText,
} from './utils/sound';

const TOTAL_ROUNDS = 10;
const SOLO_FIREWORKS_THRESHOLD = 6; // 6 or more out of 10 ("most correct") earns Star & Fireworks

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildRounds(mode: GameMode): RoundQuestion[] {
  // Cover all numbers 1-10 in randomized order so KG-A students practice every number!
  const numbers = shuffleArray([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  const objects = shuffleArray(OBJECT_IDS);

  return numbers.map((num, idx) => ({
    roundIndex: idx,
    targetNumber: num,
    objectId: objects[idx % objects.length],
    playerTurn: mode === 'TWO_PLAYER' ? (idx % 2 === 0 ? 1 : 2) : 1,
    outcome: 'PENDING',
    wrongGuesses: [],
    solved: false,
  }));
}

export default function App() {
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [gameMode, setGameMode] = useState<GameMode>('SOLO');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [rounds, setRounds] = useState<RoundQuestion[]>(() => buildRounds('SOLO'));
  const [currentRoundIndex, setCurrentRoundIndex] = useState<number>(0);

  // Interactive tap-to-count order: maps object index (0..N-1) -> count number (1..N)
  const [tappedOrder, setTappedOrder] = useState<number[]>([]);
  const [shakingNumber, setShakingNumber] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<{
    type: 'correct' | 'wrong';
    message: string;
  } | null>(null);

  const advanceTimerRef = useRef<number | null>(null);

  const clearTimers = useCallback(() => {
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearTimers();
      cancelSpeech();
    };
  }, [clearTimers]);

  const currentRound = rounds[currentRoundIndex];
  const currentMeta = currentRound ? COUNTABLE_OBJECTS[currentRound.objectId] : null;

  const stats = useMemo(() => {
    const totalStars = rounds.filter((r) => r.outcome === 'STAR').length;
    const totalWrong = rounds.filter((r) => r.outcome === 'WRONG').length;
    const p1Stars = rounds.filter((r) => r.playerTurn === 1 && r.outcome === 'STAR').length;
    const p2Stars = rounds.filter((r) => r.playerTurn === 2 && r.outcome === 'STAR').length;
    return { totalStars, totalWrong, p1Stars, p2Stars };
  }, [rounds]);

  const earnedGrandFireworks = useMemo(() => {
    if (gameState !== 'GAME_OVER') return false;
    if (gameMode === 'SOLO') {
      return stats.totalStars >= SOLO_FIREWORKS_THRESHOLD;
    }
    return stats.p1Stars > 0 || stats.p2Stars > 0;
  }, [gameMode, gameState, stats.p1Stars, stats.p2Stars, stats.totalStars]);

  const startGame = useCallback(
    (selectedMode: GameMode) => {
      clearTimers();
      cancelSpeech();
      const freshRounds = buildRounds(selectedMode);
      setGameMode(selectedMode);
      setRounds(freshRounds);
      setCurrentRoundIndex(0);
      setTappedOrder([]);
      setShakingNumber(null);
      setFeedback(null);
      setGameState('PLAYING');

      const firstMeta = COUNTABLE_OBJECTS[freshRounds[0].objectId];
      speakText(`How many ${firstMeta.plural}?`, soundEnabled);
    },
    [clearTimers, soundEnabled]
  );

  const handleRestartToMenu = useCallback(() => {
    clearTimers();
    cancelSpeech();
    setGameState('TITLE_MENU');
    setTappedOrder([]);
    setFeedback(null);
    setShakingNumber(null);
  }, [clearTimers]);

  const handleTapObject = useCallback(
    (objectIndex: number) => {
      if (!currentRound || currentRound.solved) return;
      setTappedOrder((prev) => {
        if (prev.includes(objectIndex)) {
          return prev;
        }
        const next = [...prev, objectIndex];
        const countNum = next.length;
        playCountNote(countNum, soundEnabled);
        speakText(String(countNum), soundEnabled);
        return next;
      });
    },
    [currentRound, soundEnabled]
  );

  const handleResetCount = useCallback(() => {
    setTappedOrder([]);
  }, []);

  const handleSelectNumber = useCallback(
    (selectedNumber: number) => {
      if (!currentRound || currentRound.solved || !currentMeta) return;
      if (currentRound.wrongGuesses.includes(selectedNumber)) return;

      const isCorrect = selectedNumber === currentRound.targetNumber;
      const itemLabel =
        currentRound.targetNumber === 1 ? currentMeta.singular : currentMeta.plural;

      if (isCorrect) {
        const isFirstTry = currentRound.wrongGuesses.length === 0;
        playCorrectStarSound(soundEnabled);

        setRounds((prev) =>
          prev.map((r, idx) =>
            idx === currentRoundIndex
              ? {
                  ...r,
                  outcome: isFirstTry ? 'STAR' : r.outcome,
                  solved: true,
                }
              : r
          )
        );

        const successMsg = isFirstTry
          ? `Star earned! ${currentRound.targetNumber} ${itemLabel}!`
          : `Yes! ${currentRound.targetNumber} ${itemLabel}!`;

        setFeedback({ type: 'correct', message: successMsg });
        speakText(
          isFirstTry
            ? `Great job! ${currentRound.targetNumber} ${itemLabel}! You got a star!`
            : `Yes! ${currentRound.targetNumber} ${itemLabel}!`,
          soundEnabled
        );

        clearTimers();
        advanceTimerRef.current = window.setTimeout(() => {
          const nextIdx = currentRoundIndex + 1;
          if (nextIdx >= TOTAL_ROUNDS) {
            setGameState('GAME_OVER');
            setFeedback(null);
            setTappedOrder([]);
          } else {
            setCurrentRoundIndex(nextIdx);
            setTappedOrder([]);
            setFeedback(null);
            const nextMeta = COUNTABLE_OBJECTS[rounds[nextIdx].objectId];
            speakText(`How many ${nextMeta.plural}?`, soundEnabled);
          }
        }, 1250);
      } else {
        playWrongXSound(soundEnabled);
        setShakingNumber(selectedNumber);
        window.setTimeout(() => setShakingNumber(null), 400);

        setRounds((prev) =>
          prev.map((r, idx) =>
            idx === currentRoundIndex
              ? {
                  ...r,
                  outcome: 'WRONG',
                  wrongGuesses: [...r.wrongGuesses, selectedNumber],
                }
              : r
          )
        );

        setFeedback({
          type: 'wrong',
          message: `Not ${selectedNumber}! Count the ${currentMeta.plural} again.`,
        });
        speakText(`Oops, not ${selectedNumber}. Try counting again!`, soundEnabled);
      }
    },
    [clearTimers, currentMeta, currentRound, currentRoundIndex, rounds, soundEnabled]
  );

  // Trigger celebratory fanfare on reaching GAME_OVER with fireworks
  useEffect(() => {
    if (gameState === 'GAME_OVER' && earnedGrandFireworks) {
      playFireworkCelebrationSound(soundEnabled);
    }
  }, [earnedGrandFireworks, gameState, soundEnabled]);

  // Keyboard shortcuts 1-9 and 0 for 10 during active play
  useEffect(() => {
    if (gameState !== 'PLAYING') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key >= '1' && e.key <= '9') {
        handleSelectNumber(Number(e.key));
      } else if (e.key === '0') {
        handleSelectNumber(10);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [gameState, handleSelectNumber]);

  const toggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (!next) cancelSpeech();
      return next;
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-slate-900">
      <FireworksCanvas active={earnedGrandFireworks} />

      {/* Top Navigation / HUD */}
      <header className="w-full border-b border-[#E7E0D6] bg-white/80 backdrop-blur-sm z-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={handleRestartToMenu}
            className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-900 hover:text-sky-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Number Meadow
          </button>

          {gameState === 'PLAYING' && (
            <div className="hidden md:flex items-center gap-3 text-sm font-medium text-slate-600 whitespace-nowrap">
              <span>Round {currentRoundIndex + 1} of {TOTAL_ROUNDS}</span>
              <span aria-hidden="true">·</span>
              {gameMode === 'SOLO' ? (
                <span className="inline-flex items-center gap-1.5 font-semibold text-amber-700 tabular-nums">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-500" aria-hidden="true" />
                  {stats.totalStars} Stars
                </span>
              ) : (
                <span className="inline-flex items-center gap-2 font-semibold tabular-nums">
                  <span className="text-sky-700">P1: {stats.p1Stars} ★</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-emerald-700">P2: {stats.p2Stars} ★</span>
                </span>
              )}
            </div>
          )}

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={toggleSound}
              aria-label={soundEnabled ? 'Mute sounds' : 'Enable sounds'}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#E7E0D6] bg-white hover:bg-[#F3EDE2] text-sm font-semibold text-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {soundEnabled ? (
                <Volume2 className="w-4 h-4 text-sky-600" aria-hidden="true" />
              ) : (
                <VolumeX className="w-4 h-4 text-slate-400" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">{soundEnabled ? 'Sound On' : 'Muted'}</span>
            </button>

            {gameState !== 'TITLE_MENU' && (
              <button
                type="button"
                onClick={() => startGame(gameMode)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>New Game</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col justify-center max-w-5xl w-full mx-auto px-4 sm:px-6 py-5 sm:py-8 relative z-10">
        {gameState === 'TITLE_MENU' && (
          <section className="max-w-2xl mx-auto w-full bg-white border border-[#E7E0D6] rounded-3xl p-6 sm:p-10 shadow-sm text-center">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="p-3 rounded-2xl bg-rose-50 border border-rose-100">
                <ObjectIllustration id="apple" className="w-12 h-12" />
              </div>
              <div className="p-3 rounded-2xl bg-amber-50 border border-amber-100">
                <ObjectIllustration id="duck" className="w-12 h-12" />
              </div>
              <div className="p-3 rounded-2xl bg-sky-50 border border-sky-100">
                <ObjectIllustration id="butterfly" className="w-12 h-12" />
              </div>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-3 text-balance">
              Count Objects 1 to 10
            </h1>
            <p className="text-base sm:text-lg text-slate-600 max-w-md mx-auto mb-8 leading-relaxed">
              Count the pictures on the board and tap the matching number. Get a{' '}
              <strong className="text-amber-600 font-semibold">Star</strong> for each right answer,
              watch out for <strong className="text-rose-600 font-semibold">X</strong>, and earn the
              most stars to launch <strong className="text-sky-700 font-semibold">Fireworks</strong>!
            </p>

            {/* Mode Selector */}
            <div className="mb-8">
              <p className="text-sm font-semibold text-slate-600 mb-2.5">Choose Players</p>
              <div className="inline-flex p-1.5 bg-[#F3EDE2] rounded-2xl border border-[#E7E0D6]">
                <button
                  type="button"
                  onClick={() => setGameMode('SOLO')}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    gameMode === 'SOLO'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <User className="w-4 h-4 text-sky-600" aria-hidden="true" />
                  1 Player
                </button>
                <button
                  type="button"
                  onClick={() => setGameMode('TWO_PLAYER')}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    gameMode === 'TWO_PLAYER'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Users className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                  2 Players
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => startGame(gameMode)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-10 py-4 rounded-2xl bg-sky-600 hover:bg-sky-700 active:translate-y-0.5 text-white font-display font-bold text-xl shadow-md transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300"
            >
              Start Game
            </button>

            {/* Simple Visual Rules Legend */}
            <div className="mt-8 pt-6 border-t border-[#E7E0D6] grid grid-cols-3 gap-3 text-xs sm:text-sm text-slate-600">
              <div className="flex flex-col items-center gap-1.5">
                <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-amber-100 text-amber-600">
                  <Star className="w-5 h-5 fill-amber-400" aria-hidden="true" />
                </span>
                <span className="font-semibold text-slate-800">Correct = Star</span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-rose-100 text-rose-600">
                  <X className="w-5 h-5 stroke-[3]" aria-hidden="true" />
                </span>
                <span className="font-semibold text-slate-800">Wrong = X</span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-sky-100 text-sky-600">
                  <Sparkles className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="font-semibold text-slate-800">Most = Fireworks</span>
              </div>
            </div>
          </section>
        )}

        {gameState === 'PLAYING' && currentRound && currentMeta && (
          <div className="flex flex-col gap-5 sm:gap-6">
            {/* Progress Star & X Bar */}
            <div className="flex flex-col items-center gap-2">
              {gameMode === 'TWO_PLAYER' && (
                <div className="text-base sm:text-lg font-display font-bold text-slate-800">
                  {currentRound.playerTurn === 1 ? (
                    <span className="text-sky-700">Player 1&apos;s Turn</span>
                  ) : (
                    <span className="text-emerald-700">Player 2&apos;s Turn</span>
                  )}
                </div>
              )}
              <ProgressStarBar
                rounds={rounds}
                currentRoundIndex={currentRoundIndex}
                mode={gameMode}
              />
            </div>

            {/* Counting Tray */}
            <section
              className="bg-white border border-[#E7E0D6] rounded-3xl p-5 sm:p-8 shadow-sm"
              aria-live="polite"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div className="flex items-center gap-3">
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                    How many {currentMeta.plural}?
                  </h2>
                  <button
                    type="button"
                    onClick={() => speakText(`How many ${currentMeta.plural}?`, true)}
                    aria-label={`Read question aloud: How many ${currentMeta.plural}?`}
                    className="p-2 rounded-xl bg-[#F3EDE2] hover:bg-amber-100 text-slate-700 transition-colors cursor-pointer"
                  >
                    <Volume2 className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>

                {tappedOrder.length > 0 && !currentRound.solved && (
                  <button
                    type="button"
                    onClick={handleResetCount}
                    className="text-sm font-semibold text-slate-600 hover:text-slate-900 underline underline-offset-4 cursor-pointer whitespace-nowrap"
                  >
                    Clear count ({tappedOrder.length})
                  </button>
                )}
              </div>

              {/* Objects Grid (up to 5 per row for clean subitizing) */}
              <div
                className={`min-h-[190px] sm:min-h-[220px] rounded-2xl border border-[#E7E0D6] ${currentMeta.accentBg} p-4 sm:p-6 flex items-center justify-center`}
              >
                <div
                  className={`grid gap-3 sm:gap-5 justify-items-center ${
                    currentRound.targetNumber <= 3
                      ? 'grid-cols-3'
                      : currentRound.targetNumber === 4
                      ? 'grid-cols-2 sm:grid-cols-4'
                      : 'grid-cols-3 sm:grid-cols-5'
                  }`}
                >
                  {Array.from({ length: currentRound.targetNumber }).map((_, objIdx) => {
                    const orderIdx = tappedOrder.indexOf(objIdx);
                    const countLabel = orderIdx !== -1 ? orderIdx + 1 : null;

                    return (
                      <button
                        key={`${currentRound.roundIndex}-${objIdx}`}
                        type="button"
                        onClick={() => handleTapObject(objIdx)}
                        aria-label={`${currentMeta.singular} ${objIdx + 1}${
                          countLabel ? `, counted ${countLabel}` : ', tap to count'
                        }`}
                        className={`relative flex items-center justify-center p-2 sm:p-2.5 rounded-2xl transition-transform duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300 ${
                          countLabel
                            ? 'bg-white/95 shadow-sm ring-2 ring-sky-400 animate-count-bounce'
                            : 'hover:scale-105 active:scale-95'
                        }`}
                      >
                        <ObjectIllustration
                          id={currentRound.objectId}
                          className="w-16 h-16 sm:w-20 sm:h-20"
                        />
                        {countLabel !== null && (
                          <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-sky-600 text-white font-display font-bold text-sm flex items-center justify-center shadow-sm tabular-nums">
                            {countLabel}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Feedback Strip */}
              <div className="mt-4 min-h-[44px] flex items-center justify-center">
                {feedback ? (
                  <div
                    className={`inline-flex items-center gap-2.5 px-5 py-2 rounded-2xl font-display font-bold text-lg sm:text-xl ${
                      feedback.type === 'correct'
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 animate-star-pop'
                        : 'bg-rose-50 text-rose-700 border border-rose-200'
                    }`}
                  >
                    {feedback.type === 'correct' ? (
                      <Star className="w-6 h-6 fill-amber-400 text-amber-500 shrink-0" aria-hidden="true" />
                    ) : (
                      <X className="w-6 h-6 stroke-[3] text-rose-600 shrink-0" aria-hidden="true" />
                    )}
                    <span>{feedback.message}</span>
                  </div>
                ) : (
                  <p className="text-sm text-slate-500 font-medium">
                    Tip: Tap each {currentMeta.singular} to count 1, 2, 3... then pick the number below!
                  </p>
                )}
              </div>
            </section>

            {/* Number Pad 1-10 */}
            <NumberPad
              targetNumber={currentRound.targetNumber}
              wrongGuesses={currentRound.wrongGuesses}
              solved={currentRound.solved}
              shakingNumber={shakingNumber}
              onSelectNumber={handleSelectNumber}
            />
          </div>
        )}

        {gameState === 'GAME_OVER' && (
          <section className="relative max-w-xl mx-auto w-full bg-white/95 backdrop-blur-sm border border-[#E7E0D6] rounded-3xl p-7 sm:p-10 shadow-lg text-center z-40">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-amber-100 border-4 border-amber-300 mb-5 animate-star-pop">
              {earnedGrandFireworks ? (
                <Star className="w-14 h-14 fill-amber-400 text-amber-500" aria-hidden="true" />
              ) : (
                <Trophy className="w-12 h-12 text-amber-600" aria-hidden="true" />
              )}
            </div>

            {gameMode === 'SOLO' ? (
              <>
                <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 mb-2 text-balance">
                  {earnedGrandFireworks
                    ? 'Super Star Counter!'
                    : 'Nice Effort! Keep Counting!'}
                </h1>
                <p className="text-base sm:text-lg text-slate-600 mb-6">
                  {earnedGrandFireworks
                    ? `You got ${stats.totalStars} out of ${TOTAL_ROUNDS} stars and unlocked the Fireworks Show!`
                    : `You earned ${stats.totalStars} stars. Get ${SOLO_FIREWORKS_THRESHOLD} or more stars to launch the Fireworks!`}
                </p>
              </>
            ) : (
              <>
                <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 mb-2 text-balance">
                  {stats.p1Stars > stats.p2Stars
                    ? 'Player 1 Wins the Grand Star!'
                    : stats.p2Stars > stats.p1Stars
                    ? 'Player 2 Wins the Grand Star!'
                    : 'It Is a Tie! Star Champions!'}
                </h1>
                <p className="text-base sm:text-lg text-slate-600 mb-6">
                  Most correct answers win the Star &amp; Fireworks celebration!
                </p>
              </>
            )}

            {/* Score Summary */}
            {gameMode === 'SOLO' ? (
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200">
                  <div className="flex items-center justify-center gap-1.5 text-amber-700 font-semibold text-sm mb-1">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-500" aria-hidden="true" />
                    Stars Earned
                  </div>
                  <div className="font-display text-4xl font-extrabold text-slate-900 tabular-nums">
                    {stats.totalStars}
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200">
                  <div className="flex items-center justify-center gap-1.5 text-rose-700 font-semibold text-sm mb-1">
                    <X className="w-4 h-4 stroke-[3] text-rose-600" aria-hidden="true" />
                    X Marks
                  </div>
                  <div className="font-display text-4xl font-extrabold text-slate-900 tabular-nums">
                    {stats.totalWrong}
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div
                  className={`p-4 rounded-2xl border ${
                    stats.p1Stars >= stats.p2Stars
                      ? 'bg-sky-50 border-sky-300'
                      : 'bg-[#FAF7F2] border-[#E7E0D6]'
                  }`}
                >
                  <div className="text-sky-700 font-bold text-sm mb-1">Player 1</div>
                  <div className="font-display text-4xl font-extrabold text-slate-900 tabular-nums flex items-center justify-center gap-1.5">
                    {stats.p1Stars}
                    <Star className="w-6 h-6 fill-amber-400 text-amber-500" aria-hidden="true" />
                  </div>
                </div>
                <div
                  className={`p-4 rounded-2xl border ${
                    stats.p2Stars >= stats.p1Stars
                      ? 'bg-emerald-50 border-emerald-300'
                      : 'bg-[#FAF7F2] border-[#E7E0D6]'
                  }`}
                >
                  <div className="text-emerald-700 font-bold text-sm mb-1">Player 2</div>
                  <div className="font-display text-4xl font-extrabold text-slate-900 tabular-nums flex items-center justify-center gap-1.5">
                    {stats.p2Stars}
                    <Star className="w-6 h-6 fill-amber-400 text-amber-500" aria-hidden="true" />
                  </div>
                </div>
              </div>
            )}

            {/* Round-by-Round Visual Recap */}
            <div className="mb-7">
              <ProgressStarBar
                rounds={rounds}
                currentRoundIndex={TOTAL_ROUNDS}
                mode={gameMode}
              />
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => startGame(gameMode)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-display font-bold text-lg shadow-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-5 h-5" aria-hidden="true" />
                Play Again
              </button>
              <button
                type="button"
                onClick={handleRestartToMenu}
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-2xl bg-[#F3EDE2] hover:bg-[#EAE1D3] text-slate-800 font-display font-bold text-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Change Mode
              </button>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
