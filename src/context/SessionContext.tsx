'use client';

import { createContext, useContext, useReducer, ReactNode } from 'react';
import type { Session } from '@/types/rbac';

interface SessionState {
  session: Session | null;
  loading: boolean;
}

type SessionAction =
  | { type: 'SET_SESSION'; payload: Session }
  | { type: 'CLEAR_SESSION' };

const SessionContext = createContext<{
  state: SessionState;
  dispatch: (action: SessionAction) => void;
} | null>(null);

const sessionReducer = (state: SessionState, action: SessionAction): SessionState => {
  switch (action.type) {
    case 'SET_SESSION':
      return { session: action.payload, loading: false };
    case 'CLEAR_SESSION':
      return { session: null, loading: false };
    default:
      return state;
  }
};

export function SessionProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(sessionReducer, {
    session: null,
    loading: true,
  });

  return (
    <SessionContext.Provider value={{ state, dispatch }}>
      {children}
    </SessionContext.Provider>
  );
}

export function useSessionContext() {
  const context = useContext(SessionContext);
  if (!context) {
    throw new Error('useSessionContext must be used within SessionProvider');
  }
  return context;
}
