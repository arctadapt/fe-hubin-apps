const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const root = path.resolve(__dirname, '../src');
const cache = new Map();
function load(file) {
  const resolved = path.resolve(root, `${file}.ts`);
  if (cache.has(resolved)) return cache.get(resolved).exports;
  const module = { exports: {} }; cache.set(resolved, module);
  const { outputText } = ts.transpileModule(fs.readFileSync(resolved, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } });
  new Function('require', 'module', 'exports', outputText)(specifier => specifier.startsWith('@/') ? load(specifier.slice(2)) : require(specifier), module, module.exports);
  return module.exports;
}
const { createCvDraft, visibleCvSections, moveCvSection, entryHasContent, cvFilename, cvDescriptionBullets } = load('utils/cv');
const { defaultCvOrder, cvSkillGroups, cvSections } = load('config/cv');
const profile = {
  id: 'user', first_name: 'Contoh', last_name: 'Alumni', email: 'contoh@example.test', phone: '081234567890', username: 'example',
  alumni: { full_name: 'Nama Contoh', nisn: 'SECRET-NISN', major: 'RPL', start_date: '2022-01-01', end_date: '2025-01-01' },
  expertises: [{ id: 's1', name: 'JavaScript' }, { id: 's2', name: 'SQL' }, { id: 's3', name: 'Deleted', deletedAt: '2026-01-01' }],
  educations: [{ id: 'e1', institution: 'Sekolah Contoh', level_education: 'SMK', major: 'RPL', start_date: '2022-07-01', end_date: '2025-06-01' }],
  work_experiences: [{ id: 'w1', position: 'Developer', company_name: 'Perusahaan Contoh', start_date: '2025-01-01', isContributing: true, description: 'Membangun aplikasi.' }],
  organization_experiences: [{ id: 'o1', position: 'Ketua', organization_name: 'Organisasi Contoh', start_date: '2023-02-01', end_date: '2024-01-01' }],
  certifications: [{ id: 'c1', name: 'Sertifikat', institution: 'Lembaga Contoh', start_date: '2025-02-01' }],
  documents: [{ id: 'private-id', file_path: 'SECRET-PATH' }],
};
test('maps all CV profile fields without NISN, user identifiers or private document paths', () => {
  const draft = createCvDraft(profile);
  assert.equal(draft.name, 'Nama Contoh'); assert.equal(draft.headline, 'RPL'); assert.equal(draft.email, profile.email); assert.equal(draft.phone, profile.phone);
  assert.equal(draft.skills, 'JavaScript, SQL'); assert.equal(draft.entries.education[0].title, 'SMK · RPL'); assert.equal(draft.entries.education[0].subtitle, 'Sekolah Contoh'); assert.deepEqual(draft.entries.projects, []); assert.equal(draft.linkedin, '');
  assert.equal(draft.entries.experience[0].subtitle, 'Perusahaan Contoh'); assert.equal(draft.entries.organization[0].subtitle, 'Organisasi Contoh'); assert.equal(draft.entries.certification[0].subtitle, 'Lembaga Contoh');
  assert.ok(!JSON.stringify(draft).includes('SECRET-')); assert.ok(!JSON.stringify(draft).includes('private-id')); assert.equal(draft.summary, '');
});
test('date formatting respects actual active state and excludes invalid dates', () => {
  const draft = createCvDraft(profile);
  assert.equal(draft.entries.experience[0].period, 'Jan 2025 – Sekarang');
  assert.equal(draft.entries.education[0].period, 'Jul 2022 – Jun 2025');
  assert.equal(draft.entries.certification[0].period, 'Feb 2025');
  assert.equal(createCvDraft({ ...profile, certifications: [{ id: 'invalid', start_date: '2025-18-01' }] }).entries.certification[0].period, '');
});
test('handles partial profile and falls back to account name without invented entries', () => {
  const draft = createCvDraft({ first_name: 'Nama', last_name: 'Contoh' });
  assert.equal(draft.name, 'Nama Contoh'); assert.equal(draft.skills, ''); assert.deepEqual(visibleCvSections(draft), []);
});
test('hides empty and excluded sections while preserving requested order', () => {
  const draft = createCvDraft(profile); draft.hidden = ['experience']; draft.summary = '  ';
  draft.order = ['education','summary','skills','experience','organization','certification'];
  assert.deepEqual(visibleCvSections(draft), ['education','skills','organization','certification']);
  draft.entries.education = [{ id: 'new', title: ' ', subtitle: '', period: '', description: '' }];
  assert.equal(entryHasContent(draft.entries.education[0]), false); assert.ok(!visibleCvSections(draft).includes('education'));
});
test('reorder is immutable and respects boundary indices', () => {
  const original = [...defaultCvOrder];
  assert.deepEqual(moveCvSection(original, 'experience', -1).slice(0,3), ['summary','experience','education']);
  assert.deepEqual(original, defaultCvOrder); assert.equal(moveCvSection(original, 'summary', -1), original);
  assert.equal(moveCvSection(original, original.at(-1), 1), original);
});
test('draft edits cannot mutate cached profile or another draft', () => {
  const draft = createCvDraft(profile); draft.entries.experience[0].title = 'Edited'; draft.order.reverse(); draft.hidden.push('skills');
  assert.equal(profile.work_experiences[0].position, 'Developer');
  assert.equal(createCvDraft(profile).entries.experience[0].title, 'Developer'); assert.deepEqual(createCvDraft(profile).order, defaultCvOrder);
});
test('single reference layout uses the requested sections and filename sanitized for local export', () => {
  assert.deepEqual(defaultCvOrder.slice(0,5), ['summary','education','experience','projects','skills']);
  assert.equal(cvSections.summary, 'Professional Summary'); assert.equal(cvSections.projects, 'Projects');
  assert.deepEqual(cvSkillGroups.map(group => group.label), ['Teknis','Tools','Office & Desain','Soft Skill']);
  assert.ok(!('template' in createCvDraft(profile))); 
  assert.equal(cvFilename(' Nama / Contoh: '), 'CV-Nama-Contoh'); assert.equal(cvFilename('***'), 'CV-Alumni'); assert.equal(cvFilename('Éka'), 'CV-Éka');
});
test('CV route is restricted to alumni and consumes existing read-only profile API', () => {
  const source = file => fs.readFileSync(path.join(root,file),'utf8');
  assert.match(source('config/navigation.ts'), /slug:'cv-builder'.*roles:\['Alumni'\]/);
  assert.match(source('features/alumni/alumni-router.tsx'), /section==='cv-builder'&&user.role!=='Alumni'/);
  assert.match(source('app/(workspace)/dashboard/[section]/page.tsx'), /'cv-builder'/);
  assert.match(source('features/cv-builder/cv-builder-page.tsx'), /alumniService\.profile\(signal\)/);
  assert.match(source('services/alumni-service.ts'), /api<AlumniProfile>\('\/alumni\/me'/);
  assert.doesNotMatch(source('hooks/use-cv-draft.ts'), /localStorage|sessionStorage|fetch\(/);
});
test('print styling removes workspace chrome and permits multi-page content', () => {
  const css = fs.readFileSync(path.join(root,'styles/cv.css'),'utf8');
  assert.match(css, /@page\s*\{\s*size: A4/); assert.match(css, /@media print/);
  assert.match(css, /\.sidebar,.*\.topbar,.*\.cv-screen-only\s*\{ display: none !important/);
  assert.match(css, /aspect-ratio: auto !important/); assert.match(css, /overflow: visible !important/);
});

test('projects and additional skill categories appear only when populated', () => {
  const draft = createCvDraft({});
  draft.tools = 'Git';
  draft.entries.projects.push({id:'p1',title:'Project example',subtitle:'',period:'',description:'One task'});
  assert.deepEqual(visibleCvSections(draft), ['projects','skills']);
  draft.hidden = ['projects'];
  assert.deepEqual(visibleCvSections(draft), ['skills']);
});
test('description lines become clean bullet items without doubled markers', () => {
  assert.deepEqual(cvDescriptionBullets('• Satu\n- Dua\n\n* Tiga\r\nEmpat'), ['Satu','Dua','Tiga','Empat']);
  assert.deepEqual(cvDescriptionBullets('  '), []);
});
