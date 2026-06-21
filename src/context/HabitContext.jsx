import { createContext, useContext, useReducer } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import { todayStr } from '../utils/dates';

const HabitContext = createContext();

const STORAGE_KEY = 'habit-tracker-habits';
const FILTER_KEY = 'habit-tracker-filter';

function habitReducer(state, action) {
  switch (action.type) {
    case 'ADD_HABIT': {
      const habit = {
        id: crypto.randomUUID(),
        name: action.payload.name,
        description: action.payload.description || '',
        color: action.payload.color || '#3b82f6',
        createdAt: new Date().toISOString(),
        archived: false,
        entries: {},
      };
      return { ...state, habits: [...state.habits, habit] };
    }
    case 'EDIT_HABIT':
      return {
        ...state,
        habits: state.habits.map((h) =>
          h.id === action.payload.id ? { ...h, ...action.payload.updates } : h
        ),
      };
    case 'DELETE_HABIT':
      return {
        ...state,
        habits: state.habits.filter((h) => h.id !== action.payload),
      };
    case 'TOGGLE_HABIT': {
      const { habitId, date } = action.payload;
      return {
        ...state,
        habits: state.habits.map((h) => {
          if (h.id !== habitId) return h;
          const entries = { ...h.entries };
          entries[date] = !entries[date];
          return { ...h, entries };
        }),
      };
    }
    case 'ARCHIVE_HABIT':
      return {
        ...state,
        habits: state.habits.map((h) =>
          h.id === action.payload ? { ...h, archived: !h.archived } : h
        ),
      };
    case 'SET_FILTER':
      return { ...state, filter: action.payload };
    case 'SET_SEARCH':
      return { ...state, search: action.payload };
    case 'SET_HABITS':
      return { ...state, habits: action.payload };
    default:
      return state;
  }
}

const defaultFilter = (() => {
  try {
    return localStorage.getItem(FILTER_KEY) || 'all';
  } catch {
    return 'all';
  }
})();

export function HabitProvider({ children }) {
  const [habits, setHabits] = useLocalStorage(STORAGE_KEY, []);

  const [state, dispatch] = useReducer(habitReducer, {
    habits,
    filter: defaultFilter,
    search: '',
  });

  const dispatchAndPersist = (action) => {
    dispatch(action);
    const nextState = habitReducer(
      { habits, filter: state.filter, search: state.search },
      action
    );
    setHabits(nextState.habits);
  };

  const addHabit = (data) =>
    dispatchAndPersist({ type: 'ADD_HABIT', payload: data });
  const editHabit = (id, updates) =>
    dispatchAndPersist({ type: 'EDIT_HABIT', payload: { id, updates } });
  const deleteHabit = (id) =>
    dispatchAndPersist({ type: 'DELETE_HABIT', payload: id });
  const toggleHabit = (habitId, date = todayStr()) =>
    dispatchAndPersist({ type: 'TOGGLE_HABIT', payload: { habitId, date } });
  const archiveHabit = (id) =>
    dispatchAndPersist({ type: 'ARCHIVE_HABIT', payload: id });
  const setFilter = (filter) => {
    localStorage.setItem(FILTER_KEY, filter);
    dispatch({ type: 'SET_FILTER', payload: filter });
  };
  const setSearch = (search) =>
    dispatch({ type: 'SET_SEARCH', payload: search });

  const visibleHabits = state.habits
    .filter((h) => {
      if (state.filter === 'active') return !h.archived;
      if (state.filter === 'archived') return h.archived;
      return true;
    })
    .filter((h) =>
      state.search
        ? h.name.toLowerCase().includes(state.search.toLowerCase())
        : true
    );

  return (
    <HabitContext.Provider
      value={{
        habits: state.habits,
        visibleHabits,
        filter: state.filter,
        search: state.search,
        addHabit,
        editHabit,
        deleteHabit,
        toggleHabit,
        archiveHabit,
        setFilter,
        setSearch,
        exportData,
        importData,
      }}
    >
      {children}
    </HabitContext.Provider>
  );
}

export function exportData() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return null;
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `habit-tracker-${todayStr()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    return true;
  } catch {
    return false;
  }
}

export function importData(jsonString) {
  try {
    const data = JSON.parse(jsonString);
    if (!Array.isArray(data)) throw new Error('Invalid format');
    localStorage.setItem(STORAGE_KEY, jsonString);
    window.location.reload();
    return true;
  } catch {
    return false;
  }
}

export function useHabits() {
  const ctx = useContext(HabitContext);
  if (!ctx) throw new Error('useHabits must be used within HabitProvider');
  return ctx;
}
