import { describe, expect, it } from 'vitest';
import { pushFoldDrills } from '@/data/drills';

describe('push/fold drill generation', () => {
  it('includes both push and fold recommendations for variety', () => {
    const actions = new Set(pushFoldDrills.map((q) => q.correctAction));
    expect(actions.has('push')).toBe(true);
    expect(actions.has('fold')).toBe(true);
  });

  it('marks every entry as tournament context', () => {
    expect(pushFoldDrills.every((q) => q.context === 'tournament')).toBe(true);
  });
});
