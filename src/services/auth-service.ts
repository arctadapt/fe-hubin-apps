import {api,clearToken,json,setToken} from './api-client';
import type {User} from '@/types/api';
export const authService={
  async login(email:string,password:string){const r=await api<{token:string}>('/auth/login',{method:'POST',body:json({email,password})},false);setToken(r.data.token);return this.profile();},
  async profile(){return (await api<User>('/auth/profile')).data;},
  async logout(){await api('/auth/logout',{method:'POST'});clearToken();},
  async register(values:Record<string,string>){return api('/auth/register',{method:'POST',body:json(values)},false);},
  async forgot(email:string){return api('/auth/forgot-password',{method:'POST',body:json({email})},false);},
  async reset(token:string,otp:string,newPassword:string){return api(`/auth/reset-password/${encodeURIComponent(token)}`,{method:'POST',body:json({otp,newPassword})},false);}
};
