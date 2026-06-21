import { AnimatePresence } from 'framer-motion';
import { useHabits } from '../../context/HabitContext';
import HabitItem from './HabitItem';

const filters = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'archived', label: 'Archived' },
];

export default function HabitList() {
  const { visibleHabits, filter, setFilter } = useHabits();

  return (
    <section>
      <div className="flex items-center gap-2 mb-4">
        <h2 className="text-lg font-semibold">Habits</h2>
        <div className="flex gap-1 ml-auto">
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className="rounded-lg px-3 py-1.5 text-xs font-medium transition-colors"
              style={{
                backgroundColor: filter === f.value ? 'var(--color-card-hover)' : 'transparent',
                color: filter === f.value ? 'var(--color-text)' : 'var(--color-text-secondary)',
                border: '1px solid',
                borderColor: filter === f.value ? 'var(--color-border)' : 'transparent',
              }}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {visibleHabits.length === 0 ? (
        <div
          className="rounded-xl p-8 text-center"
          style={{
            backgroundColor: 'var(--color-card)',
            border: '1px solid var(--color-border)',
          }}
        >
          <p style={{ color: 'var(--color-text-secondary)' }}>
            {filter === 'all'
              ? 'No habits yet. Click "Add Habit" to get started!'
              : filter === 'active'
              ? 'No active habits.'
              : 'No archived habits.'}
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          <AnimatePresence>
            {visibleHabits.map((habit) => (
              <HabitItem key={habit.id} habit={habit} />
            ))}
          </AnimatePresence>
        </div>
      )}
    </section>
  );
}
