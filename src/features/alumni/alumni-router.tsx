'use client';
import {useSession} from '@/hooks/use-session';
import ResourcePage from '@/features/resources/resource-page';
import ManagementPage from '@/features/management/management-page';
import RecruitmentRouter from '@/features/recruitment/recruitment-router';
import {AlumniProfilePage} from './profile-page';
import {AlumniJobsPage} from './jobs-page';
import {ApplicationsPage} from './applications-page';
import {CvBuilderPage} from '@/features/cv-builder/cv-builder-page';
import {CommunityPage} from './community-page';
export default function AlumniRouter({section}:{section:string}){
 const {user}=useSession();if(!user)return null;
 if(section==='cv-builder'&&user.role!=='Alumni')return <p role="alert">Halaman ini khusus alumni.</p>;
 if(user.role!=='Alumni')return ['jobs','profile'].includes(section)?<RecruitmentRouter section={section}/>:['events','announcements'].includes(section)?<ManagementPage section={section}/>:<ResourcePage section={section}/>;
 switch(section){case 'cv-builder':return <CvBuilderPage userId={user.id}/>;case 'profile':return <AlumniProfilePage userId={user.id}/>;case 'jobs':case 'wishlist':return <AlumniJobsPage userId={user.id} savedOnly={section==='wishlist'}/>;case 'applications':return <ApplicationsPage userId={user.id}/>;case 'events':case 'announcements':return <CommunityPage userId={user.id} section={section}/>;default:return <ResourcePage section={section}/>;}
}
