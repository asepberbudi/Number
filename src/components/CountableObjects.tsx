import React from 'react';
import { CountableObjectId, CountableObjectMeta } from '../types/game';

export const COUNTABLE_OBJECTS: Record<CountableObjectId, CountableObjectMeta> = {
  apple: {
    id: 'apple',
    singular: 'apple',
    plural: 'apples',
    accentBg: 'bg-rose-50',
  },
  strawberry: {
    id: 'strawberry',
    singular: 'strawberry',
    plural: 'strawberries',
    accentBg: 'bg-pink-50',
  },
  carrot: {
    id: 'carrot',
    singular: 'carrot',
    plural: 'carrots',
    accentBg: 'bg-orange-50',
  },
  duck: {
    id: 'duck',
    singular: 'duck',
    plural: 'ducks',
    accentBg: 'bg-amber-50',
  },
  ladybug: {
    id: 'ladybug',
    singular: 'ladybug',
    plural: 'ladybugs',
    accentBg: 'bg-red-50',
  },
  butterfly: {
    id: 'butterfly',
    singular: 'butterfly',
    plural: 'butterflies',
    accentBg: 'bg-sky-50',
  },
  car: {
    id: 'car',
    singular: 'car',
    plural: 'cars',
    accentBg: 'bg-blue-50',
  },
  cupcake: {
    id: 'cupcake',
    singular: 'cupcake',
    plural: 'cupcakes',
    accentBg: 'bg-amber-50',
  },
  sunflower: {
    id: 'sunflower',
    singular: 'sunflower',
    plural: 'sunflowers',
    accentBg: 'bg-yellow-50',
  },
  pineapple: {
    id: 'pineapple',
    singular: 'pineapple',
    plural: 'pineapples',
    accentBg: 'bg-lime-50',
  },
};

export const OBJECT_IDS: CountableObjectId[] = Object.keys(
  COUNTABLE_OBJECTS
) as CountableObjectId[];

interface ObjectIllustrationProps {
  id: CountableObjectId;
  className?: string;
}

