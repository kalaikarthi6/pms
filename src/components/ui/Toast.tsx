'use client';

import { useToastContext } from '@/context/ToastContext';

export function Toast() {
  const { state } = useToastContext();

  return (
    <>
      {state.toasts.map((toast) => (
        <div key={toast.id} className={`toast ${toast.type}`}>
          {toast.message}
        </div>
      ))}
    </>
  );
}
