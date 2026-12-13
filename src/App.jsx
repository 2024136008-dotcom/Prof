import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { profile, projects, skills } from './data/portfolio';

const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
const readRoute = () => window.location.hash;
const projectUrl = (id) => `#/projects/${id}`;
const Arrow = () => <span aria-hidden="true">↗</span>;

function Links({ links }) {
  const labels = { github: 'GitHub', demo: '서비스 보기', email: '이메일', resume: '이력서', blog: '블로그' };
  return <div className="links">{Object.entries(links).filter(([, value]) => value).map(([key, value]) => <a key={key} href={key === 'email' ? `mailto:${value}` : value} {...(key !== 'email' && { target: '_blank', rel: 'noreferrer' })}>{labels[key]} <Arrow /></a>)}</div>;
}

function Picture({ item, onOpen, className = '', eager = false }) {
  const [failed, setFailed] = useState(false);
  return <figure className={`picture ${className}`}>
    {item.src && !failed ? <button className="picture-button" onClick={() => onOpen(item)} aria-label={`${item.title} 이미지 확대`}>
      <img src={asset(item.src)} alt={item.alt} loading={eager ? 'eager' : 'lazy'} onError={() => setFailed(true)} />
      <span className="picture-zoom" aria-hidden="true">확대 <Arrow /></span>
    </button> : <div className="image-space" role="img" aria-label={item.alt || item.title}>{item.title}</div>}
    <figcaption>{item.caption}</figcaption>
  </figure>;
}

function Lightbox({ item, close }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    const previousFocus = document.activeElement;
    const overflow = document.body.style.overflow;
    dialog.showModal(); document.body.style.overflow = 'hidden';
    return () => { dialog.close(); document.body.style.overflow = overflow; previousFocus?.focus({ preventScroll: true }); };
  }, []);
  return <dialog className="lightbox" ref={ref} aria-labelledby="image-title" onCancel={(e) => { e.preventDefault(); close(); }} onClick={(e) => { if (e.target === e.currentTarget) close(); }} onKeyDown={(e) => { if (e.key === 'Tab') { e.preventDefault(); ref.current.querySelector('button').focus(); } }}>
    <div className="lightbox-inner"><div className="lightbox-head"><h2 id="image-title">{item.title}</h2><button autoFocus onClick={close}>닫기 <span aria-hidden="true">×</span></button></div><img src={asset(item.src)} alt={item.alt} /><p>{item.caption}</p></div>
  </dialog>;
}

