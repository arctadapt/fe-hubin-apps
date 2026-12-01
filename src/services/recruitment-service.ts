import { api, downloadFile } from './api-client';
import type { CompanyProfile, Category, Job, Applicant, ApplicantDetail } from '@/types/recruitment';
const id = encodeURIComponent;
export const recruitmentService = {
  async profile(userId: string, signal?: AbortSignal) {
    const result = await api<{ company: CompanyProfile }>(`/company/${id(userId)}`, { signal });
    if (!result.data?.company?.id) throw new Error('Profil perusahaan tidak tersedia.');
    return result.data.company;
  },
  async categories(signal?: AbortSignal) {
    const categories: Category[] = [];
    let page = 1;
    do {
      const result = await api<Category[]>(`/loker/category?page=${page}&limit=100`, { signal });
      categories.push(...result.data);
      if (page >= (result.meta?.total_pages ?? 1)) break;
      page++;
    } while (true);
    return categories;
  },
  jobs(companyId: string, page: number, search: string, filters: Record<string,string>, signal?: AbortSignal) {
    const params = new URLSearchParams({ company_id: companyId, page: String(page), limit: '10' });
    for (const key of ['category_id','placement','is_active']) if (filters[key]) params.set(key, filters[key]);
    if (search.trim()) params.set('search', search.trim());
    return api<Job[]>(`/loker/job?${params}`, { signal });
  },
  job(jobId: string, signal?: AbortSignal) { return api<Job>(`/loker/job/${id(jobId)}`, { signal }); },
  applicants(jobId: string, page: number, signal?: AbortSignal) { return api<Applicant[]>(`/loker/apply/job/${id(jobId)}?page=${page}&limit=10`, { signal }); },
  applicant(jobId: string, userId: string, signal?: AbortSignal) { return api<ApplicantDetail>(`/loker/apply/${id(jobId)}/${id(userId)}`, { signal }); },
  document(documentId: string) { return downloadFile(`/alumni/document/${id(documentId)}/file`); }
};
