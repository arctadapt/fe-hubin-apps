'use client';
import { useState } from 'react';
import type { User } from '@/types/api';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Building2, MapPin, Pencil } from 'lucide-react';
import { recruitmentService } from '@/services/recruitment-service';
import { companyProfileAction } from '@/config/recruitment';
import { ActionDialog } from '@/features/management/action-dialog';
import { publicImagePath } from '@/utils/public-asset';
import { ErrorState, Loading } from '@/components/ui/state';
export function CompanyProfilePage({ user }: { user: User }) {
  const userId = user.id;
  const [editing,setEditing] = useState(false);
  const [saved,setSaved] = useState(false);
  const client = useQueryClient();
  const query = useQuery({ queryKey: ['company-profile',userId], queryFn: ({signal}) => recruitmentService.profile(userId,signal) });
  const company = query.data;
  const logo = publicImagePath(company?.company_logo);
  const [failedLogo, setFailedLogo] = useState<string | undefined>();
  return <><div className="page-heading"><div><p className="eyebrow">Ruang kerja / Perusahaan</p><h1>Profil perusahaan</h1><p className="muted">Kelola identitas perusahaan dalam jaringan Hubin.</p></div>{company && <button className="primary" onClick={() => {setSaved(false);setEditing(true);}}><Pencil size={16}/> Edit profil</button>}</div>
    {saved && <p role="status" className="management-success">Profil perusahaan diperbarui.</p>}
    {query.isPending ? <Loading/> : query.isError || !company ? <ErrorState message="Profil perusahaan tidak dapat dimuat." onRetry={() => void query.refetch()}/> : <section className="panel company-profile"><div className="company-identity"><span className="company-mark">{logo && failedLogo !== logo ? <img src={logo} alt="Logo perusahaan" onError={() => setFailedLogo(logo)}/> : <Building2 size={32}/>}</span><div><p className="eyebrow">Identitas perusahaan</p><h2>{company.company_name}</h2><p className="muted"><MapPin size={14}/> {company.location}</p></div></div><div className="company-description"><h2>Tentang perusahaan</h2><p>{company.description}</p></div></section>}
    <section className="panel recruitment-panel account-summary"><h2>Informasi akun</h2><div className="detail-grid candidate-contact">{[['Nama', `${user.first_name} ${user.last_name}`], ['Username', user.username], ['Email', user.email], ['Telepon', user.phone || '—']].map(([label,value]) => <div className="detail-field" key={label}><span className="muted">{label}</span><p>{value}</p></div>)}</div></section>
    {editing && company && <ActionDialog action={companyProfileAction(company)} onClose={() => setEditing(false)} onSuccess={() => {setEditing(false);setSaved(true);void client.invalidateQueries({queryKey:['company-profile',userId]});}}/>}</>;
}