export const ObjectIllustration: React.FC<ObjectIllustrationProps> = ({
  id,
  className = 'w-16 h-16',
}) => {
  switch (id) {
    case 'apple':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <path d="M40 16 C40 10, 44 7, 48 7" stroke="#78350F" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M42 15 C48 8, 59 10, 58 18 C52 21, 44 19, 42 15 Z" fill="#16A34A" stroke="#14532D" strokeWidth="2.5" />
          <path
            d="M40 22 C28 18, 15 26, 16 43 C17 61, 29 70, 36 69 C39 68.5, 41 68.5, 44 69 C51 70, 63 61, 64 43 C65 26, 52 18, 40 22 Z"
            fill="#EF4444"
            stroke="#991B1B"
            strokeWidth="3"
          />
          <path d="M26 31 C24 37, 24 44, 27 49" stroke="#FCA5A5" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'strawberry':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <path
            d="M40 69 C26 64, 17 45, 20 31 C22 22, 31 19, 40 19 C49 19, 58 22, 60 31 C63 45, 54 64, 40 69 Z"
            fill="#E11D48"
            stroke="#881337"
            strokeWidth="3"
          />
          <path
            d="M25 22 L33 14 L40 21 L47 14 L55 22 L48 27 L40 23 L32 27 Z"
            fill="#22C55E"
            stroke="#14532D"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path d="M40 10 L40 17" stroke="#14532D" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="31" cy="35" r="2.2" fill="#FDE047" />
          <circle cx="41" cy="34" r="2.2" fill="#FDE047" />
          <circle cx="50" cy="36" r="2.2" fill="#FDE047" />
          <circle cx="35" cy="46" r="2.2" fill="#FDE047" />
          <circle cx="46" cy="47" r="2.2" fill="#FDE047" />
          <circle cx="40" cy="57" r="2.2" fill="#FDE047" />
        </svg>
      );

    case 'carrot':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <path d="M40 24 C34 11, 25 10, 27 18 C29 22, 36 24, 40 24 Z" fill="#22C55E" stroke="#14532D" strokeWidth="2.5" />
          <path d="M40 24 C46 11, 55 10, 53 18 C51 22, 44 24, 40 24 Z" fill="#22C55E" stroke="#14532D" strokeWidth="2.5" />
          <path d="M40 24 C37 9, 43 9, 40 24 Z" fill="#16A34A" stroke="#14532D" strokeWidth="2.5" />
          <path
            d="M25 28 C25 22, 55 22, 55 28 L44 68 C42.5 72, 37.5 72, 36 68 Z"
            fill="#F97316"
            stroke="#9A3412"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path d="M31 35 L42 35" stroke="#9A3412" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M38 45 L48 45" stroke="#9A3412" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M35 55 L43 55" stroke="#9A3412" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'duck':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <path
            d="M17 45 C16 57, 25 65, 42 65 C58 65, 65 56, 63 45 C62 39, 55 38, 49 38 C46 34, 47 28, 46 24 C45 16, 37 12, 30 14 C23 16, 20 22, 22 29 C23 33, 25 36, 25 39 C20 39, 17 41, 17 45 Z"
            fill="#FACC15"
            stroke="#854D0E"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path d="M22 25 L12 27 C10 28, 11 31, 14 31 L23 30 Z" fill="#F97316" stroke="#9A3412" strokeWidth="2.2" strokeLinejoin="round" />
          <circle cx="30" cy="23" r="2.6" fill="#1E293B" />
          <circle cx="29" cy="22" r="0.9" fill="#FFFFFF" />
          <path d="M35 46 C43 43, 52 46, 54 52 C47 56, 37 55, 34 50 Z" fill="#FDE047" stroke="#A16207" strokeWidth="2.2" />
        </svg>
      );

    case 'ladybug':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <path d="M26 24 L20 14" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
          <path d="M54 24 L60 14" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
          <path d="M18 36 L10 32 M16 48 L8 49 M21 59 L14 64" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
          <path d="M62 36 L70 32 M64 48 L72 49 M59 59 L66 64" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
          <circle cx="40" cy="46" r="23" fill="#EF4444" stroke="#7F1D1D" strokeWidth="3" />
          <path d="M24 30 C28 20, 52 20, 56 30 Z" fill="#1E293B" />
          <line x1="40" y1="29" x2="40" y2="69" stroke="#1E293B" strokeWidth="3" />
          <circle cx="29" cy="42" r="4" fill="#1E293B" />
          <circle cx="51" cy="42" r="4" fill="#1E293B" />
          <circle cx="31" cy="56" r="3.5" fill="#1E293B" />
          <circle cx="49" cy="56" r="3.5" fill="#1E293B" />
          <circle cx="34" cy="24" r="1.8" fill="#FFFFFF" />
          <circle cx="46" cy="24" r="1.8" fill="#FFFFFF" />
        </svg>
      );

    case 'butterfly':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <path d="M38 26 L31 14" stroke="#334155" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M42 26 L49 14" stroke="#334155" strokeWidth="2.5" strokeLinecap="round" />
          <path
            d="M38 36 C25 18, 10 22, 12 36 C13 46, 26 48, 38 43 Z"
            fill="#38BDF8"
            stroke="#0369A1"
            strokeWidth="2.8"
          />
          <path
            d="M42 36 C55 18, 70 22, 68 36 C67 46, 54 48, 42 43 Z"
            fill="#38BDF8"
            stroke="#0369A1"
            strokeWidth="2.8"
          />
          <path
            d="M38 45 C26 47, 16 54, 21 63 C26 69, 36 62, 38 50 Z"
            fill="#FBBF24"
            stroke="#B45309"
            strokeWidth="2.8"
          />
          <path
            d="M42 45 C54 47, 64 54, 59 63 C54 69, 44 62, 42 50 Z"
            fill="#FBBF24"
            stroke="#B45309"
            strokeWidth="2.8"
          />
          <circle cx="24" cy="34" r="3.5" fill="#FFFFFF" opacity="0.85" />
          <circle cx="56" cy="34" r="3.5" fill="#FFFFFF" opacity="0.85" />
          <rect x="37" y="25" width="6" height="36" rx="3" fill="#334155" />
        </svg>
      );

    case 'car':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <path
            d="M18 42 L25 25 C27 22, 30 21, 34 21 L49 21 C53 21, 56 23, 58 26 L64 42 Z"
            fill="#3B82F6"
            stroke="#1E3A8A"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path d="M27 26 L38 26 L38 39 L23 39 Z" fill="#BAE6FD" stroke="#1E3A8A" strokeWidth="2" strokeLinejoin="round" />
          <path d="M42 26 L53 26 L58 39 L42 39 Z" fill="#BAE6FD" stroke="#1E3A8A" strokeWidth="2" strokeLinejoin="round" />
          <rect x="10" y="39" width="60" height="17" rx="6" fill="#2563EB" stroke="#1E3A8A" strokeWidth="3" />
          <circle cx="65" cy="46" r="3" fill="#FDE047" />
          <circle cx="24" cy="57" r="8" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
          <circle cx="24" cy="57" r="3.2" fill="#E2E8F0" />
          <circle cx="56" cy="57" r="8" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
          <circle cx="56" cy="57" r="3.2" fill="#E2E8F0" />
        </svg>
      );

    case 'cupcake':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <path
            d="M21 43 L59 43 L53 67 C52 69, 49 70, 46 70 L34 70 C31 70, 28 69, 27 67 Z"
            fill="#F59E0B"
            stroke="#92400E"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <line x1="31" y1="44" x2="34" y2="69" stroke="#B45309" strokeWidth="2" />
          <line x1="40" y1="44" x2="40" y2="69" stroke="#B45309" strokeWidth="2" />
          <line x1="49" y1="44" x2="46" y2="69" stroke="#B45309" strokeWidth="2" />
          <path
            d="M18 42 C15 33, 24 27, 29 27 C31 19, 49 19, 51 27 C56 27, 65 33, 62 42 C57 45, 23 45, 18 42 Z"
            fill="#F472B6"
            stroke="#9D174D"
            strokeWidth="3"
          />
          <circle cx="40" cy="16" r="5.5" fill="#EF4444" stroke="#991B1B" strokeWidth="2.5" />
          <circle cx="30" cy="34" r="2" fill="#FEF08A" />
          <circle cx="43" cy="31" r="2" fill="#BAE6FD" />
          <circle cx="51" cy="36" r="2" fill="#FEF08A" />
        </svg>
      );

    case 'sunflower':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <line x1="40" y1="46" x2="40" y2="73" stroke="#16A34A" strokeWidth="5" strokeLinecap="round" />
          <path d="M40 62 C30 57, 25 62, 29 66 C33 69, 39 65, 40 62 Z" fill="#22C55E" stroke="#14532D" strokeWidth="2" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <ellipse
              key={deg}
              cx="40"
              cy="17"
              rx="5.5"
              ry="11"
              fill="#FACC15"
              stroke="#B45309"
              strokeWidth="2"
              transform={`rotate(${deg} 40 34)`}
            />
          ))}
          <circle cx="40" cy="34" r="12" fill="#78350F" stroke="#451A03" strokeWidth="2.8" />
          <circle cx="36" cy="31" r="1.4" fill="#D97706" />
          <circle cx="44" cy="32" r="1.4" fill="#D97706" />
          <circle cx="40" cy="38" r="1.4" fill="#D97706" />
        </svg>
      );

    case 'pineapple':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <path d="M40 27 L27 14 L36 22 L40 9 L44 22 L53 14 Z" fill="#22C55E" stroke="#14532D" strokeWidth="2.5" strokeLinejoin="round" />
          <ellipse cx="40" cy="48" rx="18" ry="22" fill="#F59E0B" stroke="#92400E" strokeWidth="3" />
          <path d="M27 36 L52 57 M24 47 L46 67 M34 29 L55 47" stroke="#B45309" strokeWidth="2" strokeLinecap="round" />
          <path d="M53 36 L28 57 M56 47 L34 67 M46 29 L25 47" stroke="#B45309" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
};
