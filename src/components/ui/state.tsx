import { AlertCircle, Inbox, LoaderCircle } from 'lucide-react';

export function Loading() {
  return <div className="state" role="status"><LoaderCircle className="spin" size={22} aria-hidden="true" /><span>Memuat data…</span></div>;
}
export function Empty({ message = 'Belum ada data' }: { message?: string }) {
  return <div className="state state-empty"><span className="state-icon"><Inbox size={24} aria-hidden="true" /></span><p>{message}</p></div>;
}
export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return <div className="state state-error" role="alert"><span className="state-icon"><AlertCircle size={24} aria-hidden="true" /></span><p>{message}</p>{onRetry && <button className="secondary" type="button" onClick={onRetry}>Coba lagi</button>}</div>;
}
