'use client';
import { useState, type FormEvent } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Plus, Search } from 'lucide-react';
import { recruitmentService } from '@/services/recruitment-service';
import { jobAction } from '@/config/recruitment';
import { Empty, ErrorState, Loading } from '@/components/ui/state';
import { DataTable, Pager } from '@/components/ui/data-table';
import { ActionDialog } from '@/features/management/action-dialog';
import { JobDetail } from './job-detail';
import type { Action } from '@/types/management';
export function CompanyJobsPage({userId}:{userId:string}){
  const [page,setPage]=useState(1),[input,setInput]=useState(''),[search,setSearch]=useState('');
  const [filters,setFilters]=useState<Record<string,string>>({});const [selected,setSelected]=useState<string|null>(null);const [action,setAction]=useState<Action|null>(null);const [notice,setNotice]=useState('');const client=useQueryClient();
  const company=useQuery({queryKey:['company-profile',userId],queryFn:({signal})=>recruitmentService.profile(userId,signal)});
  const categories=useQuery({queryKey:['recruitment',userId,'categories'],queryFn:({signal})=>recruitmentService.categories(signal)});
  const companyId=company.data?.id;
  const jobs=useQuery({queryKey:['recruitment',userId,'jobs',companyId,page,search,filters],queryFn:({signal})=>recruitmentService.jobs(companyId!,page,search,filters,signal),enabled:!!companyId});
  function filter(key:string,value:string){setFilters(old=>({...old,[key]:value}));setPage(1);}
  function submit(e:FormEvent){e.preventDefault();setSearch(input.trim());setPage(1);}
  function openAction(next:Action){setNotice('');setAction(next);}
  function success(){if(action?.method==='DELETE'&&action.path===`/loker/job/${encodeURIComponent(selected||'')}`){setSelected(null);if(page>1)setPage(p=>p-1);}setAction(null);setNotice('Perubahan berhasil disimpan.');void client.invalidateQueries({queryKey:['recruitment',userId]});void client.invalidateQueries({queryKey:['dashboard']});}
  const rows=jobs.data?.data?.filter(job=>job.company_id===companyId)||[];
  return <>{notice&&<p className="management-success" role="status">{notice}</p>}{company.isPending?<Loading/>:company.isError||!companyId?<ErrorState message="Profil perusahaan tidak tersedia. Lowongan tidak dapat dikelola." onRetry={()=>void company.refetch()}/>:selected?<JobDetail key={selected} jobId={selected} companyId={companyId} userId={userId} categories={categories.data||[]} onBack={()=>setSelected(null)} onAction={openAction}/>:<><div className="page-heading"><div><p className="eyebrow">Ruang kerja / Rekrutmen</p><h1>Lowongan perusahaan</h1><p className="muted">Kelola peluang kerja dan kandidat {company.data?.company_name}.</p></div><button className="primary" disabled={!categories.data?.length} onClick={()=>openAction(jobAction(categories.data||[]))}><Plus size={17}/> Buat lowongan</button></div>
  {categories.isError?<ErrorState message="Kategori gagal dimuat." onRetry={()=>void categories.refetch()}/>:categories.isSuccess&&!categories.data.length?<p className="management-alert">Belum ada kategori pekerjaan. Hubungi administrator sebelum membuat lowongan.</p>:null}
  <section className="panel recruitment-panel"><div className="section-head"><div><h2>Daftar lowongan</h2><p className="muted">{jobs.data?.meta?.total??'—'} lowongan perusahaan</p></div><form className="search" onSubmit={submit}><Search size={16}/><input value={input} onChange={e=>setInput(e.target.value)} placeholder="Cari lowongan" aria-label="Cari lowongan"/><button className="secondary" type="submit">Cari</button></form></div><div className="management-filters"><label>Kategori<select value={filters.category_id||''} onChange={e=>filter('category_id',e.target.value)}><option value="">Semua</option>{categories.data?.map(c=><option key={c.id} value={c.id}>{c.category_name}</option>)}</select></label><label>Penempatan<select value={filters.placement||''} onChange={e=>filter('placement',e.target.value)}><option value="">Semua</option><option value="on_site">On-site</option><option value="remote">Remote</option></select></label><label>Status<select value={filters.is_active||''} onChange={e=>filter('is_active',e.target.value)}><option value="">Semua</option><option value="true">Aktif</option><option value="false">Nonaktif</option></select></label></div>
  {jobs.isPending?<Loading/>:jobs.isError?<ErrorState message="Lowongan gagal dimuat." onRetry={()=>void jobs.refetch()}/>:rows.length?<DataTable rows={rows} columns={[{key:'title',label:'Lowongan'},{key:'position',label:'Posisi'},{key:'placement',label:'Penempatan'},{key:'end_date',label:'Batas lamaran'},{key:'isActive',label:'Aktif'}]} actions={row=><button className="text-button" onClick={()=>setSelected(String(row.id))}>Kelola lowongan ↗</button>}/>:<Empty message="Tidak ada lowongan yang sesuai."/>}{jobs.data?.meta&&<Pager meta={jobs.data.meta} page={page} onChange={setPage}/>}</section></>}{action&&<ActionDialog action={action} onClose={()=>setAction(null)} onSuccess={success}/>}</>;
}
