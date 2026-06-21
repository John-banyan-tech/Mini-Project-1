import { useMemo } from 'react';
import { useHabits } from '../../context/HabitContext';
import { todayStr, getLastNDays } from '../../utils/dates';
import { computeStreaks } from '../../utils/streaks';
import ProgressChart from './ProgressChart';

export default function StatsDashboard() {
  const { habits } = useHabits();
  const activeHabits = habits.filter((h) => !h.archived);

  const stats = useMemo(() => {
    const today = todayStr();
    const last7 = getLastNDays(7);
    const completedToday = activeHabits.filter((h) => h.entries?.[today]).length;
    const totalActive = activeHabits.length;
    const completionRate = totalActive > 0 ? Math.round((completedToday / totalActive) * 100) : 0;

    let bestStreak = 0;
    let bestStreakName = '-';

    for (const h of activeHabits) {
      const { longest } = computeStreaks(h.entries);
      if (longest > bestStreak) {
        bestStreak = longest;
        bestStreakName = h.name;
      }
    }

    let bestRate = 0;
    let bestRateName = '-';
    for (const h of activeHabits) {
      const totalEntries = Object.keys(h.entries).length;
      if (totalEntries > 0) {
        const completedEntries = Object.values(h.entries).filter(Boolean).length;
        const rate = completedEntries / totalEntries;
        if (rate > bestRate) {
          bestRate = rate;
          bestRateName = h.name;
        }
      }
    }

    const weeklyData = last7.map((date) => {
      const done = activeHabits.filter((h) => h.entries?.[date]).length;
      return {
        date,
        completed: done,
        total: totalActive,
        rate: totalActive > 0 ? Math.round((done / totalActive) * 100) : 0,
      };
    });

    return { completedToday, totalActive, completionRate, bestStreak, bestStreakName, bestRate, bestRateName, weeklyData };
  }, [activeHabits]);

  return (
    <section>
      <h2 className="text-lg font-semibold mb-3">Statistics</h2>
      <div className="space-y-3">
        <StatCard label="Active Habits" value={stats.totalActive} />
        <StatCard
          label="Today's Progress"
          value={`${stats.completedToday}/${stats.totalActive} (${stats.completionRate}%)`}
        />
        <StatCard label="Best Streak" value={`${stats.bestStreak} days`} sub={stats.bestStreakName} />
        <StatCard
          label="Best Habit"
          value={stats.bestRateName}
          sub={stats.bestRate > 0 ? `${Math.round(stats.bestRate * 100)}% completion` : ''}
        />
        <div
          className="rounded-xl p-4"
          style={{
            backgroundColor: 'var(--color-card)',
            border: '1px solid var(--color-border)',
          }}
        >
          <h3 className="text-sm font-medium mb-3">Weekly Progress</h3>
          <ProgressChart data={stats.weeklyData} />
        </div>
      </div>
    </section>
  );
}

function StatCard({ label, value, sub }) {
  return (
    <div
      className="rounded-xl p-4"
      style={{
        backgroundColor: 'var(--color-card)',
        border: '1px solid var(--color-border)',
      }}
    >
      <p className="text-xs font-medium" style={{ color: 'var(--color-text-secondary)' }}>
        {label}
      </p>
      <p className="text-xl font-bold mt-1">{value}</p>
      {sub && (
        <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-secondary)' }}>
          {sub}
        </p>
      )}
    </div>
  );
}
