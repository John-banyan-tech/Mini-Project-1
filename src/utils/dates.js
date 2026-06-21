import { format, subDays, startOfWeek, endOfWeek, isAfter, isBefore, parseISO, isSameDay } from 'date-fns';

export function todayStr() {
  return format(new Date(), 'yyyy-MM-dd');
}

export function formatDate(dateStr) {
  return format(parseISO(dateStr), 'MMM d, yyyy');
}

export function formatDayName(dateStr) {
  return format(parseISO(dateStr), 'EEE');
}

export function formatShort(dateStr) {
  return format(parseISO(dateStr), 'M/d');
}

export function getLastNDays(n) {
  const today = new Date();
  return Array.from({ length: n }, (_, i) => {
    const d = subDays(today, n - 1 - i);
    return format(d, 'yyyy-MM-dd');
  });
}

export function getWeekRange(date = new Date()) {
  return {
    start: format(startOfWeek(date, { weekStartsOn: 1 }), 'yyyy-MM-dd'),
    end: format(endOfWeek(date, { weekStartsOn: 1 }), 'yyyy-MM-dd'),
  };
}
