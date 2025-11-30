import React, { createContext, useContext, useState, useCallback } from 'react';

const ToastContext = createContext();

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = 'success', duration = 3000) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, duration);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {/* Toast container */}
      <div
        style={{
          position: 'fixed',
          top: 16,
          right: 16,
          zIndex: 1000,
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
        }}
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            style={{
              minWidth: 220,
              maxWidth: 320,
              padding: '10px 14px',
              borderRadius: 10,
              fontSize: 13,
              color:
                toast.type === 'error'
                  ? '#b91c1c'
                  : toast.type === 'info'
                  ? '#0f172a'
                  : '#166534',
              background:
                toast.type === 'error'
                  ? '#fee2e2'
                  : toast.type === 'info'
                  ? '#e0f2fe'
                  : '#dcfce7',
              boxShadow: '0 10px 25px rgba(15,23,42,0.25)',
            }}
          >
            {toast.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}
