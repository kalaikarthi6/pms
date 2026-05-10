'use client';

import { useToastContext } from '@/context/ToastContext';

export function useToast() {
  const { toast } = useToastContext();

  return {
    success: (message: string, duration?: number) =>
      toast(message, 'success', duration),
    error: (message: string, duration?: number) =>
      toast(message, 'error', duration),
    info: (message: string, duration?: number) =>
      toast(message, 'info', duration),
  };
}
