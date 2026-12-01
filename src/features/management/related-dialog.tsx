'use client';
import { useState, useRef } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Dialog } from '@/components/ui/dialog';
import { DataTable, Pager } from '@/components/ui/data-table';
import { Empty, ErrorState, Loading } from '@/components/ui/state';
import { fetchRelated, setPresence, performAction } from '@/services/management-service';
import { ApiError } from '@/services/api-client';
import { valueAt } from '@/utils/record';
import type { RelatedList, Action } from '@/types/management';
import type { DataRecord } from '@/types/api';
export function RelatedDialog({ list, userId, onClose }: {
    list: RelatedList;
    userId: string;
    onClose: () => void;
}) {
    const [page, setPage] = useState(1), [busy, setBusy] = useState(false), [error, setError] = useState(''), [confirm, setConfirm] = useState<Action | null>(null);
    const lock = useRef(false);
    const client = useQueryClient();
    const key = ['related', userId, list.path];
    const result = useQuery({ queryKey: [...key, page], queryFn: ({ signal }) => fetchRelated(list.path, page, signal) });
    const data = result.data?.data;
    const raw = list.kind === 'participants' && !Array.isArray(data) ? data?.participants : data;
    const rows = Array.isArray(raw) ? raw as DataRecord[] : [];
    const emptyActivity = list.kind === 'activity' && result.error instanceof ApiError && result.error.status === 404;
    async function run(fn: () => Promise<unknown>) { if (lock.current)
        return; lock.current = true; setBusy(true); setError(''); try {
        await fn();
        setConfirm(null);
        await client.invalidateQueries({ queryKey: key });
        await client.invalidateQueries({ queryKey: ['dashboard'] });
    }
    catch (e) {
        setError(e instanceof Error ? e.message : 'Operasi gagal');
    }
    finally {
        lock.current = false;
        setBusy(false);
    } }
    function actions(row: DataRecord) {
        if (typeof row.id !== 'string')
            return null;
        const id = encodeURIComponent(row.id);
        if (list.kind === 'activity')
            return <button className="text-button destructive" disabled={busy} onClick={() => setConfirm({ label: 'Hapus log', title: 'Hapus log', path: `/user/activity/${id}`, method: 'DELETE', confirm: 'Hapus catatan aktivitas ini?' })}>Hapus</button>;
        const present = valueAt(row, 'event_participants.presence') === true;
        return <><button className="text-button" disabled={busy} onClick={() => void run(() => setPresence(list.eventId!, String(row.id), !present))}>{present ? 'Tandai tidak hadir' : 'Tandai hadir'}</button><button className="text-button destructive" disabled={busy} onClick={() => setConfirm({ label: 'Keluarkan', title: 'Keluarkan peserta', path: `/event/${list.eventId}/participant/${id}`, method: 'DELETE', confirm: 'Keluarkan peserta dari event?' })}>Keluarkan</button></>;
    }
    return <Dialog title={list.title} wide busy={busy} onClose={onClose}><div className="dialog-body">{error && <p className="management-alert" role="alert">{error}</p>}{confirm && <div className="inline-confirm"><p>{confirm.confirm}</p><div className="row-actions"><button className="secondary" disabled={busy} onClick={() => setConfirm(null)}>Batal</button><button className="danger-button" disabled={busy} onClick={() => void run(() => performAction(confirm))}>{confirm.label}</button></div></div>}{result.isPending ? <Loading /> : result.isError && !emptyActivity ? <ErrorState message="Gagal memuat data" onRetry={() => void result.refetch()}/> : rows.length ? <DataTable columns={list.columns} rows={rows} actions={actions}/> : <Empty />}{result.data?.meta && <Pager meta={result.data.meta} page={page} onChange={setPage}/>}</div></Dialog>;
}