function Home({ rememberScroll }) {
  const hasContact = Object.values(profile.links).some(Boolean);
  return <>
    <section className="home-hero wrap" id="top" aria-labelledby="home-title">
      <div className="hero-meta"><span>손민경의 작업 기록</span><span>화면 디자인에서 3D 에셋까지</span></div>
      <div className="hero-heading"><h1 id="home-title">손민경<span className="name-dot">.</span></h1><p>화면을 만들고,<br />도시를 채우는 작업.</p></div>
      <div className="hero-bottom"><p>{profile.fields.join(' / ')}</p><a href="#work" className="text-link">두 프로젝트 살펴보기 <span aria-hidden="true">↓</span></a></div>
      <div className="hero-previews">{projects.map((p) => <a className={`hero-preview ${p.id}`} href={projectUrl(p.id)} key={p.id} onClick={rememberScroll}>
        <div className="preview-image"><img src={asset((p.preview || p.cover).src)} alt={(p.preview || p.cover).alt} fetchPriority="high" /></div>
        <div className="preview-label"><span><small>{p.number}</small> {p.name}</span><span>{p.id === 'fluento' ? '화면 디자인 · 프론트엔드' : '에셋 제작'} <Arrow /></span></div>
      </a>)}</div>
      <div className="hero-tools"><span>사용 기술·도구</span><p>React · JavaScript · HTML · CSS · Blender · Flutter</p></div>
    </section>

    <section id="work" className="work-section wrap" aria-labelledby="work-title"><div className="section-heading"><span className="index-label">01 / 작업</span><h2 id="work-title">서로 다른 방식으로,<br />경험을 만드는 일.</h2><p>서비스 화면과 도시 에셋.<br />두 팀 프로젝트에서 맡은 작업입니다.</p></div>
      {projects.map((p) => <article className={`work-row ${p.id}`} key={p.id}>
        <a href={projectUrl(p.id)} className="work-visual" onClick={rememberScroll} aria-label={`${p.name} 작업 상세 보기`}><img src={asset((p.preview || p.cover).src)} alt={(p.preview || p.cover).alt} loading="lazy" /><span className="work-open" aria-hidden="true"><Arrow /></span></a>
        <div className="work-copy"><div className="project-kicker"><span>{p.number}</span><span>{p.discipline}</span></div><h3><a href={projectUrl(p.id)} onClick={rememberScroll}>{p.name}</a></h3><p className="work-brief">{p.brief}</p><p className="work-team">{p.team} / {p.position}</p><ul className="task-summary">{p.tasks.slice(0, 3).map((task) => <li key={task}>{task}</li>)}</ul><p className="work-tools">{p.personalTools.join(' · ')}</p><a className="text-link" href={projectUrl(p.id)} onClick={rememberScroll}>작업 이야기 보기 <Arrow /></a></div>
      </article>)}
    </section>

    <section className="skills-section" id="skills" aria-labelledby="skills-title"><div className="wrap skills-layout"><div><span className="index-label">02 / 기술·도구</span><h2 id="skills-title">작업에 쓰인<br />기술과 도구.</h2><p className="section-intro">어떤 작업에 사용했는지 함께 정리했습니다.</p></div><div>{skills.map((group) => <div className="skill-group" key={group.group}><h3>{group.group}</h3><dl>{group.items.map((s) => <div key={s.name}><dt>{s.name}</dt><dd>{s.use}{s.project && <span>{s.project}</span>}</dd></div>)}</dl></div>)}<p className="environment"><strong>Unity</strong><span>SIM:US 제작 에셋의 적용 환경</span></p></div></div></section>

    <section id="about" className="about-section wrap" aria-labelledby="about-title"><span className="index-label">03 / 소개</span><div><h2 id="about-title">소개</h2><div className={`introduction ${!profile.introduction ? 'empty' : ''}`}>{profile.introduction && <p>{profile.introduction}</p>}</div></div></section>
    {hasContact && <section id="contact" className="contact-section wrap"><h2>연락</h2><Links links={profile.links} /></section>}
  </>;
}

