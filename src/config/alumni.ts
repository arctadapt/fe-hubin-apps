import type {Action,Field} from '@/types/management';
import type {AlumniDocument,AlumniProfile,ProfileEntry} from '@/types/alumni';
import type {Job} from '@/types/recruitment';
const text=(key:string,label:string,max:number,min=2):Field=>({key,label,max,min});
const dates:Field[]=[{key:'start_date',label:'Tanggal mulai',kind:'date'},{key:'end_date',label:'Tanggal selesai',kind:'date',optional:true}];
const desc:Field={key:'description',label:'Deskripsi',kind:'textarea',max:500,optional:true};
const sections=[
 {key:'expertises',path:'expertise',label:'Keahlian',title:'name',fields:[text('name','Keahlian',50)]},
 {key:'educations',path:'education',label:'Pendidikan',title:'institution',fields:[text('level_education','Jenjang',10),text('major','Jurusan',20),text('institution','Institusi',50),dates[0],{...dates[1],optional:false}]},
 {key:'certifications',path:'certification',label:'Sertifikasi',title:'name',fields:[text('name','Nama sertifikasi',50),{...text('institution','Penerbit',100),optional:true},...dates,desc]},
 {key:'work_experiences',path:'work-experience',label:'Pengalaman kerja',title:'position',fields:[text('position','Posisi',50),text('company_name','Perusahaan',100),...dates,desc]},
 {key:'organization_experiences',path:'organization-experience',label:'Organisasi',title:'organization_name',fields:[text('organization_name','Organisasi',100),text('position','Posisi',50),...dates,desc]},
] as const;
export const profileSections=sections;
export type ProfileSection=typeof sections[number];
export function entryAction(section:ProfileSection,entry?:ProfileEntry):Action{
 const fields:Field[]=[...section.fields];
 const activeKey=section.key==='work_experiences'?'isContributing':section.key==='organization_experiences'||section.key==='certifications'?'is_active':undefined;
 // Existing active/finished state cannot reliably be changed with the current backend.
 if(entry&&activeKey){const idx=fields.findIndex(f=>f.key==='end_date');if(idx>=0){if(entry.end_date)fields[idx]={...fields[idx],optional:false};else fields.splice(idx,1);}}
 return {label:entry?'Edit':'Tambah',title:`${entry?'Edit':'Tambah'} ${section.label.toLowerCase()}`,method:entry?'PUT':'POST',path:`/alumni/${section.path}${entry?`/${encodeURIComponent(entry.id)}`:''}`,fields,initial:entry,
 hint:entry&&activeKey?'Status aktif dan tanggal selesai yang masih kosong tidak dapat diubah pada versi API ini.':undefined,
 validate:values=>typeof values.start_date==='string'&&typeof values.end_date==='string'&&values.end_date&&values.end_date<=values.start_date?{end_date:'Tanggal selesai harus setelah tanggal mulai.'}:{} as Record<string,string>,
 buildPayload:values=>({...values,...(!entry&&activeKey?{[activeKey]:!values.end_date}:{}),...(entry&&section.key==='work_experiences'?{isContributing:!!entry.isContributing}: {})})};
}
export const removeEntry=(section:ProfileSection,entry:ProfileEntry):Action=>({label:'Hapus',title:`Hapus ${section.label.toLowerCase()}`,method:'DELETE',path:`/alumni/${section.path}/${encodeURIComponent(entry.id)}`,confirm:'Hapus data ini dari profil profesional?' });
export function documentAction(doc?:AlumniDocument):Action{return {label:doc?'Ganti dokumen':'Unggah dokumen',title:doc?'Ganti dokumen':'Unggah dokumen',method:doc?'PUT':'POST',path:`/alumni/document${doc?`/${encodeURIComponent(doc.id)}`:''}`,multipart:true,initial:doc,fields:[{key:'type',label:'Jenis dokumen',kind:'select',options:[{value:'cv',label:'CV'},{value:'coverletter',label:'Surat lamaran'}]},{key:'file',label:'File',kind:'file',optional:!!doc,accept:'application/pdf,image/jpeg,image/png,image/webp',hint:'PDF atau gambar, maksimal 4 MB.'}],validate:values=>{const file=values.file;if(file&&typeof file!=='string'&&!['application/pdf','image/jpeg','image/png','image/webp'].includes(file.type))return {file:'Format dokumen tidak didukung.'};return {} as Record<string,string>;}};}
export const removeDocument=(doc:AlumniDocument):Action=>({label:'Hapus',title:'Hapus dokumen',method:'DELETE',path:`/alumni/document/${encodeURIComponent(doc.id)}`,confirm:'Dokumen ini mungkin terlampir pada lamaran sebelumnya. Hapus dokumen dari profil?' });
export const accountAction=(profile:AlumniProfile):Action=>({label:'Edit kontak',title:'Edit kontak',method:'PUT',path:'/auth/update-user',initial:profile,fields:[text('first_name','Nama depan',15,3),text('last_name','Nama belakang',15,3),text('username','Username',15,3),{...text('phone','Telepon',15,3),kind:'tel',pattern:'[0-9]+',optional:true}]});
export function applicationAction(job:Job,docs:AlumniDocument[]):Action{
 const questions=job.jobQuestions??[];const options=(type:string)=>docs.filter(d=>d.type===type).map(d=>({value:d.id,label:d.file_name}));
 const fields:Field[]=[{key:'cv',label:'CV',kind:'select',optional:true,options:options('cv')},{key:'coverletter',label:'Surat lamaran',kind:'select',optional:true,options:options('coverletter')},...questions.map(q=>({key:`answer_${q.id}`,label:q.title,kind:'textarea' as const,max:255,optional:true}))];
 return {label:'Kirim lamaran',title:`Lamar ${job.title}`,path:'/loker/apply',method:'POST',fields,blocked:!docs.length?'Unggah dokumen di Profil saya terlebih dahulu.':undefined,hint:'Pilih minimal satu dokumen. Jawab pertanyaan yang relevan sebelum mengirim lamaran.',validate:values=>!values.cv&&!values.coverletter?{cv:'Pilih minimal satu dokumen.'}:{} as Record<string,string>,buildPayload:values=>({job_id:job.id,user_answers:questions.flatMap(q=>typeof values[`answer_${q.id}`]==='string'&&String(values[`answer_${q.id}`]).trim()?[{job_question_id:q.id,answer:String(values[`answer_${q.id}`]).trim()}]:[]),documents:['cv','coverletter'].flatMap(k=>values[k]?[{document_id:values[k]}]:[])})};
}
export const wishlistAction=(job:Job,saved:boolean):Action=>({label:saved?'Hapus dari tersimpan':'Simpan lowongan',title:saved?'Hapus dari tersimpan':'Simpan lowongan',method:'POST',path:'/loker/wishlist',confirm:saved?'Hapus lowongan dari daftar tersimpan?':'Tambahkan lowongan ke daftar tersimpan?',buildPayload:()=>({job_id:job.id})});
export const withdrawAction=(id:string):Action=>({label:'Tarik lamaran',title:'Tarik lamaran',method:'DELETE',path:`/loker/apply/${encodeURIComponent(id)}`,confirm:'Tarik lamaran ini? Lamaran akan dihapus dari riwayat aktif.'});
export const joinEventAction=(id:string):Action=>({label:'Daftar event',title:'Daftar event',method:'POST',path:'/event/participant',confirm:'Daftar sebagai peserta event ini?',buildPayload:()=>({event_id:id})});
