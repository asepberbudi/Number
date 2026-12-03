import React from 'react';
import { Star, X } from 'lucide-react';

interface NumberPadProps {
  targetNumber: number;
  wrongGuesses: number[];
  solved: boolean;
  shakingNumber: number | null;
  onSelectNumber: (num: number) => void;
}

const NUMBERS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

export const NumberPad: React.FC<NumberPadProps> = ({
  targetNumber,
  wrongGuesses,
  solved,
  shakingNumber,
  onSelectNumber,
}) => {
  return (
    <div
      className="grid grid-cols-5 gap-2.5 sm:gap-3.5 w-full max-w-2xl mx-auto"
      role="group"
      aria-label="Choose a number from 1 to 10"
    >
      {NUMBERS.map((num) => {
        const isWrong = wrongGuesses.includes(num);
        const isCorrectAndSolved = solved && num === targetNumber;
        const isShaking = shakingNumber === num;
        const isDisabled = solved || isWrong;

        return (
          <button
            key={num}
            type="button"
            disabled={isDisabled}
            onClick={() => onSelectNumber(num)}
            aria-label={`Number ${num}${isWrong ? ', wrong choice' : ''}${
              isCorrectAndSolved ? ', correct answer' : ''
            }`}
            className={`relative group flex items-center justify-center min-h-[64px] sm:min-h-[78px] rounded-2xl border-2 font-display font-bold text-3xl sm:text-4xl tabular-nums transition-all duration-150 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300 select-none ${
              isShaking ? 'animate-gentle-shake' : ''
            } ${
              isCorrectAndSolved
                ? 'bg-emerald-500 border-emerald-700 text-white shadow-md scale-[1.03]'
                : isWrong
                ? 'bg-rose-50 border-rose-300 text-rose-400 cursor-not-allowed opacity-90'
                : solved
                ? 'bg-[#F3EDE2] border-[#E7E0D6] text-slate-400 cursor-not-allowed'
                : 'bg-white border-[#D6CEC2] border-b-4 text-slate-800 hover:border-sky-500 hover:bg-sky-50/70 hover:-translate-y-0.5 active:translate-y-0.5 active:border-b-2 cursor-pointer shadow-sm'
            }`}
          >
            <span>{num}</span>

            {isCorrectAndSolved && (
              <span
                className="absolute -top-2.5 -right-2.5 flex items-center justify-center w-8 h-8 rounded-full bg-amber-400 border-2 border-white shadow-sm animate-star-pop"
                aria-hidden="true"
              >
                <Star className="w-5 h-5 fill-white text-white" />
              </span>
            )}

            {isWrong && (
              <span
                className="absolute -top-2 -right-2 flex items-center justify-center w-7 h-7 rounded-full bg-rose-600 border-2 border-white shadow-sm"
                aria-hidden="true"
              >
                <X className="w-4 h-4 stroke-[3] text-white" />
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};
