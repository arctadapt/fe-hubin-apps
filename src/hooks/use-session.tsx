'use client';
import {createContext,useContext,useEffect,useState,type ReactNode} from 'react';
import {useQueryClient} from '@tanstack/react-query';
import {authService} from '@/services/auth-service';
import {ApiError,clearToken} from '@/services/api-client';
import type {User} from '@/types/api';
type Session={user:User|null;loading:boolean;error:string|null;login:(email:string,password:string)=>Promise<void>;logout:()=>Promise<void>;restore:()=>Promise<void>};
const Context=createContext<Session|null>(null);
export function SessionProvider({children}:{children:ReactNode}){
 const [user,setUser]=useState<User|null>(null),[loading,setLoading]=useState(true),[error,setError]=useState<string|null>(null);const query=useQueryClient();
 async function restore(){setLoading(true);setError(null);try{setUser(await authService.profile());}catch(e){setUser(null);if(e instanceof ApiError && e.status===401){clearToken();}else if(e instanceof ApiError && e.status===429){setError('Terlalu banyak permintaan. Coba lagi beberapa saat.');}else{setError('Sesi belum dapat dipulihkan. Coba lagi untuk melanjutkan.');}}finally{setLoading(false);}}
 useEffect(()=>{void restore();},[]);
 async function login(email:string,password:string){const next=await authService.login(email,password);query.clear();setError(null);setUser(next);}
 async function logout(){await authService.logout();query.clear();setUser(null);}
 return <Context.Provider value={{user,loading,error,login,logout,restore}}>{children}</Context.Provider>;
}
export function useSession(){const value=useContext(Context);if(!value)throw new Error('SessionProvider missing');return value;}
