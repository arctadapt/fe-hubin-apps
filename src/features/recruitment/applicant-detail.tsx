'use client';
import { useState, useRef } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Download } from 'lucide-react';
import { Dialog } from '@/components/ui/dialog';
import { Empty, ErrorState, Loading } from '@/components/ui/state';
import { recruitmentService } from '@/services/recruitment-service';
import { displayValue, valueAt } from '@/utils/record';
import { statusNames } from '@/utils/format';
import type { DataRecord } from '@/types/api';
const sections = [
  {key:'expertises',label:'Keahlian'}, {key:'educations',label:'Pendidikan'}, {key:'certifications',label:'Sertifikasi'}, {key:'work_experiences',label:'Pengalaman kerja'}, {key:'organization_experiences',label:'Pengalaman organisasi'}
];
const visibleFields = ['name','title','institution','school','degree','major','company_name','company','organization','organization_name','position','description','start_date','end_date','issuer','issued_date','certificate_name','school_name','field_of_study','education_level','level_education','certification_name','certification_body','date','location'];
function records(value:unknown):DataRecord[]{return Array.isArray(value)?value.filter((v):v is DataRecord=>!!v&&typeof v==='object'):[];}
function DocumentButton({document}:{document:DataRecord}){
  const [busy,setBusy]=useState(false),[error,setError]=useState('');const lock=useRef(false);
  async function download(){if(lock.current||typeof document.id!=='string')return;lock.current=true;setBusy(true);setError('');try{const blob=await recruitmentService.document(document.id);const url=URL.createObjectURL(blob);const link=window.document.createElement('a');link.href=url;link.download=typeof document.file_name==='string'?document.file_name.replace(/[\\/]/g,'_'):'dokumen';window.document.body.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}catch{setError('Gagal mengunduh dokumen.');}finally{lock.current=false;setBusy(false);}}
  return <div className="recruitment-row"><span>{displayValue(document,'file_name')}<small className="muted">{displayValue(document,'type')}</small>{error&&<small role="alert" className="form-error">{error}</small>}</span><button className="secondary" disabled={busy||typeof document.id!=='string'} onClick={()=>void download()}><Download size={15}/>{busy?'Memuat…':'Unduh'}</button></div>;
}
export function ApplicantDetailDialog({jobId,userId,ownerId,onClose}:{jobId:string;userId:string;ownerId:string;onClose:()=>void}){
  const result=useQuery({queryKey:['recruitment',ownerId,'candidate',jobId,userId],queryFn:({signal})=>recruitmentService.applicant(jobId,userId,signal)});
  const row=result.data?.data;
  return <Dialog title="Detail kandidat" onClose={onClose} wide><div className="dialog-body">{result.isPending?<Loading/>:result.isError||!row?.apply?<ErrorState message="Detail lamaran tidak tersedia." onRetry={()=>void result.refetch()}/>:<><div className="candidate-heading"><div><p className="eyebrow">Profil kandidat</p><h2>{displayValue(row,'first_name')} {displayValue(row,'last_name')}</h2></div><span className="recruitment-status" data-status={row.apply.status}>{statusNames[row.apply.status]||row.apply.status}</span></div><div className="detail-grid candidate-contact">{[['email','Email'],['phone','Telepon'],['username','Username']].map(([key,label])=><div className="detail-field" key={key}><span className="muted">{label}</span><p>{displayValue(row,key)}</p></div>)}</div>{sections.map(s=><section className="candidate-section" key={s.key}><h3>{s.label}</h3>{records(row[s.key]).length?records(row[s.key]).map((item,i)=><div key={String(item.id||i)} className="candidate-item">{visibleFields.filter(k=>item[k]!=null&&item[k]!=='').map(k=><p key={k}><span className="muted">{k.replace(/_/g,' ')}: </span>{displayValue(item,k)}</p>)}</div>):<p className="muted">Belum ada data.</p>}</section>)}<section className="candidate-section"><h3>Jawaban lamaran</h3>{records(row.apply.answers).length?records(row.apply.answers).map((answer,i)=><div className="candidate-item" key={String(answer.id||i)}><strong>{displayValue(answer,'title')}</strong><p>{String(valueAt(answer,'UserAnswer.answer')??valueAt(answer,'user_answer.answer')??valueAt(answer,'user_answers.answer')??'—')}</p></div>):<Empty message="Tidak ada jawaban tambahan."/>}</section><section className="candidate-section"><h3>Dokumen pendukung</h3>{records(row.apply.documents).length?records(row.apply.documents).map((doc,i)=><DocumentButton key={String(doc.id||i)} document={doc}/>):<Empty message="Tidak ada dokumen."/>}</section></>}</div></Dialog>;
}
