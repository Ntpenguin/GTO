import type { DrillQuestion } from '@/types/trainer';

export const preflopDrills: DrillQuestion[] = [
  {
    id: 'cash-1',
    module: 'preflop',
    context: 'cash',
    hand: 'A♠ J♠',
    position: 'CO',
    villainAction: 'Folded to you',
    effectiveStackBb: 100,
    correctAction: 'raise',
    why: [
      'Strong suited broadway with high-card strength.',
      'Performs well when called and can barrel many boards.',
      'Fits a standard CO open at 100bb.',
    ],
  },
  {
    id: 'cash-2',
    module: 'preflop',
    context: 'cash',
    hand: '7♣ 7♦',
    position: 'HJ',
    villainAction: 'UTG opens to 2.5bb',
    effectiveStackBb: 100,
    correctAction: 'call',
    why: [
      'Pocket pairs can set-mine effectively at deep stacks.',
      'Calling keeps weaker hands in and controls pot size.',
      '4-betting this hand is too thin versus UTG range.',
    ],
  },
  {
    id: 'cash-3',
    module: 'preflop',
    context: 'cash',
    hand: 'K♦ 5♣',
    position: 'UTG',
    villainAction: 'Folded to you',
    effectiveStackBb: 100,
    correctAction: 'fold',
    why: [
      'Dominated offsuit king with poor playability.',
      'UTG opening range should remain relatively tight.',
      'Avoid reverse-implied odds in early position.',
    ],
  },
];

const nashPushApprox = (handStrength: number, stackBb: number, hasAnte: boolean): boolean => {
  const threshold = hasAnte ? 0.45 : 0.52;
  const stackModifier = stackBb <= 8 ? -0.08 : stackBb <= 12 ? -0.02 : 0.04;
  return handStrength >= threshold + stackModifier;
};

const handStrengthLookup: Record<string, number> = {
  'A♠ 5♠': 0.67,
  'K♦ 9♦': 0.56,
  'Q♣ 7♣': 0.49,
  'J♥ 4♠': 0.38,
  '8♠ 8♦': 0.73,
};

const pushFoldSeed = [
  { id: 'mtt-1', hand: 'A♠ 5♠', position: 'SB vs BB', stack: 9, hasAnte: true },
  { id: 'mtt-2', hand: 'K♦ 9♦', position: 'BTN 3-handed', stack: 11, hasAnte: true },
  { id: 'mtt-3', hand: 'Q♣ 7♣', position: 'SB vs BB', stack: 14, hasAnte: false },
  { id: 'mtt-4', hand: 'J♥ 4♠', position: 'BTN 3-handed', stack: 8, hasAnte: true },
  { id: 'mtt-5', hand: '8♠ 8♦', position: 'SB vs BB', stack: 12, hasAnte: true },
] as const;

export const pushFoldDrills: DrillQuestion[] = pushFoldSeed.map((seed) => {
  const shouldPush = nashPushApprox(handStrengthLookup[seed.hand] ?? 0.4, seed.stack, seed.hasAnte);
  return {
    id: seed.id,
    module: 'pushFold',
    context: 'tournament',
    hand: seed.hand,
    position: seed.position,
    villainAction: seed.hasAnte ? 'Blinds + antes posted' : 'Blinds only (no ante)',
    effectiveStackBb: seed.stack,
    correctAction: shouldPush ? 'push' : 'fold',
    why: [
      'Recommendation uses a simplified Nash push/fold approximation for MVP training.',
      shouldPush
        ? 'Antes and stack depth increase fold equity, favoring all-in pressure.'
        : 'This hand underperforms when called at this stack depth.',
      'ICM is not included yet, so this is chip-EV only guidance.',
    ],
  };
});
