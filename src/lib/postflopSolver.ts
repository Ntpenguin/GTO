import type { Action, DrillQuestion } from '@/types/trainer';

export interface PostflopSpotInput {
  hand: string;
  board: string;
  position: 'IP' | 'OOP';
  potBb: number;
  facingBetPctPot: number;
  handEquity: number;
  drawStrength: 'none' | 'weak' | 'strong';
  nutAdvantage: 'low' | 'medium' | 'high';
  stackToPotRatio: number;
}

export interface PostflopSpotResult {
  action: Action;
  explanation: string[];
  confidence: 'low' | 'medium' | 'high';
}

const scoreDraw = (draw: PostflopSpotInput['drawStrength']): number => {
  if (draw === 'strong') return 0.14;
  if (draw === 'weak') return 0.06;
  return 0;
};

const scoreNutAdvantage = (advantage: PostflopSpotInput['nutAdvantage']): number => {
  if (advantage === 'high') return 0.12;
  if (advantage === 'medium') return 0.05;
  return -0.04;
};

export const solvePostflopSpot = (spot: PostflopSpotInput): PostflopSpotResult => {
  const pressurePenalty = spot.facingBetPctPot > 66 ? -0.1 : spot.facingBetPctPot > 40 ? -0.04 : 0;
  const sprPenalty = spot.stackToPotRatio < 2 ? 0.03 : spot.stackToPotRatio > 7 ? -0.03 : 0;
  const positionBonus = spot.position === 'IP' ? 0.03 : -0.01;

  const aggressionScore =
    spot.handEquity + scoreDraw(spot.drawStrength) + scoreNutAdvantage(spot.nutAdvantage) + positionBonus +
    pressurePenalty + sprPenalty;

  let action: Action = 'fold';
  if (aggressionScore >= 0.78) action = 'raise';
  else if (aggressionScore >= 0.62) action = 'bet';
  else if (aggressionScore >= 0.48) action = spot.facingBetPctPot > 0 ? 'call' : 'check';
  else action = spot.facingBetPctPot > 0 ? 'fold' : 'check';

  const confidence: PostflopSpotResult['confidence'] =
    aggressionScore > 0.73 || aggressionScore < 0.4 ? 'high' : aggressionScore > 0.55 ? 'medium' : 'low';

  return {
    action,
    confidence,
    explanation: [
      'This postflop recommendation is produced by an educational heuristic solver, not a full game-tree solver.',
      `Equity + draw strength + nut advantage produce an aggression score of ${aggressionScore.toFixed(2)}.`,
      action === 'raise' || action === 'bet'
        ? 'Aggressive action is preferred because your hand profile can realize value and deny equity.'
        : action === 'call'
          ? 'Calling is preferred: your hand has enough realization but not enough value to raise.'
          : action === 'check'
            ? 'Checking is preferred: preserve range protection and avoid over-bluffing.'
            : 'Folding is preferred: insufficient equity realization versus current bet pressure.',
    ],
  };
};

const postflopSeeds = [
  {
    id: 'post-1',
    context: 'cash' as const,
    hand: 'A♣ Q♣',
    board: 'Q♦ 8♣ 2♣',
    position: 'IP' as const,
    potBb: 6,
    facingBetPctPot: 50,
    handEquity: 0.74,
    drawStrength: 'strong' as const,
    nutAdvantage: 'high' as const,
    stackToPotRatio: 6,
    villainAction: 'BB leads 1/2 pot on flop',
    effectiveStackBb: 100,
  },
  {
    id: 'post-2',
    context: 'cash' as const,
    hand: 'K♥ J♥',
    board: 'A♠ 7♦ 3♣',
    position: 'IP' as const,
    potBb: 5,
    facingBetPctPot: 66,
    handEquity: 0.27,
    drawStrength: 'none' as const,
    nutAdvantage: 'low' as const,
    stackToPotRatio: 7,
    villainAction: 'UTG c-bets 2/3 pot',
    effectiveStackBb: 100,
  },
  {
    id: 'post-3',
    context: 'cash' as const,
    hand: '9♠ 8♠',
    board: 'T♠ 6♦ 2♠',
    position: 'OOP' as const,
    potBb: 8,
    facingBetPctPot: 0,
    handEquity: 0.56,
    drawStrength: 'strong' as const,
    nutAdvantage: 'medium' as const,
    stackToPotRatio: 5,
    villainAction: 'Checked to you in 3-bet pot',
    effectiveStackBb: 100,
  },
] as const;

export const postflopDrills: DrillQuestion[] = postflopSeeds.map((seed) => {
  const solved = solvePostflopSpot(seed);
  return {
    id: seed.id,
    module: 'postflop',
    hand: `${seed.hand} on ${seed.board}`,
    position: seed.position,
    villainAction: seed.villainAction,
    effectiveStackBb: seed.effectiveStackBb,
    correctAction: solved.action,
    why: [...solved.explanation, `Solver confidence for this spot: ${solved.confidence}.`],
    context: seed.context,
  };
});
