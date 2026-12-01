'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Bell, Menu } from 'lucide-react';
import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useSession } from '@/hooks/use-session';
import { navigation } from '@/config/navigation';
import { dashboardService } from '@/services/dashboard-service';
import { ErrorState, Loading } from '@/components/ui/state';
import { WorkspaceNavigation } from './workspace-navigation';
import { MobileNavigation } from './mobile-navigation';

export default function Workspace({ children }: { children: ReactNode }) {
  const { user, loading, error, logout, restore } = useSession();
  const router = useRouter();
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [logoutError, setLogoutError] = useState('');
  const [busy, setBusy] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const unread = useQuery({ queryKey: ['unread', user?.id], queryFn: dashboardService.unread, enabled: !!user });

  useEffect(() => { if (!loading && !user && !error) router.replace('/login'); }, [loading, user, error, router]);
  useEffect(() => { close(); }, [path, close]);

  if (loading) return <main className="center-page"><Loading /></main>;
  if (!user) return <main className="center-page">{error ? <ErrorState message={error} onRetry={() => void restore()} /> : <Loading />}</main>;

  const current = navigation.find(item => item.roles.includes(user.role) && path === (item.slug ? `/dashboard/${item.slug}` : '/dashboard'));
  async function signOut() {
    setBusy(true);
    setLogoutError('');
    try { await logout(); close(); router.replace('/login'); }
    catch { setLogoutError('Gagal keluar. Coba lagi.'); }
    finally { setBusy(false); }
  }
  const navProps = { user, pathname: path, busy, error: logoutError, onLogout: () => void signOut() };
  const unreadCount = unread.data ?? 0;

  return <div className="workspace">
    <a href="#main-content" className="skip-link">Lewati ke konten utama</a>
    <aside className="sidebar"><WorkspaceNavigation {...navProps} /></aside>
    <MobileNavigation open={open} onClose={close}><WorkspaceNavigation {...navProps} onClose={close} /></MobileNavigation>
    <div className="workspace-main">
      <header className="topbar">
        <div className="topbar-title"><button type="button" className="icon-button mobile-menu" aria-label="Buka menu" aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(true)}><Menu size={22} /></button><span>Hubin <span className="muted">/</span> {current?.label || 'Ruang kerja'}</span></div>
        <Link href="/dashboard/notifications" className="icon-button notice-button" aria-label={`Notifikasi${unreadCount ? `, ${unreadCount} belum dibaca` : ''}`}><Bell size={20} />{unreadCount > 0 && <b aria-hidden="true">{unreadCount > 99 ? '99+' : unreadCount}</b>}</Link>
      </header>
      <main id="main-content" tabIndex={-1} className="main-content"><div key={path} className="page-enter">{children}</div></main>
    </div>
  </div>;
}
