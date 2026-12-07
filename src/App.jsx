import { useLayoutEffect, useRef, useState } from 'react';
import { projects } from './data/portfolio';

const imageUrl = (path) => import.meta.env.BASE_URL + path;

const skills = [
  { label: '프론트엔드', tools: ['HTML', 'CSS', 'JavaScript', 'React'] },
  { label: '모바일 앱', tools: ['Flutter', 'Dart'] },
  { label: 'UI 디자인', tools: ['Figma'] },
  { label: '3D 모델링 · 도시 환경 구성', tools: ['Blender', 'Unity'] },
];

const approach = [
  { title: '사용자가 하려는 일부터 정리합니다', text: '화면에 들어온 사람이 무엇을 찾고 어떤 행동을 해야 하는지 살핍니다. 자주 쓰는 기능과 중요한 안내가 먼저 보이도록 배치합니다.' },
  { title: '데이터가 달라질 때의 화면도 설계합니다', text: '데이터를 기다릴 때, 결과가 비었을 때, 입력에 실패했을 때 어떤 안내를 보여줄지 정합니다. 사용자가 다음 행동을 판단할 수 있게 상태를 표시합니다.' },
  { title: '직접 눌러보며 화면 사이를 확인합니다', text: 'API를 연결한 뒤 입력, 전송, 결과 확인까지 직접 따라가 봅니다. 새 데이터가 들어와도 보고 있던 내용이나 다음 행동이 묻히지 않는지 확인합니다.' },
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
        <p className="card-focus"><strong>담당 작업</strong>{project.cardFocus}</p>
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
      <dl className="project-facts">
        <div><dt>진행 형태</dt><dd>{project.team}</dd></div>
        <div><dt>내 역할</dt><dd>{project.role}</dd></div>
        <div><dt>사용 도구</dt><dd>{project.tools}</dd></div>
      </dl>
      <ProjectImage item={project.cover} onOpen={onOpenImage} />
      <section className="case-flow" aria-labelledby="case-flow-title">
        <h4 id="case-flow-title">{project.flow.title}</h4>
        <ol>
          {project.flow.steps.map((step) => <li key={step}>{step}</li>)}
        </ol>
      </section>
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
        <h4 id="case-work-title">{project.workTitle}</h4>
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
              <p className="profile-lead">다음에 무엇을 하면 되는지<br className="desktop-break" /> 알 수 있는 화면을 만듭니다.</p>
              <p className="profile-intro">화면에 들어온 사용자가 가장 먼저 확인해야 할 정보와 눌러야 할 버튼을 생각합니다. Figma에서 화면 사이의 흐름을 잡고, React나 Flutter로 옮기면서 입력과 서버 응답에 따라 화면이 어떻게 바뀌어야 할지 함께 구현합니다.</p>
            </div>
            <section className="approach" aria-labelledby="approach-title">
              <h2 id="approach-title">프론트엔드 작업 방식</h2>
              <dl>
                {approach.map(({ title, text }) => (
                  <div key={title}>
                    <dt>{title}</dt>
                    <dd>{text}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>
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
