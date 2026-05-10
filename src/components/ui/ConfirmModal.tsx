'use client';

import { useCallback } from 'react';

export function ConfirmModal() {
  // TODO: Implement confirm modal portal
  return null;
}

export const useConfirm = () => {
  const confirm = useCallback(
    async (message: string): Promise<boolean> => {
      // TODO: Show modal and return promise
      return window.confirm(message);
    },
    []
  );

  return { confirm };
};
