import type {Role} from '@/types/api';
export interface Resource {path:string;columns:{key:string;label:string}[];search?:boolean;roles:Role[];paginated?:boolean;params?:Record<string,string>}
const cols=(pairs:[string,string][])=>pairs.map(([key,label])=>({key,label}));
export const resources:Record<string,Resource>={
 users:{path:'/user',roles:['Admin','Hubin'],search:true,paginated:true,columns:cols([['username','Username'],['first_name','Nama depan'],['last_name','Nama belakang'],['email','Email'],['role','Role']])},
 companies:{path:'/user',roles:['Admin'],search:true,paginated:true,params:{roles:'Company'},columns:cols([['company.company_name','Perusahaan'],['company.location','Lokasi'],['username','Akun'],['email','Email']])},
 alumni:{path:'/alumni-master',roles:['Admin','Hubin'],search:true,paginated:true,columns:cols([['full_name','Nama'],['nisn','NISN'],['major','Jurusan'],['start_date','Masuk'],['end_date','Lulus']])},
 jobs:{path:'/loker/job',roles:['Admin','Company','Alumni'],search:true,paginated:true,columns:cols([['title','Lowongan'],['position','Posisi'],['placement','Penempatan'],['end_date','Batas lamaran']])},
 categories:{path:'/loker/category',roles:['Admin','Company','Alumni'],search:true,paginated:true,columns:cols([['category_name','Kategori']])},
 events:{path:'/event',roles:['Hubin','Alumni'],search:true,paginated:true,columns:cols([['title','Event'],['location','Lokasi'],['createdAt','Dibuat']])},
 announcements:{path:'/announcement',roles:['Admin','Alumni'],search:true,paginated:true,columns:cols([['title','Pengumuman'],['createdAt','Diterbitkan']])},
 applications:{path:'/loker/apply',roles:['Alumni'],paginated:true,columns:cols([['job.title','Lowongan'],['status','Status'],['createdAt','Dikirim']])},
 wishlist:{path:'/loker/wishlist',roles:['Alumni'],paginated:true,columns:cols([['title','Lowongan'],['position','Posisi'],['placement','Penempatan']])},
 notifications:{path:'/notification',roles:['Admin','Hubin','Company','Alumni'],paginated:true,columns:cols([['title','Notifikasi'],['message','Pesan'],['createdAt','Tanggal']])}
};
