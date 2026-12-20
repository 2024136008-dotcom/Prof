import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { profile, projects, skills } from './data/portfolio';
import { HeroArt, PixelIcon, projectIcon } from './components/PixelArt';
import { useReadingSection } from './hooks/useReadingSection';

const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
const readRoute = () => window.location.hash;
const projectUrl = (id) => `#/projects/${id}`;
const scrollCurrentSection = (event, id) => {
  if (event.currentTarget.hash === window.location.hash) {
    event.preventDefault();
    document.getElementById(id)?.scrollIntoView();
  }
};
const Arrow = () => <span aria-hidden="true">↗</span>;
const DownloadIcon = () => <svg className="download-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" strokeLinejoin="miter" aria-hidden="true" focusable="false"><path d="M12 3v12m-4-4 4 4 4-4M5 17v4h14v-4" /></svg>;
const PersonName = () => <span className="person-name"><span>{profile.name}</span><svg className="person-name-mark" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" /></svg></span>;

function Links({ links }) {
  const labels = { github: 'GitHub', demo: '서비스 보기', email: '이메일', resume: '이력서', blog: '블로그' };
  return <div className="links">{Object.entries(links).filter(([, value]) => value).map(([key, value]) => <a key={key} href={key === 'email' ? `mailto:${value}` : value} {...(key !== 'email' && { target: '_blank', rel: 'noreferrer' })}>{labels[key]} <Arrow /></a>)}</div>;
}

function Picture({ item, onOpen, className = '', eager = false }) {
  const [failed, setFailed] = useState(false);
  const orientation = item.height > item.width * 1.15 ? 'picture-portrait' : 'picture-landscape';
  return <figure className={`picture ${orientation} ${className}`}>
    {item.src && !failed ? <button className="picture-button" onClick={() => onOpen(item)} aria-label={`${item.title} 이미지 확대`}>
      <img src={asset(item.src)} alt={item.alt} width={item.width} height={item.height} loading={eager ? 'eager' : 'lazy'} onError={() => setFailed(true)} />
      <span className="picture-zoom" aria-hidden="true">확대 <Arrow /></span>
    </button> : <div className="image-space" role="img" aria-label={item.alt || item.title}>{item.title}</div>}
    <figcaption><strong>{item.title}</strong><span>{item.caption}</span>{item.description && <p>{item.description}</p>}</figcaption>
  </figure>;
}

