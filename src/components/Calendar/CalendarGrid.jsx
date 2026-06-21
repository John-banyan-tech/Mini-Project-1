import { useMemo } from 'react';
import { useHabits } from '../../context/HabitContext';
import { useToast } from '../../context/ToastContext';
import { getLastNDays, formatShort, formatDayName, todayStr } from '../../utils/dates';

const DAYS = 42;

export default function CalendarGrid() {
  const { habits, toggleHabit } = useHabits();
  const { addToast } = useToast();

  const days = useMemo(() => getLastNDays(DAYS), []);
  const activeHabits = habits.filter((h) => !h.archived);

  const weekDays = days.slice(0, 7).map((d) => formatDayName(d));

  const handleCellClick = (habitId, date) => {
    toggleHabit(habitId, date);
    const habit = habits.find((h) => h.id === habitId);
    const wasDone = habit?.entries?.[date];
    addToast(
      wasDone ? 'Marked incomplete' : 'Completed!',
      wasDone ? 'info' : 'success'
    );
  };

  if (activeHabits.length === 0) return null;

  return (
    <section>
      <h2 className="text-lg font-semibold mb-3">Calendar</h2>
      <div
        className="rounded-xl p-4 overflow-x-auto"
        style={{
          backgroundColor: 'var(--color-card)',
          border: '1px solid var(--color-border)',
        }}
      >
        <div className="grid gap-1" style={{ gridTemplateColumns: `auto repeat(${DAYS / 7}, 1fr)` }}>
          <div />
          {Array.from({ length: DAYS / 7 }, (_, weekIdx) => (
            <div key={weekIdx} className="flex justify-around px-0.5">
              {weekDays.map((d) => (
                <span
                  key={d}
                  className="text-[10px] font-medium text-center w-6"
                  style={{ color: 'var(--color-text-secondary)' }}
                >
                  {d[0]}
                </span>
              ))}
            </div>
          ))}
        </div>

        {activeHabits.map((habit) => (
          <div
            key={habit.id}
            className="grid gap-1 mt-1"
            style={{ gridTemplateColumns: `auto repeat(${DAYS / 7}, 1fr)` }}
          >
            <span
              className="text-xs truncate pr-2 self-center"
              style={{ color: 'var(--color-text-secondary)', maxWidth: 80 }}
            >
              {habit.name}
            </span>
            {Array.from({ length: DAYS / 7 }, (_, weekIdx) => (
              <div key={weekIdx} className="flex justify-around">
                {days.slice(weekIdx * 7, weekIdx * 7 + 7).map((date) => {
                  const done = habit.entries?.[date] || false;
                  const isToday = date === todayStr();
                  return (
                    <button
                      key={date}
                      onClick={() => handleCellClick(habit.id, date)}
                      title={`${habit.name} - ${date}`}
                      className="w-6 h-6 rounded-sm transition-all hover:scale-110 relative"
                      style={{
                        backgroundColor: done ? habit.color : 'var(--color-bg-secondary)',
                        opacity: done ? 0.85 : 0.4,
                        border: isToday ? '2px solid var(--color-text)' : '1px solid var(--color-border)',
                      }}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
