const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');

test('public landing retains the existing login and registration destinations', () => {
  const home = read('src/features/landing/landing-page.tsx');
  assert.match(home, /href="\/login"/);
  assert.match(home, /href="\/register"/);
  assert.match(home, /href="#fitur"/);
  assert.match(home, /href="#pengguna"/);
  assert.match(read('src/features/landing/landing-features.tsx'), /id="fitur"/);
  assert.match(read('src/features/landing/landing-audiences.tsx'), /id="pengguna"/);
});
test('audience selector uses accessible buttons rather than fake links', () => {
  const source = read('src/features/landing/landing-audiences.tsx');
  assert.match(source, /aria-pressed=\{index === selected\}/);
  assert.match(source, /onClick=\{\(\) => setSelected\(index\)\}/);
  assert.match(source, /href: '\/register'/);
  assert.match(source, /href: '\/login'/);
});
test('landing animations are scoped, cleaned up and disabled for reduced motion', () => {
  const motion = read('src/features/landing/landing-motion.ts');
  assert.match(motion, /gsap\.matchMedia\(\)/);
  assert.match(motion, /prefers-reduced-motion: no-preference/);
  assert.match(motion, /mm\.revert\(\)/);
  assert.match(motion, /scope: root/);
  assert.match(read('src/styles/landing.css'), /@media\(prefers-reduced-motion:reduce\)/);
});