function CaseStudy({ project: p, onOpen }) {
  const sections = [{ id: 'overview', label: '프로젝트' }, { id: 'role', label: '담당 작업' }, { id: 'cases', label: p.cases.length ? '주요 사례' : '제작 범위' }, { id: 'gallery', label: '결과 이미지' }, { id: 'validation', label: '확인한 범위' }];
  const other = projects.find((item) => item.id !== p.id);
  return <div className={`case-page ${p.id}`}>
    <div className="wrap"><a href="#work" className="back-link">← 프로젝트 목록</a><header className="case-header"><p className="project-kicker">{p.number} / {p.discipline}</p><h1 tabIndex={-1}>{p.name}<span className="name-dot">.</span></h1><div className="case-lead"><h2>{p.headline}</h2><p>{p.summary}</p></div></header><Picture item={p.cover} eager onOpen={onOpen} className="case-cover" /></div>
    <div className="case-body wrap"><nav className="case-toc" aria-label="상세 목차">{sections.map((s, i) => <a href={`#/projects/${p.id}/${s.id}`} key={s.id}><span>0{i + 1}</span>{s.label}</a>)}</nav><div className="case-content">
      <section id="overview"><span className="index-label">01 / 프로젝트</span><h2>무엇을 만드는 프로젝트인가요?</h2><p className="body-lead">{p.context}</p><ol className="flow">{p.flow.map((step, i) => <li key={step}><span>0{i + 1}</span>{step}</li>)}</ol></section>
      <section id="role"><span className="index-label">02 / 담당 작업</span><h2>이 프로젝트에서 맡은 일.</h2><p className="body-lead">{p.role}</p><ul className="role-list">{p.tasks.map((task) => <li key={task}>{task}</li>)}</ul><dl className="facts"><div><dt>팀 구성</dt><dd>{p.team} / {p.position}</dd></div><div><dt>직접 사용한 기술·도구</dt><dd>{p.personalTools.join(' · ')}</dd></div>{p.environment && <div><dt>적용 환경</dt><dd>{p.environment}</dd></div>}<div><dt>프로젝트 전체 구성</dt><dd>{p.projectTools.join(' · ')}<small>팀 프로젝트의 기술 구성</small></dd></div></dl><Links links={p.links} /></section>
      <section id="cases"><span className="index-label">03 / {p.cases.length ? '주요 사례' : '제작 범위'}</span><h2>{p.cases.length ? '화면 뒤의 구현 이야기.' : p.scopeTitle}</h2>
        {p.cases.map((c, i) => <article className="work-case" key={c.id}><div className="case-label"><span>0{i + 1}</span>{c.label}</div><h3>{c.title}</h3><p className="case-need">{c.need}</p>{c.image && <Picture item={c.image} onOpen={onOpen} />}<dl className="case-story"><div><dt>맡은 작업</dt><dd>{c.work}</dd></div><div><dt>구현 방식</dt><dd>{c.implementation}</dd></div><div><dt>확인한 결과</dt><dd>{c.result}</dd></div></dl><details className="evidence"><summary>구현 근거 파일 <span aria-hidden="true">+</span></summary><ul>{c.evidence.map((e) => <li key={e}><code>{e}</code></li>)}</ul></details></article>)}
        {p.scopes?.map((scope, i) => <article className="asset-scope" key={scope.title}><span className="asset-number">0{i + 1}</span><div><p className="scope-keywords">{scope.keywords}</p><h3>{scope.title}</h3><p>{scope.text}</p>{scope.image && <Picture item={scope.image} onOpen={onOpen} />}{scope.process && <p>{scope.process}</p>}</div></article>)}
      </section>
      <section id="gallery"><span className="index-label">04 / 결과 이미지</span><h2>{p.galleryTitle}</h2><div className="case-gallery">{p.gallery.map((item) => <Picture key={item.src} item={item} onOpen={onOpen} />)}</div></section>
      <section id="validation" className="validation-section"><span className="index-label">05 / 확인한 범위</span><h2>결과와 자료의 범위.</h2><p>{p.validation}</p></section>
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
  const hasContact = Object.values(profile.links).some(Boolean);
  return <>
    <a href="#main" className="skip-link" onClick={(event) => { event.preventDefault(); const main = document.getElementById("main"); main.focus({ preventScroll: true }); main.scrollIntoView(); }}>본문으로 바로가기</a>
    <header className="site-header"><div className="wrap header-inner"><a className="brand" href="#top" aria-label="손민경 첫 화면">손민경<span aria-hidden="true">*</span></a><nav aria-label="주요 메뉴"><a href="#work">프로젝트</a><a href="#skills">기술·도구</a><a href="#about">소개</a>{hasContact && <a href="#contact">연락</a>}</nav></div></header>
    <main id="main" tabIndex={-1}>{isDetail ? project ? <CaseStudy key={project.id} project={project} onOpen={setImage} /> : <section className="not-found wrap"><h1>프로젝트를 찾을 수 없습니다.</h1><a href="#work">프로젝트 목록으로 돌아가기 →</a></section> : <Home rememberScroll={() => { homeScroll.current = window.scrollY; }} />}</main>
    <footer className="site-footer wrap"><a href="#top">손민경<span aria-hidden="true">*</span></a><p>화면 디자인 · 프론트엔드 · 3D 에셋 제작</p><a href="#top" className="top-link">처음으로 ↑</a></footer>
    {image && <Lightbox item={image} close={() => setImage(null)} />}
  </>;
}
