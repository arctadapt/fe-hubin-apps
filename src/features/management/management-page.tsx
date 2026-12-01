'use client';
import { useState, type FormEvent } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Plus, Search, SlidersHorizontal } from 'lucide-react';
import { resources } from '@/config/resources';
import { navigation } from '@/config/navigation';
import { createActions, filtersFor, rowActions, relatedList } from '@/config/management';
import { useSession } from '@/hooks/use-session';
import { listResource } from '@/services/resource-service';
import { Empty, ErrorState } from '@/components/ui/state';
import { Skeleton } from '@/components/ui/skeleton';
import { DataTable, Pager } from '@/components/ui/data-table';
import { Dialog } from '@/components/ui/dialog';
import { ActionDialog } from './action-dialog';
import { RelatedDialog } from './related-dialog';
import type { Action, RelatedList } from '@/types/management';
import type { DataRecord } from '@/types/api';
import { displayValue } from '@/utils/record';
export default function ManagementPage({ section }: {
    section: string;
}) {
    const { user } = useSession();
    const resource = resources[section];
    const filters = user ? filtersFor(section, user.role) : [];
    const [selected, setSelected] = useState<Record<string, string>>(() => Object.fromEntries(filters.map(f => [f.key, f.options[0].value])));
    const [page, setPage] = useState(1), [input, setInput] = useState(''), [search, setSearch] = useState('');
    const [action, setAction] = useState<Action | null>(null), [related, setRelated] = useState<RelatedList | null>(null), [detail, setDetail] = useState<DataRecord | null>(null), [notice, setNotice] = useState('');
    const client = useQueryClient();
    const allowed = !!user && !!resource && resource.roles.includes(user.role);
    const result = useQuery({ queryKey: ['resource', user?.id, section, page, search, selected], queryFn: ({ signal }) => listResource(resource, page, search, signal, selected), enabled: allowed });
    if (!user)
        return null;
    if (!allowed)
        return <ErrorState message="Halaman tidak tersedia untuk role ini."/>;
    const title = navigation.find(n => n.slug === section)?.label || section;
    const create = createActions(section, user.role);
    const rows = Array.isArray(result.data?.data) ? result.data.data : [];
    function submit(e: FormEvent) { e.preventDefault(); setPage(1); setSearch(input.trim()); }
    function success() { setAction(null); setNotice('Perubahan berhasil disimpan.'); void client.invalidateQueries({ queryKey: ['resource'] }); void client.invalidateQueries({ queryKey: ['dashboard'] }); void client.invalidateQueries({ queryKey: ['related'] }); if (page > 1 && rows.length === 1)
        setPage(p => p - 1); }
    function actions(row: DataRecord) { const related = relatedList(section, user!.role, row); return <><button className="text-button" onClick={() => setDetail(row)}>Detail</button>{related && <button className="text-button" onClick={() => setRelated(related)}>{related.title}</button>}{rowActions(section, user!.role, row, selected, user!.id).map(a => <button key={a.label} className={`text-button${a.method === 'DELETE' ? ' destructive' : ''}`} onClick={() => { setNotice(''); setAction(a); }}>{a.label}</button>)}</>; }
    const description = section === 'users' && user.role === 'Hubin' ? 'Daftar akun alumni yang dapat diakses petugas Hubin.' : 'Kelola data dan aktivitas melalui Hubin.';
    const detailColumns = [...resource.columns, ...(['events', 'announcements'].includes(section) ? [{ key: 'description', label: 'Deskripsi' }] : []), ...(section === 'users' || section === 'companies' ? [{ key: 'phone', label: 'Telepon' }] : [])];
    return <><div className="page-heading"><div><p className="eyebrow">Ruang kerja / Pengelolaan</p><h1>{title}</h1><p className="muted">{description}</p></div><div className="heading-actions">{create.map((a, i) => <button key={a.label} className={i === 0 ? 'primary' : 'secondary'} onClick={() => { setNotice(''); setAction(a); }}>{i === 0 && <Plus size={17}/>} {a.label}</button>)}</div></div>{notice && <p className="management-success" role="status">{notice}</p>}<section className="panel resource-panel"><div className="section-head"><div><h2>Daftar {title.toLowerCase()}</h2><p className="muted">{result.data?.meta ? `${result.data.meta.total} data ditemukan` : 'Data dari Hubin API'}</p></div>{resource.search && <form className="search" onSubmit={submit}><Search size={16}/><input value={input} onChange={e => setInput(e.target.value)} placeholder="Cari data" aria-label={`Cari ${title}`}/><button className="secondary" type="submit">Cari</button></form>}</div>{filters.length > 0 && <div className="management-filters"><SlidersHorizontal size={16}/>{filters.map(f => <label key={f.key}>{f.label}<select value={selected[f.key] ?? f.options[0].value} onChange={e => { setSelected(old => ({ ...old, [f.key]: e.target.value })); setPage(1); }}>{f.options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}</select></label>)}</div>}{result.isPending ? <Skeleton count={5} /> : result.isError ? <ErrorState message="Gagal memuat data" onRetry={() => void result.refetch()}/> : rows.length ? <DataTable rows={rows} columns={resource.columns} actions={actions}/> : <Empty message="Tidak ada data yang sesuai."/>}{result.data?.meta && <Pager meta={result.data.meta} page={page} onChange={setPage}/>}</section>{action && <ActionDialog action={action} onClose={() => setAction(null)} onSuccess={success}/>}{related && <RelatedDialog list={related} userId={user.id} onClose={() => setRelated(null)}/>}{detail && <Dialog title={`Detail ${title.toLowerCase()}`} onClose={() => setDetail(null)}><div className="dialog-body detail-grid">{detailColumns.map(c => <div className="detail-field" key={c.key}><span className="muted">{c.label}</span><p>{displayValue(detail, c.key)}</p></div>)}</div></Dialog>}</>;
}
