import { useState } from 'react';
import { useHabits } from '../../context/HabitContext';
import { useToast } from '../../context/ToastContext';
import Modal from '../UI/Modal';

const presetColors = [
  '#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6',
  '#ec4899', '#06b6d4', '#f97316', '#84cc16', '#6366f1',
];

export default function HabitForm({ habit, onClose }) {
  const { addHabit, editHabit } = useHabits();
  const { addToast } = useToast();

  const [name, setName] = useState(habit?.name || '');
  const [description, setDescription] = useState(habit?.description || '');
  const [color, setColor] = useState(habit?.color || presetColors[0]);
  const [error, setError] = useState('');

  const isEdit = !!habit;

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError('Name is required');
      return;
    }

    if (isEdit) {
      editHabit(habit.id, { name: trimmed, description: description.trim(), color });
      addToast('Habit updated', 'success');
    } else {
      addHabit({ name: trimmed, description: description.trim(), color });
      addToast('Habit created', 'success');
    }
    onClose();
  };

  return (
    <Modal open onClose={onClose} title={isEdit ? 'Edit Habit' : 'New Habit'}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => { setName(e.target.value); setError(''); }}
            placeholder="e.g. Morning run"
            className="w-full rounded-lg px-3 py-2 text-sm outline-none transition-colors"
            style={{
              backgroundColor: 'var(--color-bg-secondary)',
              color: 'var(--color-text)',
              border: error ? '1px solid #ef4444' : '1px solid var(--color-border)',
            }}
            autoFocus
          />
          {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Description (optional)</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Brief description..."
            rows={2}
            className="w-full rounded-lg px-3 py-2 text-sm outline-none transition-colors resize-none"
            style={{
              backgroundColor: 'var(--color-bg-secondary)',
              color: 'var(--color-text)',
              border: '1px solid var(--color-border)',
            }}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Color</label>
          <div className="flex gap-2 flex-wrap">
            {presetColors.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setColor(c)}
                className="h-8 w-8 rounded-full transition-transform border-2"
                style={{
                  backgroundColor: c,
                  borderColor: c === color ? 'var(--color-text)' : 'transparent',
                  transform: c === color ? 'scale(1.15)' : 'scale(1)',
                }}
              />
            ))}
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-4 py-2 text-sm font-medium transition-colors"
            style={{
              backgroundColor: 'var(--color-bg-secondary)',
              color: 'var(--color-text)',
              border: '1px solid var(--color-border)',
            }}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-lg px-4 py-2 text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 transition-colors"
          >
            {isEdit ? 'Save Changes' : 'Create Habit'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
