import { useState, useRef } from 'react';
import { Sun, Moon, Plus, Search, Download, Upload } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useHabits, exportData, importData } from '../../context/HabitContext';
import { useToast } from '../../context/ToastContext';
import HabitForm from '../Habits/HabitForm';

export default function Header() {
  const { dark, toggleTheme } = useTheme();
  const { search, setSearch } = useHabits();
  const { addToast } = useToast();
  const [showForm, setShowForm] = useState(false);
  const fileInputRef = useRef(null);

  const handleExport = () => {
    const ok = exportData();
    if (ok) {
      addToast('Data exported', 'success');
    } else {
      addToast('No data to export', 'info');
    }
  };

  const handleImport = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      const ok = importData(evt.target.result);
      if (ok) {
        addToast('Data imported successfully', 'success');
      } else {
        addToast('Invalid file format', 'error');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <>
      <header
        className="sticky top-0 z-40 border-b backdrop-blur-sm"
        style={{
          backgroundColor: 'var(--color-bg)',
          borderColor: 'var(--color-border)',
        }}
      >
        <div className="mx-auto max-w-6xl px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 sm:gap-3">
            <h1 className="text-lg sm:text-xl font-bold shrink-0">Habit Tracker</h1>

            <div className="flex-1 flex items-center gap-2">
              <div className="relative flex-1 max-w-xs">
                <Search
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2"
                  style={{ color: 'var(--color-text-secondary)' }}
                />
                <input
                  type="text"
                  placeholder="Search..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full rounded-lg pl-9 pr-3 py-2 text-sm outline-none transition-colors"
                  style={{
                    backgroundColor: 'var(--color-bg-secondary)',
                    color: 'var(--color-text)',
                    border: '1px solid var(--color-border)',
                  }}
                />
              </div>
            </div>

            <div className="flex items-center gap-1 sm:gap-2">
              <button
                onClick={handleExport}
                className="rounded-lg p-2 transition-colors"
                style={{
                  backgroundColor: 'var(--color-bg-secondary)',
                  color: 'var(--color-text)',
                  border: '1px solid var(--color-border)',
                }}
                title="Export data"
              >
                <Download size={16} />
              </button>

              <button
                onClick={() => fileInputRef.current?.click()}
                className="rounded-lg p-2 transition-colors"
                style={{
                  backgroundColor: 'var(--color-bg-secondary)',
                  color: 'var(--color-text)',
                  border: '1px solid var(--color-border)',
                }}
                title="Import data"
              >
                <Upload size={16} />
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".json"
                onChange={handleImport}
                className="hidden"
              />

              <button
                onClick={() => setShowForm(true)}
                className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 transition-colors"
              >
                <Plus size={18} />
                <span className="hidden sm:inline">Add Habit</span>
              </button>

              <button
                onClick={toggleTheme}
                className="rounded-lg p-2 transition-colors"
                style={{
                  backgroundColor: 'var(--color-bg-secondary)',
                  color: 'var(--color-text)',
                  border: '1px solid var(--color-border)',
                }}
              >
                {dark ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {showForm && <HabitForm onClose={() => setShowForm(false)} />}
    </>
  );
}
