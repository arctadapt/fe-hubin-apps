'use client';
import {useState,type FormEvent} from 'react';
import {useQuery,useQueryClient} from '@tanstack/react-query';
import {Search,ChevronLeft,ChevronRight} from 'lucide-react';
import {navigation} from '@/config/navigation';
import {resources} from '@/config/resources';
import {listResource} from '@/services/resource-service';
import {dashboardService} from '@/services/dashboard-service';
import {useSession} from '@/hooks/use-session';
import {Empty,ErrorState,Loading} from '@/components/ui/state';
import {date,statusNames} from '@/utils/format';
import type {DataRecord} from '@/types/api';
function valueAt(row:DataRecord,key:string):unknown{return key.split('.').reduce<unknown>((acc,k)=>acc&&typeof acc==='object'?(acc as DataRecord)[k]:undefined,row);}
function display(row:DataRecord,key:string){const v=valueAt(row,key);if(v==null)return '—';if(typeof v==='string')return key.endsWith('At')||key.endsWith('_date')?date(v):key==='status'?statusNames[v]||v:v;if(typeof v==='number')return String(v);if(typeof v==='boolean')return v?'Ya':'Tidak';return '—';}
export default function ResourcePage({section}:{section:string}){const {user}=useSession();const resource=resources[section];const [page,setPage]=useState(1),[input,setInput]=useState(''),[search,setSearch]=useState(''),[actionError,setActionError]=useState(''),[busy,setBusy]=useState(false);const client=useQueryClient();const allowed=!!user&&!!resource&&resource.roles.includes(user.role);const result=useQuery({queryKey:['resource',user?.id,section,page,search],queryFn:({signal})=>listResource(resource,page,search,signal),enabled:allowed});
 if(!user)return null;
 if(section==='profile')return <><div className="page-heading"><div><h1>Profil saya</h1><p className="muted">Informasi akun Hubin</p></div></div><section className="panel profile-panel"><span className="avatar large">{user.first_name?.[0]||'H'}</span><h2>{user.first_name} {user.last_name}</h2><div className="summary-row"><span>Username</span><strong>{user.username}</strong></div><div className="summary-row"><span>Email</span><strong>{user.email}</strong></div><div className="summary-row"><span>Telepon</span><strong>{user.phone||'—'}</strong></div><div className="summary-row"><span>Role</span><strong>{user.role}</strong></div></section></>;
 if(!allowed)return <ErrorState message="Halaman tidak tersedia untuk role ini."/>;
 const title=navigation.find(n=>n.slug===section)?.label||section;const data=result.data?.data;const meta=result.data?.meta;
 function submit(e:FormEvent){e.preventDefault();setPage(1);setSearch(input.trim());}
 async function readAll(){setBusy(true);setActionError('');try{await dashboardService.readAll();await client.invalidateQueries({queryKey:['resource',user?.id,'notifications']});await client.invalidateQueries({queryKey:['notices']});await client.invalidateQueries({queryKey:['unread']});}catch{setActionError('Gagal menandai notifikasi');}finally{setBusy(false);}}
 return <><div className="page-heading"><div><p className="eyebrow">Ruang kerja / {title}</p><h1>{title}</h1><p className="muted">Data dari Hubin API</p></div>{section==='notifications'&&<button className="secondary" disabled={busy} onClick={readAll}>Tandai semua dibaca</button>}</div><section className="panel resource-panel"><div className="section-head"><span className="muted">{meta?`${meta.total} data`:'Daftar data'}</span>{resource.search&&<form className="search" onSubmit={submit}><Search size={16}/><input value={input} onChange={e=>setInput(e.target.value)} placeholder="Cari data" aria-label={`Cari ${title}`}/><button className="secondary" type="submit">Cari</button></form>}</div>{actionError&&<p role="alert">{actionError}</p>}{result.isPending?<Loading/>:result.isError?<ErrorState message="Gagal memuat data" onRetry={()=>void result.refetch()}/>:Array.isArray(data)&&data.length?<div className="table-scroll"><table><thead><tr>{resource.columns.map(c=><th key={c.key}>{c.label}</th>)}</tr></thead><tbody>{data.map((row,i)=><tr key={String(row.id||i)}>{resource.columns.map(c=><td key={c.key}>{display(row,c.key)}</td>)}</tr>)}</tbody></table></div>:<Empty/>}{meta&&<div className="pagination"><span>Halaman {meta.page} dari {Math.max(1,meta.total_pages)}</span><div><button className="icon-button" aria-label="Halaman sebelumnya" disabled={page<=1} onClick={()=>setPage(p=>p-1)}><ChevronLeft size={18}/></button><button className="icon-button" aria-label="Halaman berikutnya" disabled={page>=meta.total_pages} onClick={()=>setPage(p=>p+1)}><ChevronRight size={18}/></button></div></div>}</section></>;
}
