'use client';

import Link from 'next/link';
import { LogOut, X } from 'lucide-react';
import { Brand } from '@/components/ui/brand';
import { navigation, roleNames } from '@/config/navigation';
import type { User } from '@/types/api';

interface WorkspaceNavigationProps {
  user: User;
  pathname: string;
  busy: boolean;
  error: string;
  onLogout: () => void;
  onClose?: () => void;
}

export function WorkspaceNavigation({ user, pathname, busy, error, onLogout, onClose }: WorkspaceNavigationProps) {
  const items = navigation.filter(item => item.roles.includes(user.role));
  const name = [user.first_name, user.last_name].filter(Boolean).join(' ') || user.username;

  return <>
    <div className="sidebar-brand">
      <Link href="/dashboard" aria-label="Hubin beranda" onClick={onClose}><Brand /></Link>
      {onClose && <button type="button" className="icon-button" aria-label="Tutup menu" onClick={onClose}><X size={20} /></button>}
    </div>
    <div className="side-context"><span className="eyebrow">Ruang kerja</span><span>{roleNames[user.role]}</span></div>
    <nav aria-label="Navigasi dashboard">
      {items.map(({ slug, label, icon: Icon }) => {
        const href = slug ? `/dashboard/${slug}` : '/dashboard';
        const active = pathname === href;
        return <Link key={href} className={`nav-link${active ? ' active' : ''}`} href={href} aria-current={active ? 'page' : undefined} onClick={onClose}>
          <Icon size={18} strokeWidth={1.6} aria-hidden="true" /><span>{label}</span>{active && <i aria-hidden="true" />}
        </Link>;
      })}
    </nav>
    <div className="sidebar-bottom">
      <div className="identity"><span className="avatar" aria-hidden="true">{name?.[0] || 'H'}</span><div><strong>{name}</strong><small>{roleNames[user.role]}</small></div></div>
      <button type="button" className="nav-link logout" onClick={onLogout} disabled={busy}><LogOut size={18} aria-hidden="true" />{busy ? 'Keluar…' : 'Keluar'}</button>
      {error && <small className="form-error" role="alert">{error}</small>}
    </div>
  </>;
}
