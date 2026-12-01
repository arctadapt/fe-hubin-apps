import type { CvSection, CvSkillField } from '@/types/cv';

export const cvSections: Record<CvSection, string> = {
  summary: 'Professional Summary', education: 'Education', experience: 'Work Experience',
  projects: 'Projects', skills: 'Skills', organization: 'Organization Experience', certification: 'Certifications',
};
export const defaultCvOrder: CvSection[] = ['summary', 'education', 'experience', 'projects', 'skills', 'organization', 'certification'];
export const cvSkillGroups: { key: CvSkillField; label: string }[] = [
  { key: 'skills', label: 'Teknis' },
  { key: 'tools', label: 'Tools' },
  { key: 'officeDesign', label: 'Office & Desain' },
  { key: 'softSkills', label: 'Soft Skill' },
];
