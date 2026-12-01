'use client';
import { useSession } from '@/hooks/use-session';
import ResourcePage from '@/features/resources/resource-page';
import { CompanyJobsPage } from './company-jobs';
import { CompanyProfilePage } from './company-profile';
export default function RecruitmentRouter({section}:{section:string}){
  const {user}=useSession();
  if(!user)return null;
  if(user.role==='Company')return section==='jobs'?<CompanyJobsPage userId={user.id}/>:<CompanyProfilePage user={user}/>;
  return <ResourcePage section={section}/>;
}
