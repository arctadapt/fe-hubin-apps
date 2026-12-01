import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react';
import { cvSections, cvSkillGroups } from '@/config/cv';
import type { useCvDraft } from '@/hooks/use-cv-draft';

const contactFields = [
  ['name', 'Nama lengkap'], ['headline', 'Judul profesional'], ['email', 'Email'], ['phone', 'Telepon'],
  ['location', 'Kota / lokasi'], ['linkedin', 'Tautan LinkedIn'], ['portfolio', 'Tautan portofolio'],
] as const;
const entryFields = [['title', 'Judul'], ['subtitle', 'Institusi / perusahaan / keterangan'], ['period', 'Periode']] as const;
type EditorProps = { editor: ReturnType<typeof useCvDraft> };
export function CvEditor({ editor }: EditorProps) {
  const { draft } = editor;
  return (
    <div className="cv-editor cv-screen-only">
      <section className="panel cv-editor-panel">
        <h2>Identitas & kontak</h2>
        <p className="muted">Isi hanya informasi yang ingin dibagikan kepada perekrut.</p>
        <div className="cv-form-grid">
          {contactFields.map(([key, label]) => <label className="cv-field" key={key}>{label}<input value={draft[key]} maxLength={key === 'portfolio' || key === 'linkedin' ? 300 : 150} onChange={event => editor.updateText(key, event.target.value)} /></label>)}
        </div>
      </section>
      <section className="panel cv-editor-panel">
        <h2>Isi & urutan CV</h2>
        <p className="muted">Atur bagian yang tampil. Bagian kosong tidak dicetak.</p>
        {draft.order.map((section, index) => (
          <details className="cv-editor-section" key={section} open={section === 'summary' ? true : undefined}>
            <summary>{cvSections[section]} <span className="muted">{draft.hidden.includes(section) ? 'Disembunyikan' : 'Tampil'}</span></summary>
            <div className="cv-section-controls">
              <label><input type="checkbox" checked={!draft.hidden.includes(section)} onChange={() => editor.toggle(section)} /> Tampilkan</label>
              <div className="row-actions"><button className="icon-button" type="button" aria-label={`Naikkan ${cvSections[section]}`} disabled={index === 0} onClick={() => editor.move(section, -1)}><ArrowUp size={16}/></button><button className="icon-button" type="button" aria-label={`Turunkan ${cvSections[section]}`} disabled={index === draft.order.length - 1} onClick={() => editor.move(section, 1)}><ArrowDown size={16}/></button></div>
            </div>
            {section === 'summary' ? <label className="cv-field">Ringkasan profesional<textarea rows={4} maxLength={2000} value={draft.summary} onChange={event => editor.updateText('summary', event.target.value)} /></label> : section === 'skills' ? <div className="cv-skill-fields">{cvSkillGroups.map(group => <label className="cv-field" key={group.key}>{group.label}<textarea rows={2} maxLength={2000} value={draft[group.key]} onChange={event => editor.updateText(group.key, event.target.value)}/></label>)}</div> : <>
              {draft.entries[section].map((entry, entryIndex) => <div className="cv-entry-form" key={entry.id}>
                <div className="cv-section-controls"><strong>Entri {entryIndex + 1}</strong><button className="icon-button" type="button" aria-label={`Hapus entri ${entryIndex + 1}`} onClick={() => editor.removeEntry(section, entry.id)}><Trash2 size={16}/></button></div>
                {entryFields.map(([key, label]) => <label className="cv-field" key={key}>{label}<input value={entry[key]} maxLength={180} onChange={event => editor.updateEntry(section, entry.id, key, event.target.value)} /></label>)}
                {section === 'education' && <label className="cv-field">Nilai / GPA (opsional)<input value={entry.note || ''} maxLength={100} placeholder="GPA: ..." onChange={event => editor.updateEntry(section, entry.id, 'note', event.target.value)}/></label>}
                <label className="cv-field">Deskripsi (satu bullet per baris)<textarea rows={3} maxLength={2000} value={entry.description} onChange={event => editor.updateEntry(section, entry.id, 'description', event.target.value)} /></label>
              </div>)}
              <button type="button" className="secondary" onClick={() => editor.addEntry(section)}><Plus size={16}/> Tambah entri</button>
            </>}
          </details>
        ))}
      </section>
    </div>
  );
}
