'use client';

import { useEffect, useRef, type ReactNode } from 'react';

interface MobileNavigationProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
}

/** Native modal dialog provides focus trapping and background inertness. */
export function MobileNavigation({ open, onClose, children }: MobileNavigationProps) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previousOverflow; };
  }, [open]);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 741px)');
    const handleResize = () => { if (desktop.matches && open) onClose(); };
    handleResize();
    desktop.addEventListener('change', handleResize);
    return () => desktop.removeEventListener('change', handleResize);
  }, [open, onClose]);

  return <dialog id="mobile-navigation" ref={ref} className="navigation-drawer" aria-label="Menu ruang kerja"
    onCancel={event => { event.preventDefault(); onClose(); }}
    onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
    <div className="drawer-content">{children}</div>
  </dialog>;
}
