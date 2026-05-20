import { describe, expect, it } from 'vitest';
import { clamp } from './clamp';

describe('clamp', () => {
  it('returns value when within bounds', () => {
    expect(clamp(5, 0, 10)).toBe(5);
  });

  it('returns min when below bounds', () => {
    expect(clamp(-3, 0, 10)).toBe(0);
  });

  it('returns max when above bounds', () => {
    expect(clamp(42, 0, 10)).toBe(10);
  });

  it('handles equal min and max', () => {
    expect(clamp(7, 5, 5)).toBe(5);
  });

  it('clamps negative ranges', () => {
    expect(clamp(-7, -10, -5)).toBe(-7);
    expect(clamp(-2, -10, -5)).toBe(-5);
  });
});
