import assert from 'node:assert/strict';
import { readFile, stat, readdir } from 'node:fs/promises';
import { profile, projects, skills } from '../src/data/portfolio.js';

assert.equal(profile.introduction, '');
assert.deepEqual(projects.map(p => p.id), ['fluento', 'simus', 'hobbist']);
assert.equal(profile.links.github, 'https://github.com/2024136008-dotcom');
assert.equal(profile.links.email, 'sopmin136008@gmail.com');
assert(skills.some(group => group.items.some(item => item.name === 'Flutter')));
const images = projects.flatMap(p => [p.cover, ...p.gallery, ...p.cases.map(c => c.image), ...(p.scopes || []).map(s => s.image)]).filter(Boolean);
const paths = [...new Set(images.map(item => item.src))];
for (const item of images) {
  assert(item.alt && item.caption && item.title);
  assert(!item.src.startsWith('/') && !item.src.includes('..'));
  await stat(`public/${item.src}`); await stat(`dist/${item.src}`);
}
const html = await readFile('dist/index.html', 'utf8');
assert(!html.includes('/src/main.jsx'));
const base = html.includes('src="/Prof/') ? '/Prof/' : '/';
for (const [, path] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
  if (path.startsWith(base)) await stat(`dist/${path.slice(base.length)}`);
}
const bundle = (await Promise.all((await readdir('dist/assets')).filter(p => p.endsWith('.js')).map(p => readFile(`dist/assets/${p}`, 'utf8')))).join('');
assert(!/모바일 UI 개선|user@example\.com|Figma/.test(bundle), 'Private drafts or unconfirmed content in public bundle');
assert(!bundle.includes('images/simus-assets/'), 'Unconfirmed map-use previews must not be public');
assert(!bundle.includes('C:/Project/') && !bundle.includes('C:\\Project\\'));
const baseUrl = process.argv[2];
if (baseUrl) {
  for (const path of ['', 'favicon.svg', ...paths]) {
    const r = await fetch(new URL(path, baseUrl)); assert.equal(r.status, 200, path);
    if (path.endsWith('.png') || path.endsWith('.webp') || path.endsWith('.jpg')) assert(r.headers.get('content-type').startsWith('image/'), path);
  }
}
console.log(JSON.stringify({base, projects: projects.length, uniqueUsedImages: paths.length, introductionEmpty:true, privateDraftExcluded:true, validAssets:true, httpChecked:!!baseUrl},null,2));
