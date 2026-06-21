import { createContext, useContext, useReducer, useCallback } from 'react';

const ToastContext = createContext();

let toastId = 0;

function toastReducer(state, action) {
  switch (action.type) {
    case 'ADD':
      return [...state, { id: ++toastId, message: action.payload.message, type: action.payload.type || 'info' }];
    case 'REMOVE':
      return state.filter((t) => t.id !== action.payload);
    default:
      return state;
  }
}

export function ToastProvider({ children }) {
  const [toasts, dispatch] = useReducer(toastReducer, []);

  const addToast = useCallback((message, type = 'info') => {
    dispatch({ type: 'ADD', payload: { message, type } });
  }, []);

  const removeToast = useCallback((id) => {
    dispatch({ type: 'REMOVE', payload: id });
  }, []);

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast }}>
      {children}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
}