function Lightbox({ item, close }) {
  const ref = useRef(null);
  const closeButton = useRef(null);
  const [zoomed, setZoomed] = useState(false);
  useEffect(() => {
    const dialog = ref.current;
    const previousFocus = document.activeElement;
    const overflow = document.body.style.overflow;
    dialog.showModal(); closeButton.current?.focus(); document.body.style.overflow = 'hidden';
    return () => { dialog.close(); document.body.style.overflow = overflow; previousFocus?.focus({ preventScroll: true }); };
  }, []);
  return <dialog className={`lightbox ${zoomed ? 'is-zoomed' : ''}`} ref={ref} aria-labelledby="image-title" onCancel={(e) => { e.preventDefault(); close(); }} onClick={(e) => { if (e.target === e.currentTarget) close(); }} onKeyDown={(e) => {
    if (e.key !== 'Tab') return;
    const buttons = [...ref.current.querySelectorAll('button:not(:disabled)')];
    const first = buttons[0], last = buttons[buttons.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }}>
    <div className="lightbox-inner"><div className="lightbox-head"><h2 id="image-title">{item.title}</h2><div className="lightbox-actions"><button aria-pressed={zoomed} onClick={() => setZoomed(!zoomed)}>{zoomed ? '화면에 맞추기' : '크게 보기'}</button><button ref={closeButton} autoFocus onClick={close}>닫기 <span aria-hidden="true">×</span></button></div></div><img src={asset(item.src)} alt={item.alt} style={{ '--image-width': `${item.width}px` }} /><p>{item.caption}</p></div>
  </dialog>;
}

function Home({ rememberScroll }) {
  return <>
    <section className="profile-hero wrap" id="top" aria-labelledby="home-title">
      <div className="profile-intro" id="about"><div className="profile-intro-copy"><span className="index-label">소개</span><h1 id="home-title"><span className="hero-greeting">{profile.hero.greeting}</span><span>{profile.hero.role}</span><span><strong>{profile.name}</strong>{profile.hero.suffix}</span></h1><p className="profile-fields">{profile.fields.join(' · ')}</p><div className={`introduction ${!profile.introduction ? 'empty' : ''}`}>{profile.introduction.split(/\n\s*\n/).filter(Boolean).map(text => <p key={text}>{text}</p>)}</div><div className="hero-actions"><a href="#work" className="text-link">프로젝트 살펴보기 <span aria-hidden="true">↓</span></a>{profile.portfolioPdf?.src && <a className="text-link pdf-download" href={asset(profile.portfolioPdf.src)} download={profile.portfolioPdf.fileName} aria-label="PDF 다운로드">PDF <DownloadIcon /></a>}</div></div><HeroArt /></div>
      <section className="personal-skills" id="skills" aria-labelledby="skills-title"><h2 className="index-label" id="skills-title">기술스택</h2><div className="personal-skill-groups">{skills.map((group, index) => <div key={group.group}><h3><PixelIcon kind={['code', 'mobile', 'cube', 'server'][index]} />{group.group}</h3><ul>{group.items.map((s) => <li key={s.name}><strong>{s.name}</strong>{s.use && <span>{s.use}</span>}</li>)}</ul></div>)}</div></section>
    </section>
    <section id="work" className="work-section wrap" aria-labelledby="work-title"><div className="section-heading"><h2 id="work-title"><PixelIcon />참여한 프로젝트</h2><p>서비스 화면, 도시 맵, 모바일 앱.<br />세 프로젝트의 작업을 소개합니다.</p></div>
      <div className="project-grid">{projects.map((p) => <article className={`work-row ${p.id}`} key={p.id}>
        <span className="project-sticker" aria-hidden="true"><PixelIcon kind={projectIcon(p.id)} /></span>
        <a href={projectUrl(p.id)} className="work-visual" onClick={rememberScroll} aria-label={`${p.name} 작업 상세 보기`}><img src={asset((p.preview || p.cover).src)} alt={(p.preview || p.cover).alt} width={(p.preview || p.cover).width} height={(p.preview || p.cover).height} loading="lazy" /><span className="work-open" aria-hidden="true"><Arrow /></span></a>
        <div className="work-copy"><div className="project-kicker"><span>{p.number}</span><span>{p.discipline}</span></div><h3><a href={projectUrl(p.id)} onClick={rememberScroll}>{p.name}</a></h3><p className="work-brief">{p.brief}</p><p className="work-team">{p.team} / {p.position}</p><ul className="task-summary">{p.tasks.map((task) => <li key={task}>{task}</li>)}</ul><p className="work-tools">{p.personalTools.join(' · ')}</p><a className="text-link" href={projectUrl(p.id)} onClick={rememberScroll}>작업 이야기 보기 <Arrow /></a></div>
      </article>)}</div>
    </section>
    <section id="contact" className="contact-section wrap" aria-labelledby="contact-title"><div><span className="index-label">연락</span><h2 id="contact-title">GitHub · 이메일</h2></div><div className="contact-addresses">{profile.links.github && <a href={profile.links.github} target="_blank" rel="noreferrer"><span>GitHub</span><strong>{profile.links.github.replace(/^https?:\/\//, '')}</strong><Arrow /></a>}{profile.links.email && <a href={`mailto:${profile.links.email}`}><span>이메일</span><strong>{profile.links.email}</strong><Arrow /></a>}{profile.portfolioPdf?.src && <a href={asset(profile.portfolioPdf.src)} download={profile.portfolioPdf.fileName} aria-label="PDF 다운로드"><span>PDF</span><strong>다운로드</strong><DownloadIcon /></a>}</div></section>
  </>;
}

function CaseStudy({ project: p, onOpen }) {
  const { contentRef, currentSection } = useReadingSection();
  const sections = [{ id: 'overview', label: '프로젝트' }, { id: 'role', label: '담당 작업' }, { id: 'cases', label: p.cases.length ? '주요 사례' : '제작 범위' }, { id: 'gallery', label: '화면과 제작물' }, { id: 'validation', label: '작업 정리' }];
  if (p.retrospective) sections.push({ id: 'retrospective', label: '작업을 돌아보며' });
  const other = projects[(projects.findIndex((item) => item.id === p.id) + 1) % projects.length];
  return <div className={`case-page ${p.id}`}>
    <div className="wrap"><a href="#work" className="back-link">← 프로젝트 목록</a><header className="case-header"><PixelIcon kind={projectIcon(p.id)} className="case-project-art" /><p className="project-kicker">{p.number} / {p.discipline}</p><h1 tabIndex={-1}>{p.name}</h1><div className="case-lead"><h2>{p.headline}</h2><p>{p.summary}</p></div></header><Picture item={p.cover} eager onOpen={onOpen} className="case-cover" /></div>
    <div className="case-body wrap"><nav className="case-toc" aria-label="상세 목차">{sections.map((s, i) => <a href={`#/projects/${p.id}/${s.id}`} aria-current={currentSection === s.id ? 'location' : undefined} onClick={event => scrollCurrentSection(event, s.id)} key={s.id}><span>0{i + 1}</span>{s.label}</a>)}</nav><div className="case-content" ref={contentRef}>
      <section id="overview"><span className="index-label">01 / 프로젝트</span><h2>무엇을 만드는 프로젝트인가요?</h2><p className="body-lead">{p.context}</p>{p.overview?.map(text => <p className="overview-text" key={text}>{text}</p>)}<ol className="flow">{p.flow.map((step, i) => <li key={step}><span>0{i + 1}</span>{step}</li>)}</ol></section>
      <section id="role"><span className="index-label">02 / 담당 작업</span><h2>이 프로젝트에서 맡은 일.</h2><p className="body-lead">{p.role}</p><ul className="role-list">{p.tasks.map((task) => <li key={task}>{task}</li>)}</ul>{p.collaboration && <p className="collaboration">{p.collaboration}</p>}<dl className="facts"><div><dt>팀 구성</dt><dd>{p.team} / {p.position}</dd></div><div><dt>직접 사용한 기술·도구</dt><dd>{p.personalTools.join(' · ')}</dd></div>{p.environment && <div><dt>적용 환경</dt><dd>{p.environment}</dd></div>}<div><dt>프로젝트 전체 구성</dt><dd>{p.projectTools.join(' · ')}<small>프로젝트 전체 기술 구성</small></dd></div></dl><Links links={p.links} /></section>
      <section id="cases"><span className="index-label">03 / {p.cases.length ? '주요 사례' : '제작 범위'}</span><h2>{p.caseTitle || (p.cases.length ? '화면 뒤의 구현 이야기.' : p.scopeTitle)}</h2>
        {p.cases.length >= 3 && <nav className="case-jumps" aria-label="사례 바로가기">{p.cases.map((c, i) => <a href={`#/projects/${p.id}/case-${c.id}`} onClick={event => scrollCurrentSection(event, `case-${c.id}`)} key={c.id}><span>0{i + 1}</span>{c.label}</a>)}</nav>}
        {p.scopes?.map((scope, i) => <article className="asset-scope" key={scope.title}><span className="asset-number">0{i + 1}</span><div><p className="scope-keywords">{scope.keywords}</p><h3>{scope.title}</h3><p>{scope.text}</p>{scope.image && <Picture item={scope.image} onOpen={onOpen} />}{scope.process && <p>{scope.process}</p>}</div></article>)}
        {p.cases.map((c, i) => <article className={`work-case ${c.className || ''}`} id={`case-${c.id}`} key={c.id}><div className="case-label"><span>0{i + 1}</span>{c.label}</div><h3>{c.title}</h3><p className="case-need">{c.need}</p>{c.image && <Picture item={c.image} onOpen={onOpen} />}{c.chapters ? c.chapters.map(chapter => <div className="case-chapter" key={chapter.title}><h4>{chapter.title}</h4><p>{chapter.text}</p>{chapter.media?.length > 0 && <div className="chapter-media">{chapter.media.map(item => <Picture key={item.src} item={item} onOpen={onOpen} />)}</div>}</div>) : <dl className="case-story"><div><dt>맡은 작업</dt><dd>{c.work}</dd></div><div><dt>구성 방식</dt><dd>{c.implementation}</dd></div>{c.result && <div><dt>작업 흐름</dt><dd>{c.result}</dd></div>}</dl>}{c.note && <aside className="case-note"><h4>{c.note.title}</h4><p>{c.note.text}</p></aside>}</article>)}

      </section>
      <section id="gallery"><span className="index-label">04 / 화면과 제작물</span><h2>{p.galleryTitle}</h2>{p.screenGroups?.map(group => <div className="screen-group" key={group.title}><h3>{group.title}</h3><p className="screen-group-intro">{group.text}</p><div className="case-gallery">{group.images.map(item => <Picture key={item.src} item={item} onOpen={onOpen} />)}</div></div>)}{p.gallery.length > 0 && <div className="case-gallery">{p.gallery.map(item => <Picture key={item.src} item={item} onOpen={onOpen} />)}</div>}</section>
      <section id="validation" className="validation-section"><span className="index-label">05 / 작업 정리</span><h2>{p.closingTitle}</h2>{p.closing.map(text => <p key={text}>{text}</p>)}</section>
      {p.retrospective && <section id="retrospective" className="retrospective"><span className="index-label">06 / 회고</span><h2>{p.retrospective.title}</h2>{p.retrospective.paragraphs.map(text => <p key={text}>{text}</p>)}</section>}
    </div></div>
    <a className="next-project wrap" href={projectUrl(other.id)}><span>다음 프로젝트</span><strong>{other.name}</strong><Arrow /></a>
  </div>;
}

export default function App() {
  const [route, setRoute] = useState(readRoute);
  const [image, setImage] = useState(null);
  const homeScroll = useRef(0);
  const previousProject = useRef(null);
  const [, , id, section] = route.split('/');
  const isDetail = route.startsWith('#/projects/');
  const project = isDetail ? projects.find((p) => p.id === id) : null;
  useEffect(() => { const update = () => { setImage(null); setRoute(readRoute()); }; window.addEventListener('hashchange', update); return () => window.removeEventListener('hashchange', update); }, []);
  useLayoutEffect(() => {
    document.title = project ? `${project.name} · 손민경` : '손민경';
    if (section && project) document.getElementById(section)?.scrollIntoView();
    else if (project) { window.scrollTo({ top: 0, behavior: 'instant' }); document.querySelector('main h1')?.focus({ preventScroll: true }); }
    else if (route && !route.startsWith('#/')) document.getElementById(route.slice(1))?.scrollIntoView();
    else if (previousProject.current) window.scrollTo({ top: homeScroll.current, behavior: 'instant' });
    previousProject.current = project?.id;
  }, [route, project, section]);

  return <>
    <a href="#main" className="skip-link" onClick={(event) => { event.preventDefault(); const main = document.getElementById("main"); main.focus({ preventScroll: true }); main.scrollIntoView(); }}>본문으로 바로가기</a>
    <div className="site-shell">
    <PixelIcon kind="cloud" className="shell-cloud" />
    <header className="site-header"><div className="wrap header-inner"><a className="brand" href="#top" aria-label="손민경 첫 화면"><PersonName /></a><nav aria-label="주요 메뉴"><a href="#about">소개</a><a href="#skills">기술스택</a><a href="#work">프로젝트</a><a href="#contact">연락</a></nav></div></header>
    <main id="main" tabIndex={-1}>{isDetail ? project ? <CaseStudy key={project.id} project={project} onOpen={setImage} /> : <section className="not-found wrap"><h1>프로젝트를 찾을 수 없습니다.</h1><a href="#work">프로젝트 목록으로 돌아가기 →</a></section> : <Home rememberScroll={() => { homeScroll.current = window.scrollY; }} />}</main>
    <footer className="site-footer wrap"><a href="#top"><PersonName /></a><p>화면 디자인 · 프론트엔드 · 3D 에셋 제작</p><a href="#top" className="top-link">처음으로 ↑</a></footer>
    <PixelIcon kind="flower" className="shell-flower" />
    </div>
    {image && <Lightbox item={image} close={() => setImage(null)} />}
  </>;
}
