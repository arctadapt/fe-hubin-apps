import {api} from './api-client';
import type {DataRecord} from '@/types/api';
import type {Resource} from '@/config/resources';
export function listResource(resource:Resource,page:number,search:string,signal?:AbortSignal,filters:Record<string,string>={}){const params=new URLSearchParams(resource.params);for(const [key,value] of Object.entries(filters))if(value)params.set(key,value);if(resource.paginated){params.set('page',String(page));params.set('limit','10');}if(resource.search&&search.trim())params.set('search',search.trim());return api<DataRecord[]>(`${resource.path}?${params}`,{signal});}
