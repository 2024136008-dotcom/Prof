import { useLayoutEffect, useRef, useState } from 'react';
import { projects } from './data/portfolio';

const imageUrl = (path) => import.meta.env.BASE_URL + path;

const skills = [
  { label: '프론트엔드', tools: ['HTML', 'CSS', 'JavaScript', 'React'] },
  { label: '모바일 앱', tools: ['Flutter'] },
  { label: 'UI 디자인', tools: ['Figma'] },
  { label: '3D 모델링 · 도시 환경 구성', tools: ['Blender', 'Unity'] },
];

function Arrow({ direction = 'diagonal' }) {
  return <span aria-hidden="true">{direction === 'down' ? '↓' : '↗'}</span>;
}

function ProjectImage({ item, onOpen }) {
  return (
    <figure className="project-image">
      <button type="button" className="image-trigger" onClick={() => onOpen(item)} aria-label={item.caption + ' 확대'}>
        <img src={imageUrl(item.src)} alt={item.alt} loading="lazy" />
        <span className="zoom" aria-hidden="true"><Arrow /></span>
      </button>
      <figcaption>{item.caption}</figcaption>
    </figure>
  );
}

function ProjectCard({ project, onOpen }) {
  return (
    <article className={'project-card ' + project.id} id={project.id} aria-labelledby={project.id + '-title'}>
      <button type="button" className="image-trigger card-trigger" onClick={() => onOpen(project)} aria-label={project.name + ' 상세 보기'} aria-haspopup="dialog">
        <img src={imageUrl(project.cover.src)} alt={project.cover.alt} />
        <span className="card-action" aria-hidden="true">상세 보기 <Arrow /></span>
      </button>
      <div className="card-copy">
        <p className="case-category">{project.category}</p>
        <h3 id={project.id + '-title'}>{project.name}</h3>
        <p>{project.title}</p>
      </div>
    </article>
  );
}

function ProjectDetails({ project, onOpenImage }) {
  return (
    <article className={'case-study ' + project.id} aria-labelledby="project-dialog-title">
      <div className="case-top">
        <div>
          <div className="case-category"><span aria-hidden="true" />{project.category}</div>
          <h3 id="project-dialog-title">{project.name}</h3>
        </div>
        <div className="case-lead">
          <p className="case-title">{project.title}</p>
          <p>{project.summary}</p>
        </div>
      </div>
      <ProjectImage item={project.cover} onOpen={onOpenImage} />
      <dl className="project-facts">
        <div><dt>팀 구성</dt><dd>{project.team}</dd></div>
        <div><dt>내 역할</dt><dd>{project.role}</dd></div>
        <div><dt>사용 도구</dt><dd>{project.tools}</dd></div>
      </dl>
      {project.metrics && (
        <dl className="metrics">
          {project.metrics.map((metric) => (
            <div key={metric.label}>
              <dt>{metric.label}</dt><dd>{metric.value}</dd>
            </div>
          ))}
        </dl>
      )}
      <div className="work-grid">
        {project.contributions.map(({ title, text }) => (
          <div className="work-item" key={title}>
            <h4>{title}</h4>
            <p>{text}</p>
          </div>
        ))}
      </div>
      {project.note && (
        <div className="project-note">
          <p className="eyebrow">{project.note.label}</p>
          <div>
            <h4>{project.note.title}</h4>
            <p>{project.note.text}</p>
          </div>
        </div>
      )}
      <div className="gallery" aria-label={project.name + ' 화면 모음'}>
        {project.gallery.map((item) => <ProjectImage key={item.src} item={item} onOpen={onOpenImage} />)}
      </div>
      {project.figmaCase && (project.figmaCase.url || project.figmaCase.frames.length > 0) && (
        <section className="figma-case" aria-labelledby={project.id + '-figma'}>
          <div>
            <p className="eyebrow">Figma 시안</p>
            <h4 id={project.id + '-figma'}>모바일 UI 개선</h4>
            {project.figmaCase.summary && <p>{project.figmaCase.summary}</p>}
          </div>
          {project.figmaCase.url && <a className="figma-link" href={project.figmaCase.url}>Figma에서 시안 보기 <Arrow /></a>}
          {project.figmaCase.frames.length > 0 && (
            <div className="gallery figma-frames">
              {project.figmaCase.frames.map((item) => <ProjectImage key={item.src} item={item} onOpen={onOpenImage} />)}
            </div>
          )}
        </section>
      )}
    </article>
  );
}

export default function App() {
  const projectDialog = useRef(null);
  const imageDialog = useRef(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);

  useLayoutEffect(() => {
    if (selectedProject && !projectDialog.current.open) projectDialog.current.showModal();
  }, [selectedProject]);

  useLayoutEffect(() => {
    if (selectedImage && !imageDialog.current.open) imageDialog.current.showModal();
  }, [selectedImage]);

  return (
    <>
      <a className="skip-link" href="#main">본문으로 건너뛰기</a>
      <header className="site-header" id="top">
        <div className="shell header-inner">
          <a className="brand" href="#top"><span className="brand-mark" aria-hidden="true">m.</span>손민경</a>
          <nav aria-label="주 메뉴">
            <a href="#work">프로젝트</a>
            <a href="#skills">기술 스택</a>
          </nav>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        <section className="hero shell" aria-labelledby="hero-name">
          <div className="hero-copy">
            <p className="eyebrow hero-kicker"><span aria-hidden="true" /> UI 디자인 · 프론트엔드</p>
            <h1 id="hero-name">손민경</h1>
            <a className="primary-link" href="#work">프로젝트 보기 <Arrow direction="down" /></a>
          </div>
        </section>
        <section className="work shell" id="work" tabIndex={-1} aria-labelledby="work-title">
          <div className="section-heading">
            <h2 id="work-title">프로젝트</h2>
          </div>
          <div className="project-grid">
            {projects.map((project) => <ProjectCard key={project.id} project={project} onOpen={setSelectedProject} />)}
          </div>
        </section>
        <section className="skills" id="skills" tabIndex={-1} aria-labelledby="skills-title">
          <div className="shell skills-inner">
            <h2 id="skills-title">기술 스택</h2>
            <dl className="skill-grid">
              {skills.map(({ label, tools }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd><ul>{tools.map((tool) => <li key={tool}>{tool}</li>)}</ul></dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>
      <footer className="site-footer shell">
        <span>손민경</span><a href="#top">맨 위로 <span aria-hidden="true">↑</span></a>
      </footer>
      <dialog ref={projectDialog} className="project-dialog" aria-labelledby="project-dialog-title" onClose={() => setSelectedProject(null)} onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}>
        <div className="project-dialog-inner">
          <div className="dialog-toolbar">
            <button type="button" className="close-dialog" onClick={() => projectDialog.current.close()} aria-label="프로젝트 상세 닫기" autoFocus>×</button>
          </div>
          {selectedProject && <ProjectDetails project={selectedProject} onOpenImage={setSelectedImage} />}
        </div>
      </dialog>
      <dialog ref={imageDialog} className="image-dialog" aria-label="프로젝트 이미지 확대" onClose={() => setSelectedImage(null)} onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}>
        <div className="dialog-content">
          <button type="button" className="close-dialog" onClick={() => imageDialog.current.close()} aria-label="이미지 닫기" autoFocus>×</button>
          {selectedImage && <figure><img src={imageUrl(selectedImage.src)} alt={selectedImage.alt} /><figcaption>{selectedImage.caption}</figcaption></figure>}
        </div>
      </dialog>
    </>
  );
}
