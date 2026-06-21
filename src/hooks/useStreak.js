import { useMemo } from 'react';
import { computeStreaks } from '../utils/streaks';

export default function useStreak(entries) {
  return useMemo(() => computeStreaks(entries || {}), [entries]);
}
