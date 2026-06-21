import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import { HabitProvider } from './context/HabitContext';
import Header from './components/Layout/Header';
import HabitList from './components/Habits/HabitList';
import CalendarGrid from './components/Calendar/CalendarGrid';
import StatsDashboard from './components/Stats/StatsDashboard';
import Toast from './components/UI/Toast';

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <HabitProvider>
          <div className="min-h-screen" style={{ backgroundColor: 'var(--color-bg)' }}>
            <Header />
            <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
              <div className="grid gap-6 lg:grid-cols-3">
                <div className="lg:col-span-2 space-y-6">
                  <HabitList />
                  <CalendarGrid />
                </div>
                <div className="space-y-6">
                  <StatsDashboard />
                </div>
              </div>
            </main>
            <Toast />
          </div>
        </HabitProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}
