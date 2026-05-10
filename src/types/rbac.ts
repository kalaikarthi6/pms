// RBAC Role definitions
export type Role = 'ADMIN' | 'CUSTOMER';

export type ModuleKey = 
  | 'dashboard'
  | 'customers'
  | 'properties'
  | 'vendors'
  | 'leases'
  | 'lease-cancellations'
  | 'rentals'
  | 'rental-cancellations'
  | 'maintenance'
  | 'quotations'
  | 'quote-analysis'
  | 'contracts'
  | 'invoicing'
  | 'reports';

export type Action = 'view' | 'create' | 'edit' | 'delete' | 'approve';

export interface Session {
  userId: string;
  role: Role;
  name: string;
}
