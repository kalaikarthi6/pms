'use client';

import { useSessionContext } from '@/context/SessionContext';

export function useSession() {
  const { state } = useSessionContext();
  return {
    session: state.session,
    loading: state.loading,
    isAuthenticated: !!state.session,
  };
}
