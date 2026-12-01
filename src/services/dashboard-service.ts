import {api} from './api-client';
import type {DashboardStats,Notice} from '@/types/api';
export const dashboardService={ statistics:async()=> (await api<DashboardStats>('/dashboard/statistics')).data,
  notices:()=>api<Notice[]>('/notification?page=1&limit=10'),
  unread:async()=> (await api<{unread:number}>('/notification/unread-count')).data.unread,
  readAll:()=>api('/notification/read-all',{method:'PUT'}),
  read:(id:string)=>api(`/notification/${encodeURIComponent(id)}/read`,{method:'PUT'})
};
