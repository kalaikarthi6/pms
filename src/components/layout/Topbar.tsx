'use client';

import { useSession } from '@/hooks/useSession';
import { useRouter } from 'next/navigation';

export function Topbar() {
  const router = useRouter();
  const { session } = useSession();

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/login');
  };

  return (
    <header className="topbar">
      <div className="brand">
        <div className="brand-avatar">A</div>
        <div className="brand-info">
          <div className="brand-company">AUM SOL CORP</div>
          <div className="brand-portal">Property Management</div>
        </div>
      </div>

      <div className="topbar-actions">
        {session && (
          <div className="topbar-user">
            <span>{session.name}</span>
            <span className="user-role-badge">{session.role}</span>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
