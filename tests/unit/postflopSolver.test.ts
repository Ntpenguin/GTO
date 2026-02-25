import { describe, expect, it } from 'vitest';
import { postflopDrills, solvePostflopSpot } from '@/lib/postflopSolver';

describe('postflop heuristic solver', () => {
  it('recommends aggression for high-equity + strong draw spots', () => {
    const result = solvePostflopSpot({
      hand: 'A♣ Q♣',
      board: 'Q♦ 8♣ 2♣',
      position: 'IP',
      potBb: 6,
      facingBetPctPot: 50,
      handEquity: 0.74,
      drawStrength: 'strong',
      nutAdvantage: 'high',
      stackToPotRatio: 6,
    });

    expect(['raise', 'bet']).toContain(result.action);
    expect(result.explanation.length).toBeGreaterThanOrEqual(3);
  });

  it('includes generated postflop drills in cash context', () => {
    expect(postflopDrills.length).toBeGreaterThan(0);
    expect(postflopDrills.every((q) => q.context === 'cash')).toBe(true);
  });
});
