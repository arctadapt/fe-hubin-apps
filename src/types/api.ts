export type Role = 'Admin' | 'Hubin' | 'Company' | 'Alumni';
export interface User { id:string; username:string; first_name:string; last_name:string; email:string; phone:string; role:Role }
export interface Pagination {page:number;limit:number;total:number;total_pages:number}
export interface ApiResponse<T> {status:number;message:string;data:T;meta?:Pagination;errors?:{msg:string;path?:string}[]}
export interface ApplyCounts {total:number;pending:number;reviewed:number;approved:number;rejected:number}
export interface DashboardStats {role:Role; applies:ApplyCounts; users?:{total:number;by_role:Record<string,number>};alumni_master?:{total:number;registered:number;unregistered:number;top_majors:{major:string;total:number}[]};jobs?:{total:number;active:number;open:number};events?:number;announcements?:number;categories?:number;companies?:number;open_jobs?:number;wishlist?:number;joined_events?:number;unread_notifications?:number;profile?:Record<string,number>;recent_applies?:{id:string;status:string;createdAt:string;job?:{title:string};user?:{first_name:string;last_name:string}}[]}
export interface Notice {id:string;title:string;message:string;readAt:string|null;createdAt:string}
export type DataRecord = Record<string,unknown>;
