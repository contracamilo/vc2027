import { describe, expect, it } from 'vitest';
import { Easing, type EaseName } from './easing';

const easingNames = Object.keys(Easing) as EaseName[];

describe('Easing', () => {
  it.each(easingNames)('%s returns 0 at t=0', (name) => {
    expect(Easing[name](0)).toBeCloseTo(0, 5);
  });

  it.each(easingNames)('%s returns 1 at t=1', (name) => {
    expect(Easing[name](1)).toBeCloseTo(1, 5);
  });

  it('easeInQuad is monotonically increasing on [0,1]', () => {
    let prev = -Infinity;
    for (let i = 0; i <= 10; i++) {
      const t = i / 10;
      const v = Easing.easeInQuad(t);
      expect(v).toBeGreaterThanOrEqual(prev);
      prev = v;
    }
  });

  it('linear is identity', () => {
    expect(Easing.linear(0.3)).toBe(0.3);
    expect(Easing.linear(0.77)).toBe(0.77);
  });

  it('easeOutBack overshoots above 1 in the middle range', () => {
    const peakRegion = [0.4, 0.5, 0.6, 0.7].map(Easing.easeOutBack);
    expect(Math.max(...peakRegion)).toBeGreaterThan(1);
  });

  it('easeInBack dips below 0 near the start', () => {
    expect(Easing.easeInBack(0.2)).toBeLessThan(0);
  });
});
