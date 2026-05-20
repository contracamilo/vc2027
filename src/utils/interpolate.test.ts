import { describe, expect, it } from 'vitest';
import { animate, interpolate } from './interpolate';
import { Easing } from './easing';

describe('interpolate', () => {
  it('returns first output below first input', () => {
    const fn = interpolate([0, 1], [10, 20]);
    expect(fn(-1)).toBe(10);
  });

  it('returns last output above last input', () => {
    const fn = interpolate([0, 1], [10, 20]);
    expect(fn(2)).toBe(20);
  });

  it('linearly maps between two keyframes', () => {
    const fn = interpolate([0, 1], [0, 100]);
    expect(fn(0.5)).toBe(50);
    expect(fn(0.25)).toBe(25);
  });

  it('traverses multiple keyframes', () => {
    const fn = interpolate([0, 0.5, 1], [0, 100, 50]);
    expect(fn(0.25)).toBe(50);
    expect(fn(0.75)).toBe(75);
  });

  it('applies easing per segment when given array', () => {
    const fn = interpolate(
      [0, 0.5, 1],
      [0, 100, 200],
      [Easing.linear, Easing.linear],
    );
    expect(fn(0.5)).toBe(100);
  });
});

describe('animate', () => {
  it('returns from before start', () => {
    const fn = animate({ from: 5, to: 10, start: 1, end: 2 });
    expect(fn(0)).toBe(5);
  });

  it('returns to after end', () => {
    const fn = animate({ from: 5, to: 10, start: 1, end: 2 });
    expect(fn(3)).toBe(10);
  });

  it('interpolates between start and end', () => {
    const fn = animate({ from: 0, to: 100, start: 0, end: 1, ease: Easing.linear });
    expect(fn(0.5)).toBeCloseTo(50);
  });

  it('uses defaults when no options given', () => {
    const fn = animate();
    expect(fn(0)).toBe(0);
    expect(fn(1)).toBe(1);
  });
});
