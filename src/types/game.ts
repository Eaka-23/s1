export type GameState = 'TITLE_MENU' | 'PLAYING' | 'PAUSED' | 'VICTORY' | 'DEFEAT';

export type GuardianId = 'moon' | 'mercury' | 'mars';

export type VillainId = 'cardian' | 'esmeraude' | 'demande';

export interface Guardian {
  id: GuardianId;
  nameTh: string;
  nameEn: string;
  titleTh: string;
  attackName: string;
  ultimateName: string;
  traitTh: string;
  primaryColor: string;
  secondaryColor: string;
  beamGradient: string;
  glowColor: string;
}

export interface Villain {
  id: VillainId;
  stageNumber: number;
  nameTh: string;
  nameEn: string;
  arcLabel: string;
  quoteTh: string;
  durationSec: number;
  divisors: number[];
  divisorIntervalSec: number;
  demonPointsPerSec: number;
  darkAccent: string;
  auraColor: string;
}

export interface NumberTile {
  id: string;
  value: number;
  isNew?: boolean;
}

export interface BeamEffect {
  id: string;
  color: string;
  glow: string;
  damage: number;
  isUltimate: boolean;
  label: string;
}

export interface EquationFeedback {
  type: 'idle' | 'pending' | 'success' | 'error';
  firstValue?: number;
  secondValue?: number;
  divisor: number;
  message: string;
}

export interface StageHighScores {
  [stageKey: string]: number;
}
