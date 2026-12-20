import assert from 'node:assert/strict';
import { readFile, stat, readdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { profile, projects, skills } from '../src/data/portfolio.js';

assert(profile.hero.role.includes('프론트엔드 개발자'));
assert(profile.introduction.trim());
assert(!profile.introduction.includes('안녕하세요'));
assert.deepEqual(projects.map(p => p.id), ['fluento', 'simus', 'hobbist']);
assert.equal(profile.links.github, 'https://github.com/2024136008-dotcom');
assert.equal(profile.links.email, 'sopmin136008@gmail.com');
assert(skills.some(group => group.items.some(item => item.name === 'Flutter')));
const images = projects.flatMap(p => [p.cover, ...p.gallery, ...p.cases.flatMap(c => [c.image, ...(c.chapters || []).flatMap(ch => ch.media || [])]), ...(p.scopes || []).map(s => s.image), ...(p.screenGroups || []).flatMap(g => g.images)]).filter(Boolean);
const paths = [...new Set(images.map(item => item.src))];
for (const item of images) {
  assert(item.alt && item.caption && item.title);
  assert(item.width > 0 && item.height > 0, 'Reserve real image dimensions for stable section navigation');
  assert(!item.src.startsWith('/') && !item.src.includes('..'));
  await stat(`public/${item.src}`); await stat(`dist/${item.src}`);
}
const html = await readFile('dist/index.html', 'utf8');
assert(!html.includes('/src/main.jsx'));
const base = html.includes('src="/Prof/') ? '/Prof/' : '/';
if (profile.portfolioPdf?.src) {
  const path = profile.portfolioPdf.src;
  assert(path.startsWith('downloads/') && path.endsWith('.pdf') && !path.includes('..'));
  assert(profile.portfolioPdf.fileName.endsWith('.pdf'));
  const original = await readFile(`public/${path}`);
  const built = await readFile(`dist/${path}`);
  assert.equal(original.subarray(0, 5).toString(), '%PDF-', 'Download must contain a real PDF');
  assert(original.equals(built), 'Built PDF must match the downloadable original');
}
for (const [, path] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
  if (path.startsWith(base)) await stat(`dist/${path.slice(base.length)}`);
}
const bundle = (await Promise.all((await readdir('dist/assets')).filter(p => p.endsWith('.js')).map(p => readFile(`dist/assets/${p}`, 'utf8')))).join('');
assert(!/user@example\.com|published:!1|published:false/.test(bundle), 'Private drafts or sample contact in public bundle');
assert(!bundle.includes('images/simus-assets/'), 'Unconfirmed map-use previews must not be public');
assert(!bundle.includes('C:/Project/') && !bundle.includes('C:\\Project\\'));
assert(!/구현 근거 파일|코드에서 확인|사용자 설명으로 확인|이번 자료 분석|src\/pages\/|web\/src\/app\/|mobile\/lib\//.test(bundle), 'Internal review text or source paths leaked');
assert(!projects.some(p => p.cases.some(c => 'evidence' in c)), 'Source evidence must stay in internal docs');
const media = JSON.parse(await readFile('docs/redesign/media-sources.json', 'utf8'));
const fluento = projects.find(p => p.id === 'fluento');
const allowedPc = new Set(['02-ai-friends.png', '03-ai-chat.png', '04-live-correction.png', '06-custom-friend.png']);
for (const item of images.filter(i => i.src.startsWith('images/fluento'))) {
  const source = media.files.find(entry => entry.output === item.src && entry.usedInPortfolio);
  assert(source && ['user-capture', 'user-figma'].includes(source.approvedSource), 'Fluento needs an approved user-provided source');
  const hash = createHash('sha256').update(await readFile(`public/${item.src}`)).digest('hex');
  assert.equal(hash, source.sha256, item.src);
  if (source.approvedSource === 'user-capture') {
    const filename = item.src.split('/').at(-1);
    assert(allowedPc.has(filename));
    assert.equal(hash, createHash('sha256').update(await readFile(`img/${filename}`)).digest('hex'), 'PC image must match user capture');
  }
}
const mobile = fluento.cases.find(c => c.id === 'mobile-ui');
assert(mobile && mobile.chapters.flatMap(ch => ch.media || []).length === 7);
assert(mobile.label.includes('디자인'));
assert(!/07-login|08-signup|09-friend-list|10-chat-list|11-settings/.test(bundle));
for (const dir of ['public/images/fluento', 'dist/images/fluento']) {
  assert((await readdir(dir)).every(name => allowedPc.has(name)), 'Unapproved/unused Fluento captures must not ship');
}
const { futureWork } = await import('../src/data/future-work.js');
assert(futureWork.every(draft => draft.published === false));
for (const draft of futureWork) assert(!bundle.includes(draft.title), 'Unfinished source drafts must not ship');
const baseUrl = process.argv[2];
if (baseUrl) {
  for (const path of ['', 'favicon.svg', ...paths, ...(profile.portfolioPdf?.src ? [profile.portfolioPdf.src] : [])]) {
    const r = await fetch(new URL(path, baseUrl)); assert.equal(r.status, 200, path);
    if (path.endsWith('.png') || path.endsWith('.webp') || path.endsWith('.jpg')) assert(r.headers.get('content-type').startsWith('image/'), path);
    if (path.endsWith('.pdf')) assert(r.headers.get('content-type').startsWith('application/pdf'), path);
  }
}
console.log(JSON.stringify({base, projects: projects.length, uniqueUsedImages: paths.length, introductionProvided:true, fluentoSourcesApproved:true, mobileDesignFrames:7, privateDraftExcluded:true, validAssets:true, httpChecked:!!baseUrl},null,2));
