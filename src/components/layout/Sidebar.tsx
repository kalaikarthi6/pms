'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRBAC } from '@/hooks/useRBAC';

const NAV_SECTIONS = [
  {
    phase: 'OVERVIEW',
    items: [
      { href: '/dashboard', label: 'Dashboard' },
    ],
  },
  {
    phase: 'MASTER (CORE)',
    items: [
      { href: '/customers', label: 'Customers', adminOnly: true },
      { href: '/properties', label: 'Properties', adminOnly: true },
      { href: '/vendors', label: 'Vendors', adminOnly: true },
    ],
  },
  {
    phase: 'AGREEMENTS',
    items: [
      { href: '/leases', label: 'Leases' },
      { href: '/lease-cancellations', label: 'Cancellations' },
      { href: '/rentals', label: 'Rentals' },
      { href: '/rental-cancellations', label: 'Cancellations' },
    ],
  },
  {
    phase: 'OPERATIONS',
    items: [
      { href: '/maintenance', label: 'Maintenance' },
      { href: '/quotations', label: 'Quotations', adminOnly: true },
      { href: '/quote-analysis', label: 'Quote Analysis', adminOnly: true },
      { href: '/contracts', label: 'Contracts', adminOnly: true },
    ],
  },
  {
    phase: 'FINANCE',
    items: [
      { href: '/invoicing', label: 'Invoicing', adminOnly: true },
    ],
  },
  {
    phase: 'ANALYTICS',
    items: [
      { href: '/reports', label: 'Reports', adminOnly: true },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const { isAdmin } = useRBAC();

  const isActive = (href: string) => pathname.startsWith(href);

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="sidebar-avatar">A</div>
        <div className="sidebar-brand-text">
          <h3 className="sidebar-brand-title">AUM Sol</h3>
          <p className="sidebar-brand-subtitle">Property PMS</p>
        </div>
      </div>

      {NAV_SECTIONS.map((section) => (
        <nav key={section.phase} className="nav-section">
          <div className="phase-group">{section.phase}</div>
          {section.items
            .filter((item) => !item.adminOnly || isAdmin)
            .map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-item ${isActive(item.href) ? 'active' : ''}`}
              >
                {item.label}
              </Link>
            ))}
        </nav>
      ))}
    </aside>
  );
}
