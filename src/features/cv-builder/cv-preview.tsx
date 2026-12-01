import { Globe, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { cvSections, cvSkillGroups } from '@/config/cv';
import type { CvDraft, CvEntry } from '@/types/cv';
import { cvDescriptionBullets, entryHasContent, visibleCvSections } from '@/utils/cv';

function CvEntryPreview({ entry }: { entry: CvEntry }) {
  const bullets = cvDescriptionBullets(entry.description);
  return <div className="cv-paper-entry">
    <div className="cv-entry-heading"><h3>{entry.title}</h3>{entry.period.trim() && <span>{entry.period}</span>}</div>
    {entry.subtitle.trim() && <p className="cv-entry-subtitle">{entry.subtitle}</p>}
    {entry.note?.trim() && <p className="cv-entry-note">{entry.note}</p>}
    {bullets.length > 0 && <ul className="cv-entry-bullets">{bullets.map((bullet, index) => <li key={index}>{bullet}</li>)}</ul>}
  </div>;
}

export function CvPreview({ draft }: { draft: CvDraft }) {
  const contacts = [
    { label: 'Email', value: draft.email, Icon: Mail },
    { label: 'Telepon', value: draft.phone, Icon: Phone },
    { label: 'Lokasi', value: draft.location, Icon: MapPin },
    { label: 'LinkedIn', value: draft.linkedin, Icon: Linkedin },
    { label: 'Portofolio', value: draft.portfolio, Icon: Globe },
  ].filter(contact => contact.value.trim());
  return (
    <article className="cv-paper" aria-label="Pratinjau CV">
      <header className="cv-paper-header">
        <h1>{draft.name.trim() || 'Nama lengkap'}</h1>
        {draft.headline.trim() && <p className="cv-headline">{draft.headline}</p>}
        {contacts.length > 0 && <div className="cv-contacts">{contacts.map(({ label, value, Icon }) => <span key={label}><Icon aria-hidden="true" size="1em" strokeWidth={1.7}/><span>{value.trim()}</span></span>)}</div>}
      </header>
      {visibleCvSections(draft).map(section => (
        <section className="cv-paper-section" key={section}>
          <h2>{cvSections[section]}</h2>
          {section === 'summary' ? <p className="cv-copy">{draft.summary}</p> : section === 'skills' ? <div className="cv-skill-groups">{cvSkillGroups.filter(group => draft[group.key].trim()).map(group => <div key={group.key}><h3>{group.label} :</h3><p>{draft[group.key]}</p></div>)}</div> : draft.entries[section].filter(entryHasContent).map(entry => <CvEntryPreview key={entry.id} entry={entry}/>)}
        </section>
      ))}
    </article>
  );
}
