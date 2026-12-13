# 손민경의 작업 기록

React + Vite로 새롭게 설계한 한국어 포트폴리오입니다. 소개와 개인 기술스택을 먼저 확인하고 Fluento·SIM:US·Hobbist 세 프로젝트의 상세 페이지에서 작업을 읽습니다. 마지막에는 본인이 제공한 GitHub와 이메일을 표시합니다.

이 버전은 **로컬 검토용**입니다. 원격 push와 공개 배포는 실행하지 않았습니다.

## 실행

Node.js 24 환경에서:

```powershell
cd C:\Project\Prof
npm ci
npm run dev
```

터미널의 로컬 주소를 여세요. 일반적으로 http://127.0.0.1:5173/ 입니다. HTML을 파일로 직접 열지 않습니다.

```powershell
npm run build
npm run check
npm run preview
```

`npm run check`는 빈 자기소개·세 프로젝트·등록 연락처·공개 자료 경계·실제 이미지 경로·빌드 자원을 검사합니다. 나중에 자기소개/링크를 채우거나 프로젝트를 추가하면 그에 맞게 검사 기대값도 수정하세요.

## 내용 수정

공개 콘텐츠: `src/data/portfolio.js`

| 내용 | 위치 |
| --- | --- |
| 이름·소개 | `profile.name`, `profile.introduction` |
| 개인 주소 | `profile.links`의 github/email/resume/blog |
| 기술·목적·프로젝트 | `skills[].items` |
| 프로젝트 요약·팀·역할 | `projects[]` |
| 개인 도구 / 전체 구성 | `personalTools` / `projectTools` |
| 직접 맡은 작업 | `tasks` |
| 구현 사례 | `cases[]`: need/work/implementation/result/evidence/image |
| SIMUS 제작 사례 | `scopes[]`: text/image/process |
| 이미지 | cover/gallery 및 사례의 image |
| 검증·한계 | validation |
| 저장소·데모 주소 | links.github / links.demo |

소개는 현재 `''`이며 화면에는 제목과 빈 공간만 있습니다. 직접 쓴 글을 넣으면 길이에 맞게 늘어납니다. 줄바꿈을 지원합니다. 연락 섹션은 페이지 마지막에 있으며, 실제 값이 있는 주소만 링크로 표시합니다. 이메일에는 주소만 입력하세요. 이력서 파일은 `public/`에 두고 사이트 기준 경로를 쓸 경우 배포 base에 맞는 실제 주소를 넣으세요.

### 모바일 UI 후속 사례

`src/data/future-work.js`는 비공개 작성용 파일이며 앱에서 import하지 않습니다. 개선 전후 이미지, 문제·목표·변경·기기·검증을 채우고 사실 확인을 마친 다음 Fluento의 공개 `cases` 배열에 옮기세요. `published`만 true로 바꿔도 자동 노출되는 구조는 아닙니다. 비공개 정보가 번들에 섞이지 않도록 의도적으로 분리했습니다.

### 이미지 교체

`public/images/`에 가벼운 PNG/WebP/JPEG를 저장하고 `src: 'images/my-image.webp'`처럼 입력합니다. 앞에 `/` 또는 `public/`을 붙이지 않습니다. 이름·alt·caption도 함께 변경하세요. 예:

```js
image: {
  src: 'images/my-asset.webp',
  title: '제작물 이름',
  alt: '형태와 시점을 설명하는 문장',
  caption: '개인 제작물 · 제작 미리보기',
}
```

개인 제작물, 프로젝트 전체 장면, 제작 후보/검증 자료를 캡션으로 구분합니다. 이미지 확대는 닫기 버튼·Escape·바깥 클릭을 지원하고 원래 버튼으로 포커스가 돌아갑니다. 이미지 로드가 실패하면 제목이 있는 대체 영역을 표시합니다.

출처와 해시는 `src/data/media-sources.json`에 기록합니다. SIMUS는 현재 맵의 참조·교환본과 연결되는 구역·소품 미리보기와 결과 UI 캡처를 사용합니다. Hobbist는 기존 Android 시연 영상에서 실제 화면 프레임을 추출했습니다. Blender·Unity·WebGL 원본은 포함하지 않습니다.

## 경로와 GitHub Pages 준비

상세는 `#/projects/fluento`, `#/projects/simus`, `#/projects/hobbist`, 목차는 `#/projects/fluento/cases` 형태입니다. 해시는 서버 파일 경로를 바꾸지 않아 Pages의 하위 경로·상세 주소 새로고침에 별도 404 재작성 서버가 필요 없습니다.

```powershell
npm run build -- --base=/Prof/
npm run check
npm run preview -- --base=/Prof/
# 터미널의 주소 뒤에 /Prof/를 붙여 열기
```

사용자 사이트는 `/`, 저장소 사이트는 `/<저장소명>/`을 사용합니다. Vite 설정의 `VITE_BASE_PATH` 환경변수 또는 `--base`로 지정할 수 있습니다. 이미지·favicon은 같은 base를 사용합니다.

배포 준비 파일 `.github/workflows/deploy.yml`은 수동 실행만 허용합니다. 나중에 공개를 요청한 뒤 코드를 원격 기본 브랜치에 올리고, GitHub Settings → Pages → Source를 GitHub Actions로 설정한 후 워크플로를 실행합니다. 현재는 새 버전을 원격에 반영하지 않았습니다.

## 분석과 검증 자료

- [이번 수정의 담당 범위·맵 사용 근거·하비스트 분석](docs/redesign/UPDATE-20261214.md)
- [설계와 문서 적용 원칙](docs/redesign/PLAN.md)
- [프로젝트 근거·기여 분석표](docs/redesign/EVIDENCE.md)
- [추가 입력·확인 항목](docs/redesign/TO-FILL.md)
- [실제 검증 기록](VERIFICATION.md)

Fluento는 소스·제공 캡처를 분석했고 원본 서비스를 이번에 실행하지 않았습니다. SIMUS도 제작 문서·이미지·빌드 설정을 확인했으며 Unity Play Mode를 새로 실행하지 않았습니다. 새 포트폴리오 자체는 별도로 빌드하고 브라우저에서 확인했습니다.

## 기존 사이트 보존

기준 커밋 `3c3411d`, 보존 브랜치 `archive/pre-redesign-20261214`, 작업 브랜치 `codex/portfolio-redesign-20261214`입니다. 원본 프로젝트는 수정하지 않았습니다. 현재 수정도 이 작업 브랜치에서 이어 진행하며 공개 배포는 하지 않습니다. 이전 코드·사용하지 않는 로고의 로컬 사본은 Git 제외 폴더 `.reference/redesign-backup/`에 있습니다. 복구할 때 현재 작업을 먼저 보존하고 보존 브랜치를 확인하세요.
