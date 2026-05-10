'use client';

interface BadgeProps {
  status:
    | 'open'
    | 'progress'
    | 'closed'
    | 'paid'
    | 'partial'
    | 'pending'
    | 'high'
    | 'medium'
    | 'low'
    | 'active'
    | 'cancelled'
    | 'completed'
    | 'vacant'
    | 'occupied'
    | 'expired'
    | 'preferred';
  children: React.ReactNode;
}

export function Badge({ status, children }: BadgeProps) {
  return <span className={`badge badge-${status}`}>{children}</span>;
}
