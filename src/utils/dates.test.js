import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { todayStr, formatDate, formatShort, getLastNDays, getWeekRange } from './dates';

describe('dates utils', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-06-19'));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('todayStr returns correct format', () => {
    expect(todayStr()).toBe('2026-06-19');
  });

  it('formatDate formats correctly', () => {
    expect(formatDate('2026-06-19')).toBe('Jun 19, 2026');
  });

  it('formatShort returns M/d format', () => {
    expect(formatShort('2026-06-19')).toBe('6/19');
  });

  it('getLastNDays returns correct number of days', () => {
    const days = getLastNDays(7);
    expect(days).toHaveLength(7);
    expect(days[0]).toBe('2026-06-13');
    expect(days[6]).toBe('2026-06-19');
  });

  it('getWeekRange returns correct week boundaries', () => {
    const range = getWeekRange(new Date('2026-06-19'));
    expect(range.start).toBe('2026-06-15');
    expect(range.end).toBe('2026-06-21');
  });
});
