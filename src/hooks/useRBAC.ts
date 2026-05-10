'use client';

import { useSession } from './useSession';
import { RBAC } from '@/lib/rbac';

export function useRBAC() {
  const { session } = useSession();

  if (!session) {
    return {
      isAdmin: false,
      isCustomer: false,
      canAccess: () => false,
      canPerform: () => false,
    };
  }

  const rbac = new RBAC(session.role, session.userId);

  return {
    isAdmin: rbac.isAdmin(),
    isCustomer: rbac.isCustomer(),
    canAccess: (module: string) => rbac.canAccess(module as any),
    canPerform: (action: string, module: string) => rbac.canPerform(action as any, module as any),
  };
}
