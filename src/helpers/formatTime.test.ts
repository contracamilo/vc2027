import { describe, expect, it } from 'vitest';
import { formatTime } from './formatTime';

describe('formatTime', () => {
  it('formats zero', () => {
    expect(formatTime(0)).toBe('0:00.00');
  });

  it('formats sub-second', () => {
    expect(formatTime(0.42)).toBe('0:00.42');
  });

  it('formats seconds', () => {
    expect(formatTime(7.5)).toBe('0:07.50');
  });

  it('formats minutes', () => {
    expect(formatTime(65.25)).toBe('1:05.25');
  });

  it('clamps negative input to zero', () => {
    expect(formatTime(-3)).toBe('0:00.00');
  });
});
