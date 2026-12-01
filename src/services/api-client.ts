import type {ApiResponse} from '@/types/api';
export class ApiError extends Error {constructor(public status:number,message:string,public details:string[]=[]){super(message);this.name='ApiError';}}
let token: string | null = null;
let refreshing: Promise<string> | null = null;
let sessionVersion=0;
export function clearToken(){sessionVersion++;token=null;refreshing=null;}
export function setToken(value:string){sessionVersion++;token=value;}
async function send<T>(path:string, init:RequestInit={}, access?:string|null):Promise<ApiResponse<T>> {
  const headers=new Headers(init.headers); if(init.body && !(init.body instanceof FormData)) headers.set('Content-Type','application/json');
  if(access) headers.set('Authorization',`Bearer ${access}`);
  let response: Response;
  try { response=await fetch(`/api/hubin${path}`,{...init,headers,credentials:'include',cache:'no-store'}); }
  catch (error) { if(error instanceof Error && error.name==='AbortError') throw error; throw new ApiError(0,'Koneksi ke server tidak tersedia.'); }
  const result=await response.json().catch(()=>null) as ApiResponse<T>|null;
  if(!response.ok || !result) throw new ApiError(response.status,result?.message||'Server tidak dapat dihubungi.',Array.isArray(result?.errors)?result.errors.map(e=>e.msg).filter(Boolean):[]);
  return result;
}
export function refreshAccess():Promise<string>{
  if(refreshing)return refreshing;
  const version=sessionVersion;
  const pending:Promise<string>=send<{token:string}>('/auth/refresh-token',{method:'POST'}).then(r=>{
    if(version!==sessionVersion)throw new ApiError(401,'Sesi berubah');
    if(!r.data?.token)throw new ApiError(401,'Token tidak tersedia');
    token=r.data.token;return token;
  }).finally(()=>{if(refreshing===pending)refreshing=null;});
  refreshing=pending;return pending;
}
export async function api<T>(path:string,init:RequestInit={},authenticated=true):Promise<ApiResponse<T>>{
  if(!authenticated)return send<T>(path,init);
  const version=sessionVersion;
  const access=token||await refreshAccess();
  try{return await send<T>(path,init,access);}catch(error){
    if(!(error instanceof ApiError)||error.status!==401||version!==sessionVersion)throw error;
    // A request may be retried once after a rejected access token.
    return send<T>(path,init,token&&token!==access?token:await refreshAccess());
  }
}
export const json=(body:unknown):string=>JSON.stringify(body);

// Private document downloads use the same access-token refresh policy as JSON requests.
export async function downloadFile(path: string): Promise<Blob> {
  const version = sessionVersion;
  const access = token || await refreshAccess();
  const request = (value: string) => fetch(`/api/hubin${path}`, { headers: { Authorization: `Bearer ${value}` }, credentials: 'include', cache: 'no-store' });
  let response = await request(access);
  if (response.status === 401 && version === sessionVersion) response = await request(token && token !== access ? token : await refreshAccess());
  if (version !== sessionVersion) throw new ApiError(401, 'Sesi berubah');
  if (!response.ok) throw new ApiError(response.status, 'Dokumen tidak dapat diunduh.');
  return response.blob();
}
