import React from 'react';
import { Star, X } from 'lucide-react';
import { GameMode, RoundQuestion } from '../types/game';

interface ProgressStarBarProps {
  rounds: RoundQuestion[];
  currentRoundIndex: number;
  mode: GameMode;
}

export const ProgressStarBar: React.FC<ProgressStarBarProps> = ({
  rounds,
  currentRoundIndex,
  mode,
}) => {
  return (
    <div
      className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2"
      aria-label="Round progress"
    >
      {rounds.map((round, idx) => {
        const isActive = idx === currentRoundIndex && !round.solved;
        const isStar = round.outcome === 'STAR';
        const isWrong = round.outcome === 'WRONG';

        return (
          <div
            key={round.roundIndex}
            title={`Round ${idx + 1}${mode === 'TWO_PLAYER' ? ` (Player ${round.playerTurn})` : ''}`}
            className={`relative flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-xl border transition-transform duration-150 ${
              isStar
                ? 'bg-amber-100 border-amber-400 text-amber-500 animate-star-pop'
                : isWrong
                ? 'bg-rose-50 border-rose-300 text-rose-600'
                : isActive
                ? 'bg-sky-50 border-sky-500 text-sky-600 ring-2 ring-sky-200 scale-105'
                : 'bg-white border-[#E7E0D6] text-slate-300'
            }`}
          >
            {isStar ? (
              <Star className="w-5 h-5 fill-amber-400 text-amber-500" aria-label="Star earned" />
            ) : isWrong ? (
              <X className="w-5 h-5 stroke-[3] text-rose-600" aria-label="Wrong answer" />
            ) : (
              <Star className="w-4 h-4" aria-hidden="true" />
            )}
            {mode === 'TWO_PLAYER' && (
              <span
                className={`absolute -bottom-1.5 text-[9px] font-bold px-1 rounded leading-tight ${
                  round.playerTurn === 1
                    ? 'bg-sky-600 text-white'
                    : 'bg-emerald-600 text-white'
                }`}
              >
                P{round.playerTurn}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
};
