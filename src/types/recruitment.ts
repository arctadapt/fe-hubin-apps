import type { DataRecord } from './api';
export type ApplyStatus = 'pending' | 'reviewed' | 'approved' | 'rejected';
export interface CompanyProfile extends DataRecord {
  id: string;
  company_name: string;
  company_logo?: string;
  location: string;
  description: string;
}
export interface JobQuestion extends DataRecord { id: string; title: string }
export interface Job extends DataRecord {
  id: string;
  company_id: string;
  category_id: string;
  title: string;
  position: string;
  description: string;
  requirement: string;
  salary: number;
  placement: 'on_site' | 'remote';
  start_date: string;
  end_date: string;
  isActive: boolean;
  jobQuestions?: JobQuestion[];
}
export interface Category extends DataRecord { id: string; category_name: string }
export interface Applicant extends DataRecord { id: string; status: ApplyStatus; user: DataRecord & { id: string } }
export interface ApplicantDetail extends DataRecord { id: string; apply: DataRecord & { id: string; status: ApplyStatus; answers?: DataRecord[]; documents?: DataRecord[] } }
