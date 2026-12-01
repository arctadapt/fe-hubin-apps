'use client';
import { useEffect, useRef, useId, type ReactNode } from 'react';
import { X } from 'lucide-react';
export function Dialog({ title, children, onClose, busy = false, wide = false }: {
    title: string;
    children: ReactNode;
    onClose: () => void;
    busy?: boolean;
    wide?: boolean;
}) {
    const ref = useRef<HTMLDialogElement>(null);
    const heading = useId();
    useEffect(() => { const dialog = ref.current; if (dialog && !dialog.open)
        dialog.showModal(); return () => { if (dialog?.open)
        dialog.close(); }; }, []);
    return <dialog ref={ref} aria-labelledby={heading} className={`management-dialog${wide ? ' wide' : ''}`} onCancel={e => { e.preventDefault(); if (!busy)
        onClose(); }}><header className="dialog-head"><h2 id={heading}>{title}</h2><button type="button" className="icon-button" aria-label="Tutup dialog" disabled={busy} onClick={onClose}><X size={20}/></button></header>{children}</dialog>;
}
