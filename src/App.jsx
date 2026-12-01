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

function StaticPreview({ item, priority = false }) {
  const container = useRef(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(container.current);
    return () => observer.disconnect();
  }, []);
  return <div className="static-preview" ref={container} aria-hidden="true">
    <iframe title={item.alt} src={asset(item.preview)} width="1440" height="960" loading={priority ? 'eager' : 'lazy'} sandbox="" tabIndex={-1} style={{ transform: `scale(${width / 1440})` }} />
  </div>;
}

function ProjectImage({ item, projectId, onOpen, priority = false, className = '' }) {
  const [failed, setFailed] = useState(false);
  const hasImage = item.src && !failed;
  const hasMedia = item.preview || hasImage;
  return <figure className={`project-image ${className}`}>
    {hasMedia ? <div className={`image-button image-${projectId}`}>
      {item.preview ? <StaticPreview item={item} priority={priority} /> : <img src={asset(item.src)} alt={item.alt} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} onError={() => setFailed(true)} />}
      <span className="zoom-label" aria-hidden="true"><span>+</span> 이미지 확대</span>
      <button className="media-open" onClick={() => onOpen(item)} aria-label={`${item.title} ${item.preview ? '미리보기' : '이미지'} 확대`} />
    </div> : <Placeholder title={item.title} label={item.placeholder} />}
    {item.caption && <figcaption>{item.caption}</figcaption>}
  </figure>;
}

function Lightbox({ item, onClose }) {
  const ref = useRef(null);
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
  return <dialog ref={ref} className="lightbox" aria-labelledby="lightbox-title" onCancel={onClose} onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <div className="lightbox-content">
      <div className="lightbox-header"><h2 id="lightbox-title">{item.title}</h2><button className="close-button" autoFocus onClick={onClose}>닫기 <span aria-hidden="true">×</span></button></div>
      {item.preview ? <StaticPreview item={item} priority /> : <img src={asset(item.src)} alt={item.alt} />}
      {item.caption && <p>{item.caption}</p>}
    </div>
  </dialog>;
}

function Project({ project, onOpen }) {
  const [filter, setFilter] = useState('전체');
  const categories = ['전체', ...new Set(project.gallery.map((item) => item.category))];
  const images = project.gallery.filter((item) => filter === '전체' || item.category === filter);
  return <article id={project.id} className={`project project-${project.id}`} aria-labelledby={`${project.id}-title`}>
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
      <div className="project-role"><span className="meta-label">내가 맡은 작업</span><p className="role-text">{project.role}</p><p className="scope-note">{project.scope}</p></div>
    </div>
    <details className="project-details">
      <summary><span>작업 자세히 보기</span><span className="disclosure-icon" aria-hidden="true" /></summary>
      <div className="details-content"><div className="work-notes">{project.notes.map((note) => <div key={note.title}><h4>{note.title}</h4><p>{note.body}</p></div>)}</div></div>
    </details>
    <div className="gallery-heading"><div><h4>{project.galleryTitle}</h4><p>{project.galleryDescription}</p></div></div>
    <div className="gallery-filters" role="group" aria-label={`${project.name} 이미지 분류`}>
      {categories.map((category) => <button key={category} aria-pressed={filter === category} onClick={() => setFilter(category)}>{category}</button>)}
    </div>
    <div className="gallery-grid" aria-live="polite" aria-atomic="true">
      {images.map((item) => <div className="gallery-item" key={item.id}><ProjectImage item={item} projectId={project.id} onOpen={onOpen} /><div className="gallery-item-title"><h5>{item.title}</h5><span>{item.category}</span></div></div>)}
    </div>
  </article>;
}

export default function App() {
  const [selectedImage, setSelectedImage] = useState(null);
  return <>
    <a className="skip-link" href="#main">본문으로 바로가기</a>
    <header className="site-header"><div className="header-inner"><a className="brand" href="#top" aria-label="손민경 포트폴리오 첫 화면"><span className="brand-mark" aria-hidden="true">m.</span><span>{profile.name}<span className="brand-subtitle">Portfolio</span></span></a><nav aria-label="주요 메뉴"><a href="#about">소개</a><a href="#skills">기술스택</a><a href="#projects">프로젝트</a></nav></div></header>
    <main id="main" className="page-shell">
      <section id="top" className="hero" aria-labelledby="hero-title">
        <div className="hero-heading"><div><p className="eyebrow">SELECTED WORKS</p><h1 id="hero-title">{profile.name}<span>Portfolio<span className="hero-dot">.</span></span></h1></div><a className="pill-link" href="#projects">프로젝트 살펴보기 <span className="link-plus" aria-hidden="true">+</span></a></div>
        <div className="hero-projects">{projects.map((project) => <div className={`hero-project hero-${project.id}`} key={project.id}>
          <div className="hero-image">{project.cover.preview ? <StaticPreview item={project.cover} priority /> : project.cover.src ? <img src={asset(project.cover.src)} alt={project.cover.alt} fetchPriority="high" /> : <Placeholder title={project.name} />}<span className="hero-image-label">{project.id === 'fluento' ? '원본 코드 · 정적 미리보기' : '프로젝트 전경 · 작업본'}</span></div>
          <div className="hero-project-caption"><span className="hero-project-name">{project.name}</span><span>{project.shortRole}</span><span className="hero-project-plus" aria-hidden="true">+</span></div>
          <a className="hero-project-target" href={`#${project.id}`} aria-label={`${project.name} 프로젝트 보기`} />
        </div>)}</div>
      </section>
      <section id="about" className="about section-grid" aria-labelledby="about-title"><div><p className="eyebrow">ABOUT</p><h2 id="about-title">소개</h2></div><div className={`introduction ${!profile.introduction ? 'introduction-empty' : ''}`}>{profile.introduction && <p>{profile.introduction}</p>}</div></section>
      <section id="skills" className="skills section-grid" aria-labelledby="skills-title"><div><p className="eyebrow">TOOLKIT</p><h2 id="skills-title">기술스택</h2></div><div><ul className="skill-list">{skills.map((skill) => <li key={skill.name}><span className="skill-mark" aria-hidden="true">{skill.mark}</span><span className="skill-name">{skill.name}</span><span className="skill-context">{skill.context}</span></li>)}</ul><div className="work-environment"><span className="meta-label">프로젝트 환경</span><p><strong>{workEnvironment.name}</strong><span>{workEnvironment.description}</span></p></div></div></section>
      <section id="projects" className="projects" aria-labelledby="projects-title"><div className="section-title-row"><div><p className="eyebrow">PROJECTS</p><h2 id="projects-title">참여한 프로젝트</h2></div><p>각 프로젝트에서 맡은 작업을 소개합니다.</p></div>{projects.map((project) => <Project key={project.id} project={project} onOpen={setSelectedImage} />)}</section>
    </main>
    <footer className="site-footer"><div className="footer-inner"><a className="footer-name" href="#top">{profile.name}<span>Portfolio.</span></a><ExternalLinks links={profile.links} /><a className="back-top" href="#top">맨 위로</a></div></footer>
    <Lightbox item={selectedImage} onClose={() => setSelectedImage(null)} />
  </>;
}
