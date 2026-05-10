import type { ModuleKey, Role, Action } from "./rbac";

export const MODULE_ACCESS: Record<ModuleKey, Role[]> = {
  dashboard: ['ADMIN', 'CUSTOMER'],
  customers: ['ADMIN'],
  properties: ['ADMIN'],
  vendors: ['ADMIN'],
  leases: ['ADMIN', 'CUSTOMER'],
  'lease-cancellations': ['ADMIN', 'CUSTOMER'],
  rentals: ['ADMIN', 'CUSTOMER'],
  'rental-cancellations': ['ADMIN', 'CUSTOMER'],
  maintenance: ['ADMIN', 'CUSTOMER'],
  quotations: ['ADMIN'],
  'quote-analysis': ['ADMIN'],
  contracts: ['ADMIN'],
  invoicing: ['ADMIN'],
  reports: ['ADMIN'],
};

export class RBAC {
  constructor(private role: Role, private userId: string) {}

  isAdmin(): boolean {
    return this.role === 'ADMIN';
  }

  isCustomer(): boolean {
    return this.role === 'CUSTOMER';
  }

  canAccess(module: ModuleKey): boolean {
    return MODULE_ACCESS[module]?.includes(this.role) ?? false;
  }

  canPerform(action: Action, module: ModuleKey): boolean {
    if (!this.canAccess(module)) return false;

    // CUSTOMER-specific restrictions
    if (this.isCustomer()) {
      // Customers can only create/view own records in certain modules
      if (module === 'maintenance') return action === 'view' || action === 'create' || action === 'edit';
      if (module === 'lease-cancellations' || module === 'rental-cancellations') 
        return action === 'view' || action === 'create';
      if (module === 'leases' || module === 'rentals') 
        return action === 'view';
    }

    // ADMIN can do anything
    return this.isAdmin();
  }

  filterOwn<T extends { customerId?: string }>(list: T[]): T[] {
    if (this.isAdmin()) return list;
    return list.filter((item) => item.customerId === this.userId);
  }

  requireAdmin(): void {
    if (!this.isAdmin()) throw new Error('ADMIN role required');
  }

  requireOwnership(customerId: string): void {
    if (this.isAdmin()) return;
    if (this.userId !== customerId) throw new Error('Ownership check failed');
  }
}
