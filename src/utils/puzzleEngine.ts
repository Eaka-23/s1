import { NumberTile } from '../types/game';

export interface PairCheckResult {
  valid: boolean;
  reason?: 'not-identical' | 'has-remainder';
  sum: number;
  quotient?: number;
  remainder?: number;
}

const VALID_NUMBERS_BY_DIVISOR: Record<number, number[]> = {
  2: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
  3: [3, 6, 9, 12, 15],
  4: [2, 4, 6, 8, 10, 12],
  5: [5, 10, 15, 20],
};

const DISTRACTOR_NUMBERS_BY_DIVISOR: Record<number, number[]> = {
  2: [2, 4, 6, 8, 10], // For div 2 all identical pairs are divisible; variety keeps visual scan fun
  3: [2, 4, 5, 7, 8, 10, 11],
  4: [1, 3, 5, 7, 9, 11],
  5: [2, 3, 4, 6, 7, 8, 9, 12],
};

let tileSeq = 0;
function makeTile(value: number, isNew = false): NumberTile {
  tileSeq += 1;
  return {
    id: `tile-${Date.now()}-${tileSeq}-${Math.random().toString(36).slice(2, 6)}`,
    value,
    isNew,
  };
}

function randomPick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function checkPair(a: number, b: number, divisor: number): PairCheckResult {
  const sum = a + b;
  if (a !== b) {
    return {
      valid: false,
      reason: 'not-identical',
      sum,
    };
  }
  const remainder = sum % divisor;
  if (remainder !== 0) {
    return {
      valid: false,
      reason: 'has-remainder',
      sum,
      remainder,
    };
  }
  return {
    valid: true,
    sum,
    quotient: sum / divisor,
  };
}

export function countValidPairs(tiles: NumberTile[], divisor: number): number {
  const counts = new Map<number, number>();
  for (const tile of tiles) {
    if ((tile.value * 2) % divisor === 0) {
      counts.set(tile.value, (counts.get(tile.value) ?? 0) + 1);
    }
  }
  let pairs = 0;
  for (const count of counts.values()) {
    pairs += Math.floor(count / 2);
  }
  return pairs;
}

export function generateBoard(divisor: number): NumberTile[] {
  const validPool = VALID_NUMBERS_BY_DIVISOR[divisor] ?? VALID_NUMBERS_BY_DIVISOR[2];
  const distractorPool = DISTRACTOR_NUMBERS_BY_DIVISOR[divisor] ?? DISTRACTOR_NUMBERS_BY_DIVISOR[2];

  const values: number[] = [];

  // Guarantee 5 valid identical & divisible pairs (10 tiles)
  for (let i = 0; i < 5; i++) {
    const v = randomPick(validPool);
    values.push(v, v);
  }

  // Fill remaining 6 slots with pairs of distractors or extra valid numbers
  for (let i = 0; i < 3; i++) {
    const useDistractor = divisor !== 2 && i < 2;
    const v = useDistractor ? randomPick(distractorPool) : randomPick(validPool);
    values.push(v, v);
  }

  return shuffleArray(values).map((v) => makeTile(v, false));
}

export function replaceMatchedPair(
  tiles: NumberTile[],
  indexA: number,
  indexB: number,
  divisor: number
): NumberTile[] {
  const validPool = VALID_NUMBERS_BY_DIVISOR[divisor] ?? VALID_NUMBERS_BY_DIVISOR[2];
  const distractorPool = DISTRACTOR_NUMBERS_BY_DIVISOR[divisor] ?? DISTRACTOR_NUMBERS_BY_DIVISOR[2];

  const next = [...tiles];

  // Temporarily check remaining board without the two matched slots
  const remaining = next.filter((_, idx) => idx !== indexA && idx !== indexB);
  const existingValidPairs = countValidPairs(remaining, divisor);

  if (existingValidPairs < 3) {
    // Spawn a guaranteed matching valid pair in the 2 vacated slots
    const v = randomPick(validPool);
    next[indexA] = makeTile(v, true);
    next[indexB] = makeTile(v, true);
  } else {
    // Spawn either a matching valid number or try to pair with an existing unpaired valid tile
    const unpairedValid = findUnpairedValues(remaining, validPool);
    if (unpairedValid.length > 0 && Math.random() < 0.75) {
      const v1 = randomPick(unpairedValid);
      const v2 = divisor !== 2 && Math.random() < 0.3 ? randomPick(distractorPool) : randomPick(validPool);
      next[indexA] = makeTile(v1, true);
      next[indexB] = makeTile(v2, true);
    } else {
      const v = randomPick(validPool);
      next[indexA] = makeTile(v, true);
      next[indexB] = makeTile(v, true);
    }
  }

  return next;
}

function findUnpairedValues(tiles: NumberTile[], validPool: number[]): number[] {
  const counts = new Map<number, number>();
  for (const t of tiles) {
    if (validPool.includes(t.value)) {
      counts.set(t.value, (counts.get(t.value) ?? 0) + 1);
    }
  }
  const oddOnes: number[] = [];
  for (const [val, count] of counts.entries()) {
    if (count % 2 === 1) oddOnes.push(val);
  }
  return oddOnes;
}

export function ensurePlayableBoard(tiles: NumberTile[], divisor: number): NumberTile[] {
  if (countValidPairs(tiles, divisor) >= 3) {
    return tiles;
  }
  const validPool = VALID_NUMBERS_BY_DIVISOR[divisor] ?? VALID_NUMBERS_BY_DIVISOR[2];
  const next = [...tiles];
  const indices = shuffleArray(next.map((_, i) => i));

  // Inject 3 guaranteed valid pairs onto random slots
  for (let p = 0; p < 3; p++) {
    const idx1 = indices[p * 2];
    const idx2 = indices[p * 2 + 1];
    const v = randomPick(validPool);
    next[idx1] = makeTile(v, true);
    next[idx2] = makeTile(v, true);
  }
  return next;
}

export function shuffleBoard(tiles: NumberTile[], divisor: number): NumberTile[] {
  const shuffled = shuffleArray(tiles).map((t) => ({ ...t, isNew: true }));
  return ensurePlayableBoard(shuffled, divisor);
}
