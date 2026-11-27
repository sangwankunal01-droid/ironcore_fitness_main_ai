import React, { createContext, useContext, useState, useCallback } from 'react';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);

  const showToast = useCallback((title, subtitle = null, icon = 'check_circle') => {
    setToast({ title, subtitle, icon, id: Date.now() });
    setTimeout(() => {
      setToast((current) => (current && current.id === toast?.id ? null : current));
    }, 3500);
  }, [toast]);

  const closeToast = useCallback(() => {
    setToast(null);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast, closeToast }}>
      {children}
      {toast && (
        <div className="fixed bottom-20 md:bottom-6 right-4 md:right-8 z-50 transition-all duration-300 max-w-sm animate-bounce-in">
          <div className="bg-surface-container-high border border-primary-container/40 p-3.5 rounded-lg shadow-2xl flex items-center gap-3 text-on-surface">
            <div className="w-9 h-9 rounded bg-primary-container/20 flex items-center justify-center text-primary-container flex-shrink-0">
              <span className="material-symbols-outlined text-[20px]">{toast.icon}</span>
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-headline-sm text-sm uppercase text-on-surface font-bold leading-tight truncate">
                {toast.title}
              </h4>
              {toast.subtitle && (
                <p className="font-label-mono-sm text-[11px] text-primary-container mt-0.5 truncate">
                  {toast.subtitle}
                </p>
              )}
            </div>
            <button
              onClick={closeToast}
              className="w-6 h-6 rounded flex items-center justify-center text-on-surface-variant hover:text-on-surface"
            >
              <span className="material-symbols-outlined text-[16px]">close</span>
            </button>
          </div>
        </div>
      )}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}
