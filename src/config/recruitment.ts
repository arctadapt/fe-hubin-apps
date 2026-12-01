import type { Action, Field } from '@/types/management';
import type { ApplyStatus, Category, CompanyProfile, Job, JobQuestion } from '@/types/recruitment';
import { statusNames } from '@/utils/format';
const id = encodeURIComponent;
const title: Field = { key: 'title', label: 'Pertanyaan', min: 5, max: 255, kind: 'textarea' };
export const transitions: Record<ApplyStatus, ApplyStatus[]> = {
  pending: ['reviewed', 'approved', 'rejected'], reviewed: ['approved', 'rejected'], approved: [], rejected: []
};
export const nextStatuses = (status: string): ApplyStatus[] => Object.hasOwn(transitions, status) ? transitions[status as ApplyStatus] : [];
export const companyProfileAction = (company: CompanyProfile): Action => ({
  label: 'Edit profil', title: 'Edit profil perusahaan', method: 'PUT', path: `/company/${id(company.id)}`, multipart: true, initial: company,
  fields: [
    { key: 'company_name', label: 'Nama perusahaan', min: 2, max: 50 },
    { key: 'location', label: 'Lokasi', min: 2, max: 200 },
    { key: 'description', label: 'Deskripsi', min: 10, max: 200, kind: 'textarea' },
    { key: 'company_logo', label: 'Logo baru', kind: 'file', optional: true, accept: 'image/jpeg,image/png,image/webp', hint: 'Maksimal 4 MB.' }
  ]
});
export function jobAction(categories: Category[], job?: Job): Action {
  const options = categories.map(c => ({ value: c.id, label: c.category_name }));
  if (job && !options.some(c => c.value === job.category_id)) options.push({ value: job.category_id, label: 'Kategori saat ini' });
  const fields: Field[] = [
    { key: 'title', label: 'Judul lowongan', min: 2, max: 100 },
    { key: 'position', label: 'Posisi', min: 2, max: 100 },
    { key: 'category_id', label: 'Kategori', kind: 'select', options },
    { key: 'placement', label: 'Penempatan', kind: 'select', options: [{ value: 'on_site', label: 'On-site' }, { value: 'remote', label: 'Remote' }] },
    { key: 'salary', label: 'Gaji (Rp)', kind: 'number', min: 0, max: 2147483647 },
    { key: 'start_date', label: 'Tanggal mulai', kind: 'date' },
    { key: 'end_date', label: 'Batas lamaran', kind: 'date' },
    { key: 'description', label: 'Deskripsi pekerjaan', kind: 'textarea', min: 10, max: 500 },
    { key: 'requirement', label: 'Persyaratan', kind: 'textarea', min: 10, max: 500 }
  ];
  return { label: job ? 'Edit lowongan' : 'Buat lowongan', title: job ? 'Edit lowongan' : 'Buat lowongan', method: job ? 'PUT' : 'POST', path: job ? `/loker/job/${id(job.id)}` : '/loker/job', fields, initial: job,
    validate: values => typeof values.start_date === 'string' && typeof values.end_date === 'string' && values.end_date <= values.start_date ? { end_date: 'Batas lamaran harus setelah tanggal mulai.' } : {} as Record<string,string>,
    buildPayload: values => ({ ...values, salary: Number(values.salary) })
  };
}
export const jobVisibilityAction = (job: Job): Action => ({ label: job.isActive ? 'Nonaktifkan' : 'Aktifkan', title: job.isActive ? 'Nonaktifkan lowongan' : 'Aktifkan lowongan', method: 'PUT', path: `/loker/job/${id(job.id)}`, confirm: job.isActive ? 'Nonaktifkan penerimaan lamaran untuk lowongan ini?' : 'Aktifkan kembali lowongan ini? Batas tanggal lamaran tetap berlaku.', buildPayload: () => ({ isActive: !job.isActive }) });
export const deleteJobAction = (job: Job): Action => ({ label: 'Hapus lowongan', title: 'Hapus lowongan', method: 'DELETE', path: `/loker/job/${id(job.id)}`, confirm: 'Hapus lowongan ini? Gunakan nonaktifkan jika hanya ingin menutup penerimaan.' });
export function questionAction(jobId: string, question?: JobQuestion): Action {
  const path = `/loker/job/${id(jobId)}/question`;
  return { label: question ? 'Edit pertanyaan' : 'Tambah pertanyaan', title: question ? 'Edit pertanyaan' : 'Tambah pertanyaan', path: question ? `${path}/${id(question.id)}` : path, method: question ? 'PUT' : 'POST', fields: [title], initial: question, buildPayload: values => question ? { title: values.title } : { questions: [{ title: values.title }] } };
}
export const deleteQuestionAction = (jobId: string, question: JobQuestion): Action => ({ label: 'Hapus', title: 'Hapus pertanyaan', method: 'DELETE', path: `/loker/job/${id(jobId)}/question/${id(question.id)}`, confirm: 'Hapus pertanyaan ini dari formulir lamaran?' });
export const statusAction = (applyId: string, current: ApplyStatus, next: ApplyStatus): Action => ({ label: statusNames[next], title: `Ubah status menjadi ${statusNames[next].toLowerCase()}`, path: `/loker/apply/${id(applyId)}/status`, method: 'PUT', confirm: `Ubah status lamaran dari ${statusNames[current]} menjadi ${statusNames[next]}?${next === 'approved' || next === 'rejected' ? ' Status akhir tidak dapat diubah kembali.' : ''}`, blocked: nextStatuses(current).includes(next) ? undefined : 'Transisi status tidak diizinkan.', buildPayload: () => ({ status: next }) });
