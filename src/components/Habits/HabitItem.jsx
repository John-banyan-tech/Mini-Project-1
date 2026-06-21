import { useState } from 'react';
import { motion } from 'framer-motion';
import { Pencil, Trash2, CheckCircle2, Circle, Archive } from 'lucide-react';
import { useHabits } from '../../context/HabitContext';
import { useToast } from '../../context/ToastContext';
import ConfirmDialog from '../UI/ConfirmDialog';
import HabitForm from './HabitForm';
import { todayStr } from '../../utils/dates';
import useStreak from '../../hooks/useStreak';

export default function HabitItem({ habit }) {
  const { toggleHabit, deleteHabit, archiveHabit } = useHabits();
  const { addToast } = useToast();
  const { current } = useStreak(habit.entries);
  const [showEdit, setShowEdit] = useState(false);
  const [showDelete, setShowDelete] = useState(false);

  const today = todayStr();
  const done = habit.entries?.[today] || false;

  const handleToggle = () => {
    toggleHabit(habit.id, today);
    addToast(done ? 'Marked incomplete' : 'Completed!', done ? 'info' : 'success');
  };

  return (
    <>
      <motion.div
        layout
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        className="group rounded-xl p-4 transition-colors"
        style={{
          backgroundColor: 'var(--color-card)',
          border: '1px solid var(--color-border)',
        }}
      >
        <div className="flex items-start gap-3">
          <button onClick={handleToggle} className="mt-0.5 shrink-0 transition-transform hover:scale-110">
            {done ? (
              <CheckCircle2 size={24} color={habit.color} fill={habit.color} />
            ) : (
              <Circle size={24} style={{ color: 'var(--color-text-secondary)' }} />
            )}
          </button>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span
                className="h-3 w-3 rounded-full shrink-0"
                style={{ backgroundColor: habit.color }}
              />
              <h3
                className={`font-medium truncate ${habit.archived ? 'line-through opacity-50' : ''}`}
              >
                {habit.name}
              </h3>
              {current > 0 && (
                <span className="text-xs font-medium px-1.5 py-0.5 rounded-full" style={{ backgroundColor: `${habit.color}20`, color: habit.color }}>
                  {current} day{current > 1 ? 's' : ''}
                </span>
              )}
            </div>
            {habit.description && (
              <p className="text-sm mt-0.5 truncate" style={{ color: 'var(--color-text-secondary)' }}>
                {habit.description}
              </p>
            )}
          </div>

          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={() => setShowEdit(true)}
              className="rounded-lg p-1.5 transition-colors hover:opacity-70"
              style={{ color: 'var(--color-text-secondary)' }}
            >
              <Pencil size={16} />
            </button>
            <button
              onClick={() => archiveHabit(habit.id)}
              className="rounded-lg p-1.5 transition-colors hover:opacity-70"
              style={{ color: 'var(--color-text-secondary)' }}
            >
              <Archive size={16} />
            </button>
            <button
              onClick={() => setShowDelete(true)}
              className="rounded-lg p-1.5 transition-colors hover:text-red-500"
              style={{ color: 'var(--color-text-secondary)' }}
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>
      </motion.div>

      {showEdit && <HabitForm habit={habit} onClose={() => setShowEdit(false)} />}
      <ConfirmDialog
        open={showDelete}
        onClose={() => setShowDelete(false)}
        onConfirm={() => {
          deleteHabit(habit.id);
          addToast('Habit deleted', 'info');
        }}
        title="Delete Habit"
        message={`Are you sure you want to delete "${habit.name}"? This cannot be undone.`}
      />
    </>
  );
}
