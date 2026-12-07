import { useEffect, useRef, useState } from 'react';
import { profile, skills, projects, workEnvironment } from './data/portfolio';

const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

function ExternalLinks({ links }) {
  const items = [
    links.github && { href: links.github, label: 'GitHub' },
    links.demo && { href: links.demo, label: '서비스 보기' },
    links.email && { href: `mailto:${links.email}`, label: '이메일' },
  ].filter(Boolean);
  if (!items.length) return null;
  return <div className="external-links">{items.map(({ href, label }) => <a key={label} href={href} {...(!href.startsWith('mailto:') && { target: '_blank', rel: 'noreferrer' })}>{label}</a>)}</div>;
}

function Placeholder({ title, label }) {
  return <div className="placeholder" role="img" aria-label={`${title} 이미지 자리`}>
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true"><rect x="9" y="9" width="30" height="30" rx="2" stroke="currentColor"/><path d="m9 32 10-10 9 9 5-5 6 6" stroke="currentColor"/><circle cx="30" cy="18" r="3" stroke="currentColor"/></svg>
    <span>{label || title}</span>
  </div>;
}

function ProjectImage({ item, projectId, onOpen, priority = false, className = '' }) {
  const [failed, setFailed] = useState(false);
  const hasImage = item.src && !failed;
  return <figure className={`project-image ${className}`}>
    {hasImage ? <div className={`image-button image-${projectId}`}>
      <img src={asset(item.src)} alt={item.alt} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} onError={() => setFailed(true)} />
      <span className="zoom-label" aria-hidden="true"><span>+</span> 이미지 확대</span>
      <button className="media-open" onClick={() => onOpen(item)} aria-label={`${item.title} 이미지 확대`} />
    </div> : <Placeholder title={item.title} label={item.placeholder} />}
    {item.caption && <figcaption>{item.caption}</figcaption>}
  </figure>;
}

