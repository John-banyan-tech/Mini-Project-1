import { parseISO, addDays, isEqual, isSameDay } from 'date-fns';
import { todayStr } from './dates';

export function computeStreaks(entries) {
  const dates = Object.keys(entries)
    .filter((d) => entries[d])
    .sort();

  if (dates.length === 0) {
    return { current: 0, longest: 0 };
  }

  let longest = 0;
  let currentRun = 0;

  for (let i = 0; i < dates.length; i++) {
    if (i === 0 || isSameOrNextDay(dates[i - 1], dates[i])) {
      currentRun++;
    } else {
      currentRun = 1;
    }
    longest = Math.max(longest, currentRun);
  }

  const today = todayStr();
  const lastDate = dates[dates.length - 1];
  const current =
    lastDate === today || isSameOrNextDay(lastDate, today)
      ? computeCurrentStreak(dates, today)
      : 0;

  return { current, longest };
}

function isSameOrNextDay(prev, next) {
  const a = parseISO(prev);
  const b = parseISO(next);
  const diff = (b.getTime() - a.getTime()) / (1000 * 60 * 60 * 24);
  return diff <= 1 && diff >= 0;
}

function computeCurrentStreak(dates, today) {
  let streak = 0;
  for (let i = dates.length - 1; i >= 0; i--) {
    const expected = addDays(parseISO(today), -streak);
    if (isEqual(parseISO(dates[i]), expected) || isSameDay(parseISO(dates[i]), expected)) {
      streak++;
    } else {
      break;
    }
  }
  return streak;
}
