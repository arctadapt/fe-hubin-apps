export type CvSection = 'summary' | 'skills' | 'education' | 'experience' | 'organization' | 'certification' | 'projects';
export type CvEntrySection = Exclude<CvSection, 'summary' | 'skills'>;
export type CvSkillField = 'skills' | 'tools' | 'officeDesign' | 'softSkills';
export interface CvEntry {
  id: string;
  title: string;
  subtitle: string;
  period: string;
  note?: string;
  description: string;
}
export interface CvDraft {
  name: string;
  headline: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  portfolio: string;
  summary: string;
  skills: string;
  tools: string;
  officeDesign: string;
  softSkills: string;
  entries: Record<CvEntrySection, CvEntry[]>;
  order: CvSection[];
  hidden: CvSection[];
}
