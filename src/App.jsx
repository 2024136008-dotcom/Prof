import { useRef, useState } from 'react';
import { projects } from './data/portfolio';

const imageUrl = (path) => import.meta.env.BASE_URL + path;

function Arrow({ direction = 'diagonal' }) {
  return <span aria-hidden="true">{direction === 'down' ? '↓' : '↗'}</span>;
}

function ProjectImage({ item, onOpen, eager = false }) {
  return (
    <figure className="project-image">
      <button type="button" className="image-trigger" onClick={() => onOpen(item)} aria-label={item.caption + ' 확대'}>
        <img src={imageUrl(item.src)} alt={item.alt} loading={eager ? 'eager' : 'lazy'} />
        <span className="zoom" aria-hidden="true"><Arrow /></span>
      </button>
      <figcaption>{item.caption}</figcaption>
    </figure>
  );
}

function Project({ project, onOpen }) {
  return (
    <article className={'case-study ' + project.id} id={project.id} tabIndex={-1} aria-labelledby={project.id + '-title'}>
      <div className="case-top">
        <div>
          <div className="case-category"><span aria-hidden="true" />{project.category}</div>
          <h3 id={project.id + '-title'}>{project.name}</h3>
        </div>
        <div className="case-lead">
          <p className="case-title">{project.title}</p>
          <p>{project.summary}</p>
        </div>
      </div>
      <ProjectImage item={project.cover} onOpen={onOpen} />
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
        {project.gallery.map((item) => <ProjectImage key={item.src} item={item} onOpen={onOpen} />)}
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
              {project.figmaCase.frames.map((item) => <ProjectImage key={item.src} item={item} onOpen={onOpen} />)}
            </div>
          )}
        </section>
      )}
    </article>
  );
}

export default function App() {
  const dialog = useRef(null);
  const opener = useRef(null);
  const [selected, setSelected] = useState(null);

  function openImage(item) {
    opener.current = document.activeElement;
    setSelected(item);
    dialog.current.showModal();
  }

  function clearImage() {
    setSelected(null);
    opener.current?.focus();
  }

  return (
    <>
      <a className="skip-link" href="#main">본문으로 건너뛰기</a>
      <header className="site-header" id="top">
        <div className="shell header-inner">
          <a className="brand" href="#top"><span className="brand-mark" aria-hidden="true">m.</span>손민경</a>
          <nav aria-label="주 메뉴">
            <a href="#work">프로젝트</a>
            <a href="#about">소개</a>
          </nav>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        <section className="hero shell" aria-labelledby="hero-name">
          <div className="hero-copy">
            <p className="eyebrow hero-kicker"><span aria-hidden="true" /> UI 디자인 · 프론트엔드</p>
            <h1 id="hero-name">손민경<br /><em>포트폴리오</em></h1>
            <p className="hero-intro">AI 영어 학습 서비스의 UI를 디자인하고 구현했습니다.<br className="wide-break" /> 도시 시뮬레이션 프로젝트에서는 3D 에셋을 제작하고<br className="wide-break" /> 이벤트와 NPC 동선을 고려해 도시 맵을 구성했습니다.</p>
            <a className="primary-link" href="#work">프로젝트 보기 <Arrow direction="down" /></a>
          </div>
          <div className="hero-work">
            <p className="eyebrow">PROJECT PREVIEW</p>
            <a className="hero-tile hero-fluento" href="#fluento">
              <div className="tile-copy">
                <strong>Fluento</strong><small>UI 디자인 · 프론트엔드</small>
              </div>
              <img src={imageUrl(projects[0].cover.src)} alt="" />
              <Arrow />
            </a>
            <a className="hero-tile hero-simus" href="#simus">
              <div className="tile-copy">
                <strong>SIM:US</strong><small>3D 에셋 · 도시 환경</small>
              </div>
              <img src={imageUrl(projects[1].cover.src)} alt="" />
              <Arrow />
            </a>
          </div>
        </section>
        <section className="work shell" id="work" tabIndex={-1} aria-labelledby="work-title">
          <div className="section-heading">
            <div><p className="eyebrow">SELECTED WORK</p><h2 id="work-title">프로젝트</h2></div>
            <div className="work-nav"><a href="#fluento">Fluento <Arrow direction="down" /></a><a href="#simus">SIM:US <Arrow direction="down" /></a></div>
          </div>
          {projects.map((project) => <Project key={project.id} project={project} onOpen={openImage} />)}
        </section>
        <section className="about" id="about" tabIndex={-1} aria-labelledby="about-title">
          <div className="shell about-inner">
            <div><p className="eyebrow">ABOUT</p><h2 id="about-title">손민경</h2></div>
            <div>
              <p className="about-copy">신구대학교 ICT융합과에서 웹 화면 디자인과 프론트엔드 개발을 경험했습니다. Fluento에서는 대화와 교정이 이어지는 흐름을 화면으로 구현했고, SIM:US에서는 도시 환경과 NPC 동선을 구성했습니다.</p>
              <dl className="about-skills">
                <div><dt>화면 디자인</dt><dd>Figma</dd></div>
                <div><dt>프론트엔드</dt><dd>React, JavaScript, HTML, CSS</dd></div>
                <div><dt>3D 환경</dt><dd>Blender, Unity</dd></div>
              </dl>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer shell">
        <span>손민경 포트폴리오</span><a href="#top">맨 위로 <span aria-hidden="true">↑</span></a>
      </footer>
      <dialog ref={dialog} className="image-dialog" aria-label="프로젝트 이미지 확대" onClose={clearImage} onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current.close();
      }}>
        <div className="dialog-content">
          <button type="button" className="close-dialog" onClick={() => dialog.current.close()} aria-label="이미지 닫기" autoFocus>×</button>
          {selected && <figure><img src={imageUrl(selected.src)} alt={selected.alt} /><figcaption>{selected.caption}</figcaption></figure>}
        </div>
      </dialog>
    </>
  );
}
