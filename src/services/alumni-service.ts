import {api,downloadFile} from './api-client';
import type {AlumniProfile,Application,CareerEvent,Announcement} from '@/types/alumni';
import type {Job} from '@/types/recruitment';
const pageParams=(page:number,search='')=>new URLSearchParams({page:String(page),limit:'10',...(search.trim()?{search:search.trim()}: {})});
export const alumniService={
 profile:(signal?:AbortSignal)=>api<AlumniProfile>('/alumni/me',{signal}),
 jobs(page:number,search:string,filters:Record<string,string>,signal?:AbortSignal){const params=pageParams(page,search);params.set('is_active','true');for(const key of ['category_id','placement'])if(filters[key])params.set(key,filters[key]);return api<Job[]>(`/loker/job?${params}`,{signal});},
 wishlist:(page:number,signal?:AbortSignal)=>api<Job[]>(`/loker/wishlist?${pageParams(page)}`,{signal}),
 async savedIds(signal?:AbortSignal){const ids:string[]=[];let page=1;while(true){const result=await api<Job[]>(`/loker/wishlist?page=${page}&limit=100`,{signal});ids.push(...result.data.map(j=>j.id));if(page>=(result.meta?.total_pages??1))return ids;page++;}},
 applications:(page:number,signal?:AbortSignal)=>api<Application[]>(`/loker/apply?${pageParams(page)}`,{signal}),
 events:(page:number,search:string,signal?:AbortSignal)=>api<CareerEvent[]>(`/event?${pageParams(page,search)}`,{signal}),
 participated:(signal?:AbortSignal)=>api<CareerEvent[]>('/event/participated',{signal}),
 announcements:(page:number,search:string,signal?:AbortSignal)=>api<Announcement[]>(`/announcement?${pageParams(page,search)}`,{signal}),
 announcement:(id:string,signal?:AbortSignal)=>api<Announcement>(`/announcement/${encodeURIComponent(id)}`,{signal}),
 document:(id:string)=>downloadFile(`/alumni/document/${encodeURIComponent(id)}/file`)
};
