import {alumniService} from '@/services/alumni-service';
export async function downloadAlumniDocument(id:string,name:string){const blob=await alumniService.document(id);const url=URL.createObjectURL(blob);const link=document.createElement('a');link.href=url;link.download=name;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
