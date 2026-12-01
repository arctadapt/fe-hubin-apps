import { cvSkillGroups, defaultCvOrder } from '@/config/cv';
import type { AlumniProfile, ProfileEntry } from '@/types/alumni';
import type { CvDraft, CvEntry, CvSection } from '@/types/cv';

const text = (value: unknown): string => typeof value === 'string' ? value.trim() : '';
const join = (...values: unknown[]) => values.map(text).filter(Boolean).join(' · ');
const month = (value: unknown): string => {
  const match = /^(\d{4})-(\d{2})(?:-|$)/.exec(text(value));
  if (!match) return '';
  const m = Number(match[2]);
  if (m < 1 || m > 12) return '';
  return `${['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'][m - 1]} ${match[1]}`;
};
function period(entry: ProfileEntry): string {
  const start = month(entry.start_date);
  const end = month(entry.end_date);
  const active = entry.is_active === true || entry.isContributing === true;
  return [start, end || (active && start ? 'Sekarang' : '')].filter(Boolean).join(' – ');
}
function mapEntries(rows: ProfileEntry[] | undefined, title: string, subtitle: (entry: ProfileEntry) => string): CvEntry[] {
  return (Array.isArray(rows) ? rows : []).filter(row => row && !row.deletedAt).map((row, index) => ({
    id: text(row.id) || `profile-${index}`, title: text(row[title]), subtitle: subtitle(row),
    period: period(row), description: text(row.description),
  }));
}
export function createCvDraft(profile: AlumniProfile): CvDraft {
  return {
    name: text(profile.alumni?.full_name) || [text(profile.first_name), text(profile.last_name)].filter(Boolean).join(' '),
    headline: text(profile.alumni?.major), email: text(profile.email), phone: text(profile.phone),
    location: '', linkedin: '', portfolio: '', summary: '',
    tools: '', officeDesign: '', softSkills: '',
    skills: (Array.isArray(profile.expertises) ? profile.expertises : []).filter(row => row && !row.deletedAt).map(row => text(row.name)).filter(Boolean).join(', '),
    entries: {
      education: mapEntries(profile.educations, 'institution', row => join(row.level_education, row.major)).map(entry => ({ ...entry, title: entry.subtitle || entry.title, subtitle: entry.subtitle ? entry.title : '' })),
      projects: [],
      experience: mapEntries(profile.work_experiences, 'position', row => text(row.company_name)),
      organization: mapEntries(profile.organization_experiences, 'position', row => text(row.organization_name)),
      certification: mapEntries(profile.certifications, 'name', row => text(row.institution)),
    },
    order: [...defaultCvOrder], hidden: [],
  };
}
export const entryHasContent = (entry: CvEntry): boolean => [entry.title, entry.subtitle, entry.period, entry.note || '', entry.description].some(value => value.trim());
export function visibleCvSections(draft: CvDraft): CvSection[] {
  return draft.order.filter(section => !draft.hidden.includes(section) && (section === 'summary' ? !!draft.summary.trim() : section === 'skills' ? cvSkillGroups.some(group => !!draft[group.key].trim()) : draft.entries[section].some(entryHasContent)));
}
export function moveCvSection(order: CvSection[], section: CvSection, direction: -1 | 1): CvSection[] {
  const index = order.indexOf(section), target = index + direction;
  if (index < 0 || target < 0 || target >= order.length) return order;
  const next = [...order];
  [next[index], next[target]] = [next[target], next[index]];
  return next;
}
export function cvFilename(name: string): string {
  return `CV-${name.trim().replace(/[^\p{L}\p{N}\s-]/gu, '').replace(/\s+/g, '-').slice(0, 80) || 'Alumni'}`;
}

export function cvDescriptionBullets(description: string): string[] {
  return description.split(/\r?\n/).map(line => line.trim().replace(/^(?:[•●▪]\s*|[-*]\s+)/, '').trim()).filter(Boolean);
}
