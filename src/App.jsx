import { useLayoutEffect, useRef, useState } from 'react';
import { projects } from './data/portfolio';

const imageUrl = (path) => import.meta.env.BASE_URL + path;

const skills = [
  { label: '프론트엔드', tools: ['HTML', 'CSS', 'JavaScript', 'React'] },
  { label: '모바일 앱', tools: ['Flutter', 'Dart'] },
  { label: 'UI 디자인', tools: ['Figma'] },
  { label: '3D 모델링 · 도시 환경 구성', tools: ['Blender', 'Unity'] },
];

const strengths = [
  { title: '화면 설계부터 구현까지', text: 'Figma로 화면을 설계하고 React에서 채팅과 문장 교정 UI를 구현했습니다.' },
  { title: '앱과 서버 연결', text: 'Flutter 앱을 API와 연결해 작품 등록, 실시간 채팅, 주문 흐름을 구성했습니다.' },
  { title: '3D 환경 제작과 검증', text: 'Blender로 만든 에셋을 Unity에 배치하고 실제 이동 경로를 확인했습니다.' },
];

function Arrow() {
  return <span aria-hidden="true">↗</span>;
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
      <div className="card-cover">
        <img src={imageUrl(project.cover.src)} alt={project.cover.alt} />
      </div>
      <div className="card-copy">
        <p className="case-category">{project.category}</p>
        <h3 id={project.id + '-title'}>{project.name}</h3>
        <p className="card-title">{project.title}</p>
        <p className="card-description">{project.cardDescription}</p>
        <button type="button" className="card-action" onClick={() => onOpen(project)} aria-label={project.name + ' 상세 보기'} aria-haspopup="dialog">
          상세 보기 <Arrow />
        </button>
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
        <div><dt>진행 형태</dt><dd>{project.team}</dd></div>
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
      <section className="case-work" aria-labelledby="case-work-title">
        <h4 id="case-work-title">구현 내용</h4>
        <div className="work-grid">
          {project.contributions.map(({ title, text }) => (
            <div className="work-item" key={title}>
              <h5>{title}</h5>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>
      {project.note && (
        <div className="project-note">
          <p className="eyebrow">{project.note.label}</p>
          <div>
            <h4>{project.note.title}</h4>
            <p>{project.note.text}</p>
          </div>
        </div>
      )}
      {project.gallery.length > 0 && (
        <section className="case-gallery" aria-labelledby="case-gallery-title">
          <h4 id="case-gallery-title">작업 화면</h4>
          <div className="gallery">
            {project.gallery.map((item) => <ProjectImage key={item.src} item={item} onOpen={onOpenImage} />)}
          </div>
        </section>
      )}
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
            <a href="#about">소개</a>
            <a href="#skills">기술 스택</a>
            <a href="#work">프로젝트</a>
          </nav>
        </div>
      </header>
      <main className="main-content shell" id="main" tabIndex={-1}>
        <section className="hero" id="about" tabIndex={-1} aria-labelledby="hero-name">
          <div className="hero-main">
            <div className="profile-copy">
              <p className="eyebrow hero-kicker"><span aria-hidden="true" /> UI 디자인 · 프론트엔드</p>
              <h1 id="hero-name">손민경</h1>
              <p className="profile-lead">사용 흐름을 설계하고<br className="desktop-break" /> 실제로 동작하는 화면을 만듭니다.</p>
              <p className="profile-intro">사용자가 다음에 무엇을 할 수 있는지 화면에서 바로 알 수 있도록 정보의 순서와 기능의 연결을 살핍니다. 웹과 모바일 앱에서는 화면을 설계하고 구현했으며, Unity에서는 도시 환경을 만들고 동선을 검증했습니다.</p>
              <a className="hero-link" href="#work">프로젝트 보기 <span aria-hidden="true">↓</span></a>
            </div>
            <div className="hero-art" aria-hidden="true">
              <div className="hero-orbit" />
              <div className="hero-platform" />
              <div className="hero-sculpture">
                <div className="hero-slab hero-slab-base" />
                <div className="hero-slab hero-slab-middle" />
                <div className="hero-slab hero-slab-top" />
              </div>
              <div className="hero-point" />
            </div>
          </div>
          <dl className="strengths">
            {strengths.map(({ title, text }) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section className="skills" id="skills" tabIndex={-1} aria-labelledby="skills-title">
          <h2 id="skills-title">기술 스택</h2>
          <dl className="skill-grid">
            {skills.map(({ label, tools }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd><ul>{tools.map((tool) => <li key={tool}>{tool}</li>)}</ul></dd>
              </div>
            ))}
          </dl>
        </section>
        <section className="work" id="work" tabIndex={-1} aria-labelledby="work-title">
          <h2 id="work-title">프로젝트</h2>
          <div className="project-grid">
            {projects.map((project) => <ProjectCard key={project.id} project={project} onOpen={setSelectedProject} />)}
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
