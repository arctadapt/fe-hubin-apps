const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');

test('experience stylesheet is loaded after the module styles', () => {
  const layout = read('src/app/layout.tsx');
  assert.ok(layout.indexOf('@/styles/experience.css') > layout.indexOf('@/styles/cv.css'));
});
test('mobile navigation uses native modal and supports Escape and desktop resize', () => {
  const drawer = read('src/components/layout/mobile-navigation.tsx');
  assert.match(drawer, /dialog\.showModal\(\)/);
  assert.match(drawer, /onCancel=.*onClose\(\)/);
  assert.match(drawer, /desktop\.removeEventListener/);
  assert.match(drawer, /document\.body\.style\.overflow = previousOverflow/);
  const shell = read('src/components/layout/workspace.tsx');
  assert.match(shell, /aria-expanded=\{open\}/);
  assert.match(shell, /aria-controls="mobile-navigation"/);
  assert.match(shell, /href="#main-content"/);
  assert.match(shell, /id="main-content" tabIndex=\{-1\}/);
});
test('skeletons are status announcements and not fake data', () => {
  const skeleton = read('src/components/ui/skeleton.tsx');
  assert.match(skeleton, /role="status"/);
  assert.match(skeleton, /aria-hidden="true"/);
  const dashboard = read('src/features/dashboard/dashboard.tsx');
  assert.match(dashboard, /stats\.isPending\?<Skeleton/);
  assert.match(dashboard, /notices\.isPending\?<Skeleton/);
  assert.match(dashboard, /s\.applies\[k\]/);
});
test('keyboard table navigation and pagination have accessible names', () => {
  const table = read('src/components/ui/data-table.tsx');
  assert.match(table, /className="table-scroll" tabIndex=\{0\} role="region"/);
  assert.match(table, /aria-label="Paginasi tabel"/);
  assert.match(table, /aria-label="Halaman sebelumnya"/);
  assert.match(table, /aria-label="Halaman berikutnya"/);
});
test('motion is opt-out and workspace decorations are removed from print', () => {
  const css = read('src/styles/experience.css');
  assert.match(css, /@media screen/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)\s*\{[\s\S]*?animation: none !important/);
  assert.match(css, /@media print\s*\{[^\n]*\.skip-link, \.navigation-drawer \{ display: none !important/);
});
test('login inputs associate validation feedback', () => {
  const login = read('src/features/auth/login-form.tsx');
  for (const field of ['email', 'password']) {
    assert.ok(login.includes(`aria-invalid={!!errors.${field}}`));
    assert.ok(login.includes(`id="login-${field}-error"`));
  }
});