function Lightbox({ item, onClose }) {
  const ref = useRef(null);
  const handleKeyDown = (event) => {
    // There is one interactive control in this image dialog. Keep Tab inside it.
    if (event.key === 'Tab') {
      event.preventDefault();
      ref.current?.querySelector('.close-button')?.focus();
    }
  };
  useEffect(() => {
    if (!item) return;
    const dialog = ref.current;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [item]);
  if (!item) return null;
  return <dialog ref={ref} className="lightbox" aria-labelledby="lightbox-title" onKeyDown={handleKeyDown} onCancel={onClose} onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <div className="lightbox-content">
      <div className="lightbox-header"><h2 id="lightbox-title">{item.title}</h2><button className="close-button" autoFocus onClick={onClose}>닫기 <span aria-hidden="true">×</span></button></div>
      <img src={asset(item.src)} alt={item.alt} />
      {item.caption && <p>{item.caption}</p>}
    </div>
  </dialog>;
}

function Gallery({ projectId, title, description, items, defaultCategory = '전체', layout = '', onOpen }) {
  const [filter, setFilter] = useState(defaultCategory);
  const categories = ['전체', ...new Set(items.map((item) => item.category))];
  const images = items.filter((item) => filter === '전체' || item.category === filter);
  if (!items.length) return null;
  return <>
    <div className="gallery-heading"><h4>{title}</h4>{description && <p>{description}</p>}</div>
    <div className="gallery-filters" role="group" aria-label={`${title} 이미지 분류`}>
      {categories.map((category) => <button key={category} aria-pressed={filter === category} onClick={() => setFilter(category)}>{category}</button>)}
    </div>
    <div className={`gallery-grid ${layout === 'mobile' ? 'gallery-mobile' : ''}`} aria-live="polite" aria-atomic="true">
      {images.map((item) => <div className="gallery-item" key={item.id}><ProjectImage item={item} projectId={projectId} onOpen={onOpen} /><div className="gallery-item-title"><h5>{item.title}</h5><span>{item.category}</span></div></div>)}
    </div>
  </>;
}

function ContributionList({ items }) {
  return <ul className="contribution-list">{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

function Project({ project, onOpen, onClose }) {
  return <article className={`project project-${project.id}`} aria-labelledby={`${project.id}-title`}>
    <div className="project-heading">
      <div><p className="eyebrow">{project.category}</p><h3 id={`${project.id}-title`}>{project.name}<span className="project-title-dot">.</span></h3></div>
      <p className="project-description">{project.description}</p>
    </div>
    <ProjectImage item={project.cover} projectId={project.id} onOpen={onOpen} className="project-cover" />
    <div className="project-information">
      <div className="project-meta">
        <div><span className="meta-label">팀 구성</span><p>{project.team}</p><p className="muted">{project.position}</p></div>
        <div><span className="meta-label">{project.id === 'simus' ? '제작 도구' : '프로젝트 기술'}</span><div className="tech-tags">{project.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div>{project.environment && <p className="muted environment-label">{project.environment}</p>}</div>
        <ExternalLinks links={project.links} />
      </div>
      <div className="project-role"><span className="meta-label">내가 맡은 작업</span><p className="role-text">{project.role}</p><ContributionList items={project.contributions} /></div>
    </div>
    <Gallery projectId={project.id} title={project.galleryTitle} description={project.galleryDescription} items={project.gallery} defaultCategory={project.defaultGalleryCategory} onOpen={onOpen} />
    {(project.additionalWork || []).filter((work) => work.published).map((work) => <section className="additional-work" key={work.id} aria-labelledby={`${project.id}-${work.id}-title`}>
      <h4 id={`${project.id}-${work.id}-title`}>{work.title}</h4>
      {work.description && <p>{work.description}</p>}
      {work.contributions?.length > 0 && <ContributionList items={work.contributions} />}
      <Gallery projectId={project.id} title={`${work.title} 화면`} items={work.gallery || []} layout={work.layout} onOpen={onOpen} />
    </section>)}
    <button className="project-close" onClick={onClose}>프로젝트 닫기 <span aria-hidden="true">×</span></button>
  </article>;
}

const projectFromHash = () => projects.find((project) => `#${project.id}` === window.location.hash)?.id || null;

function ProjectModal({ project, onOpen, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus({ preventScroll: true });
    };
  }, [project]);
  return <dialog ref={ref} className="project-modal" aria-label={`${project.name} 프로젝트 상세`} onCancel={(event) => { event.preventDefault(); onClose(); }} onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <div className="project-modal-surface">
      <div className="project-modal-bar"><span>{project.name}</span><button autoFocus className="project-modal-close" onClick={onClose} aria-label="프로젝트 팝업 닫기">닫기 <span aria-hidden="true">×</span></button></div>
      <div className="project-modal-body"><Project project={project} onOpen={onOpen} onClose={onClose} /></div>
    </div>
  </dialog>;
}

export default function App() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedProject, setSelectedProject] = useState(projectFromHash);
  const previousHash = useRef('');
  useEffect(() => {
    const updateProject = () => { setSelectedImage(null); setSelectedProject(projectFromHash()); };
    window.addEventListener('hashchange', updateProject);
    return () => window.removeEventListener('hashchange', updateProject);
  }, []);
  const selectProject = (id) => {
    previousHash.current = window.location.hash;
    setSelectedImage(null);
    setSelectedProject(id);
    window.location.hash = id;
  };
  const closeProject = () => {
    setSelectedImage(null);
    setSelectedProject(null);
    window.history.replaceState(null, '', window.location.pathname + window.location.search + previousHash.current);
  };
  return <>
    <a className="skip-link" href="#main">본문으로 바로가기</a>
    <header className="site-header"><div className="header-inner"><a className="brand" href="#top" aria-label="손민경 포트폴리오 첫 화면"><span className="brand-mark" aria-hidden="true">m.</span><span>{profile.name}</span></a><nav aria-label="주요 메뉴"><a href="#about">소개</a><a href="#skills">기술스택</a><a href="#projects">프로젝트</a></nav></div></header>
    <main id="main" className="page-shell">
      <section id="top" className="hero-overview" aria-labelledby="hero-title">
        <div className="overview-profile">
          <h1 id="hero-title">{profile.name}</h1>
          <p className="overview-focus">디자인 · 프론트엔드 · 에셋 제작</p>
          <div id="about" className="overview-about">
            <h2>소개</h2>
            <div className={`overview-introduction ${!profile.introduction ? 'is-empty' : ''}`}>{profile.introduction && <p>{profile.introduction}</p>}</div>
          </div>
          <div className="overview-toolkit">
            <h2>기술스택</h2>
            <ul>{skills.map((skill) => <li key={skill.name}>{skill.name}</li>)}</ul>
            <p className="overview-environment">적용 환경 <strong>{workEnvironment.name}</strong></p>
          </div>
          <ExternalLinks links={profile.links} />
        </div>
        <div className="overview-work">
          <div className="overview-work-heading"><h2>참여 프로젝트</h2><span>{projects.length}개의 팀 프로젝트</span></div>
          <div className="overview-projects">{projects.map((project) => <a className="overview-project" key={project.id} href={`#${project.id}`} aria-haspopup="dialog" onClick={(event) => { event.preventDefault(); selectProject(project.id); }}>
            <div className={`overview-project-image overview-image-${project.id}`}><img src={asset(project.cover.src)} alt={project.cover.alt} fetchPriority="high" /></div>
            <div className="overview-project-text"><div className="overview-project-title"><h3>{project.name}</h3><span aria-hidden="true">+</span></div><p className="overview-team">{project.teamSummary}</p><ul className="overview-task-list">{project.overviewTasks.map((task) => <li key={task}>{task}</li>)}</ul></div>
          </a>)}</div>
          <a className="overview-all-work" href="#projects">프로젝트 자세히 보기 <span aria-hidden="true">+</span></a>
        </div>
      </section>
      <section id="skills" className="skills section-grid" aria-labelledby="skills-title"><div><p className="eyebrow">TOOLKIT</p><h2 id="skills-title">기술스택</h2></div><div><ul className="skill-list">{skills.map((skill) => <li key={skill.name}><span className="skill-mark" aria-hidden="true">{skill.mark}</span><span className="skill-name">{skill.name}</span><span className="skill-context">{skill.context}</span></li>)}</ul><div className="work-environment"><span className="meta-label">프로젝트 환경</span><p><strong>{workEnvironment.name}</strong><span>{workEnvironment.description}</span></p></div></div></section>
      <section id="projects" className="projects" aria-labelledby="projects-title">
        <div className="section-title-row"><div><p className="eyebrow">PROJECTS</p><h2 id="projects-title">참여한 프로젝트</h2></div><p>프로젝트를 선택하면 작업 내용과 이미지를 볼 수 있습니다.</p></div>
        <div className="project-list">{projects.map((project) => <button className="project-entry" key={project.id} aria-haspopup="dialog" onClick={() => selectProject(project.id)}>
          <span className="project-entry-name">{project.name}</span><span className="project-entry-role">{project.shortRole}</span><span className="project-entry-action">자세히 보기 <span aria-hidden="true">↗</span></span>
        </button>)}</div>
      </section>
    </main>
    <footer className="site-footer"><div className="footer-inner"><a className="footer-name" href="#top">{profile.name}</a><ExternalLinks links={profile.links} /><a className="back-top" href="#top">맨 위로</a></div></footer>
    {selectedProject && <ProjectModal key={selectedProject} project={projects.find((project) => project.id === selectedProject)} onOpen={setSelectedImage} onClose={closeProject} />}
    <Lightbox item={selectedImage} onClose={() => setSelectedImage(null)} />
  </>;
}
