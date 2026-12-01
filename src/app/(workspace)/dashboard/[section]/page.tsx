import ManagementPage from '@/features/management/management-page';
import {managementSections} from '@/config/management';
import AlumniRouter from '@/features/alumni/alumni-router';
import ResourcePage from '@/features/resources/resource-page';
export default async function Page({params}:{params:Promise<{section:string}>}){const {section}=await params;return ['jobs','profile','cv-builder','wishlist','applications','events','announcements'].includes(section)?<AlumniRouter key={section} section={section}/>:managementSections.includes(section)?<ManagementPage key={section} section={section}/>:<ResourcePage key={section} section={section}/>;}
