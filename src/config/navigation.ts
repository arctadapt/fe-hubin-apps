import type {Role} from '@/types/api';
import {LayoutDashboard,Users,GraduationCap,BriefcaseBusiness,CalendarDays,Megaphone,Bookmark,ClipboardList,UserRound,Bell,Tags,Building2,FileText} from 'lucide-react';
export const roles:Role[]=['Admin','Hubin','Company','Alumni'];
export const roleNames:Record<Role,string>={Admin:'Administrator',Hubin:'Hubungan industri',Company:'Perusahaan',Alumni:'Alumni'};
export const navigation=[
{slug:'',label:'Ringkasan',icon:LayoutDashboard,roles},
{slug:'users',label:'Pengguna',icon:Users,roles:['Admin','Hubin']},
{slug:'companies',label:'Perusahaan',icon:Building2,roles:['Admin']},
{slug:'alumni',label:'Master alumni',icon:GraduationCap,roles:['Admin','Hubin']},
{slug:'jobs',label:'Lowongan',icon:BriefcaseBusiness,roles:['Admin','Company','Alumni']},
{slug:'categories',label:'Kategori pekerjaan',icon:Tags,roles:['Admin','Company','Alumni']},
{slug:'events',label:'Event',icon:CalendarDays,roles:['Hubin','Alumni']},
{slug:'announcements',label:'Pengumuman',icon:Megaphone,roles:['Admin','Alumni']},
{slug:'applications',label:'Lamaran saya',icon:ClipboardList,roles:['Alumni']},
{slug:'wishlist',label:'Tersimpan',icon:Bookmark,roles:['Alumni']},
{slug:'cv-builder',label:'CV Builder',icon:FileText,roles:['Alumni']},
{slug:'profile',label:'Profil saya',icon:UserRound,roles},
{slug:'notifications',label:'Notifikasi',icon:Bell,roles}
];
