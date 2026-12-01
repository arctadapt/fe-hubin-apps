'use client';
import { useState } from 'react';
import { createCvDraft, moveCvSection } from '@/utils/cv';
import type { AlumniProfile } from '@/types/alumni';
import type { CvDraft, CvEntry, CvEntrySection, CvSection, CvSkillField } from '@/types/cv';

type EditableText = 'name' | 'headline' | 'email' | 'phone' | 'location' | 'linkedin' | 'portfolio' | 'summary' | CvSkillField;
export function useCvDraft(profile: AlumniProfile) {
  const [draft, setDraft] = useState<CvDraft>(() => createCvDraft(profile));
  function updateText(key: EditableText, value: string) {
    setDraft(previous => ({ ...previous, [key]: value }));
  }
  function updateEntry(section: CvEntrySection, id: string, key: Exclude<keyof CvEntry, 'id'>, value: string) {
    setDraft(previous => ({ ...previous, entries: { ...previous.entries, [section]: previous.entries[section].map(entry => entry.id === id ? { ...entry, [key]: value } : entry) } }));
  }
  function addEntry(section: CvEntrySection) {
    const entry: CvEntry = { id: crypto.randomUUID(), title: '', subtitle: '', period: '', description: '' };
    setDraft(previous => ({ ...previous, entries: { ...previous.entries, [section]: [...previous.entries[section], entry] } }));
  }
  function removeEntry(section: CvEntrySection, id: string) {
    setDraft(previous => ({ ...previous, entries: { ...previous.entries, [section]: previous.entries[section].filter(entry => entry.id !== id) } }));
  }
  function toggle(section: CvSection) {
    setDraft(previous => ({ ...previous, hidden: previous.hidden.includes(section) ? previous.hidden.filter(value => value !== section) : [...previous.hidden, section] }));
  }
  function move(section: CvSection, direction: -1 | 1) {
    setDraft(previous => ({ ...previous, order: moveCvSection(previous.order, section, direction) }));
  }
  function reset(nextProfile: AlumniProfile = profile) { setDraft(createCvDraft(nextProfile)); }
  return { draft, updateText, updateEntry, addEntry, removeEntry, toggle, move, reset };
}
