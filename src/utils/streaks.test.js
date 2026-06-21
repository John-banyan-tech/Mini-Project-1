import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { computeStreaks } from './streaks';

describe('computeStreaks', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-06-19'));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('returns 0 for empty entries', () => {
    expect(computeStreaks({})).toEqual({ current: 0, longest: 0 });
  });

  it('returns 0 current streak when last completed date is not today or yesterday', () => {
    const entries = {
      '2026-06-01': true,
      '2026-06-02': true,
    };
    const result = computeStreaks(entries);
    expect(result.current).toBe(0);
    expect(result.longest).toBe(2);
  });

  it('calculates current streak from consecutive days ending today', () => {
    const entries = {
      '2026-06-17': true,
      '2026-06-18': true,
      '2026-06-19': true,
    };
    const result = computeStreaks(entries);
    expect(result.current).toBe(3);
    expect(result.longest).toBe(3);
  });

  it('handles gaps in entries', () => {
    const entries = {
      '2026-06-01': true,
      '2026-06-02': true,
      '2026-06-05': true,
      '2026-06-06': true,
      '2026-06-07': true,
    };
    const result = computeStreaks(entries);
    expect(result.longest).toBe(3);
  });

  it('ignores false entries', () => {
    const entries = {
      '2026-06-17': true,
      '2026-06-18': false,
      '2026-06-19': true,
    };
    const result = computeStreaks(entries);
    expect(result.current).toBe(1);
    expect(result.longest).toBe(1);
  });
});
