export type GameState = 'TITLE_MENU' | 'PLAYING' | 'GAME_OVER';

export type GameMode = 'SOLO' | 'TWO_PLAYER';

export type CountableObjectId =
  | 'apple'
  | 'strawberry'
  | 'carrot'
  | 'duck'
  | 'ladybug'
  | 'butterfly'
  | 'car'
  | 'cupcake'
  | 'sunflower'
  | 'pineapple';

export interface CountableObjectMeta {
  id: CountableObjectId;
  singular: string;
  plural: string;
  accentBg: string;
}

export type RoundOutcome = 'PENDING' | 'STAR' | 'WRONG';

export interface RoundQuestion {
  roundIndex: number;
  targetNumber: number;
  objectId: CountableObjectId;
  playerTurn: 1 | 2;
  outcome: RoundOutcome;
  wrongGuesses: number[];
  solved: boolean;
}
