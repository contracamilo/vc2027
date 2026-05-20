import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { readPersistedTime, writePersistedTime } from './persistTime';

describe('persistTime', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('writes and reads a value through localStorage', () => {
    writePersistedTime('test', 3.14);
    expect(readPersistedTime('test')).toBeCloseTo(3.14);
  });

  it('returns fallback when nothing is stored', () => {
    expect(readPersistedTime('absent', 9)).toBe(9);
  });

  it('returns fallback when stored value is not a finite number', () => {
    localStorage.setItem('bad:t', 'not-a-number');
    expect(readPersistedTime('bad', 0)).toBe(0);
  });

  it('returns fallback when localStorage throws on read', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('blocked');
    });
    expect(readPersistedTime('x', 42)).toBe(42);
  });

  it('silently no-ops when localStorage throws on write', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('quota');
    });
    expect(() => writePersistedTime('x', 1)).not.toThrow();
  });
});
