# 손민경 포트폴리오

React + Vite로 만든 한국어 개인 포트폴리오 초안입니다. GitHub Pages에서 서버 없이 실행하며, 별도 로그인이나 DB가 필요하지 않습니다.

## 로컬 실행

Node.js 24 LTS와 npm을 사용합니다.

```powershell
cd C:\Project\Prof
npm ci
npm run dev
```

터미널에 표시되는 로컬 주소를 브라우저에서 열면 됩니다. 기본 주소는 `http://127.0.0.1:5173/`입니다.

```powershell
npm run build
npm run preview
```

빌드 결과는 `dist/`에 생성됩니다. `index.html` 파일을 직접 여는 대신 개발 서버나 미리보기 서버를 사용하세요.

## 내용 수정

콘텐츠는 [`src/data/portfolio.js`](src/data/portfolio.js)에서 수정합니다.

| 항목 | 데이터 |
| --- | --- |
| 이름 | `profile.name` |
| 자기소개 | `profile.introduction` — 현재 빈 문자열 |
| 개인 GitHub·이메일 | `profile.links.github`, `profile.links.email` |
| 기술스택 | `skills` |
| Unity 적용 환경 안내 | `workEnvironment` |
| 프로젝트 설명·역할·팀 구성 | `projects`의 각 항목 |
| 프로젝트 GitHub·데모 | `projects[].links` |
| 대표 이미지 | `projects[].cover` |
| 갤러리 | `projects[].gallery` |
| 첫 화면의 담당 작업 목록 | `projects[].overviewTasks` |
| 상세 담당 작업 목록 | `projects[].contributions` |
| 후속 작업 | `projects[].additionalWork` |

자기소개 예시:

```js
introduction: '여기에 직접 작성한 소개를 넣으세요.\n줄바꿈도 적용됩니다.',
```

첫 화면에 이름, 작업 분야, 소개 영역, 기술스택과 Unity 적용 환경, 두 프로젝트의 팀 구성과 직접 맡은 작업 목록이 함께 보입니다. 프로젝트를 누르면 상세 설명·담당 작업·갤러리가 팝업으로 열립니다. 닫기 버튼·Escape·팝업 바깥 클릭으로 닫을 수 있으며 원래 위치와 버튼으로 돌아옵니다. `#fluento`, `#simus` 주소로 특정 프로젝트를 바로 열 수도 있습니다.

빈 자기소개는 문구 없이 여백만 남습니다. 입력 시 길이에 맞게 영역이 늘어납니다. 비어 있는 링크는 자동으로 숨겨지며, 이메일은 이메일 주소만 입력합니다.

첫 프로젝트의 내용이나 카드는 생성하지 않았으며 Flutter만 기술스택에 포함했습니다. 개인 숙련도나 경력 수치는 넣지 않았습니다.

## 이미지 교체

1. 이미지를 `public/images/`에 추가합니다. WebP 또는 압축된 PNG/JPEG를 권장합니다.
2. 데이터의 `src`를 `images/my-image.webp`처럼 입력합니다. 앞에 `/`나 `public/`을 붙이지 않습니다.
3. `alt`에 이미지 설명을, `caption`에 담당 범위와 출처·상태를 입력합니다.
4. 화면 이미지가 바뀌면 파일명에 새 날짜를 넣고 `src`도 변경해 이전 캐시와 구분합니다.

```js
{
  id: 'buildings',
  category: '건물',
  title: '직접 제작한 건물',
  src: 'images/my-building.webp',
  alt: '건물 외관의 사선 이미지',
  caption: '직접 제작한 건물 에셋',
}
```

`src`가 비어 있으면 이미지 자리 표시자가 나타납니다. 이미지를 불러오지 못할 때도 기본 자리 표시자를 제공합니다. 이미지 버튼은 확대 대화상자를 열며, 닫기 버튼·Escape·바깥 영역 클릭으로 닫습니다. 대화상자는 키보드 포커스를 가두고 닫은 뒤 원래 버튼으로 복귀합니다.

갤러리 분류는 각 이미지의 `category`에서 자동으로 생성됩니다. 프로젝트를 추가하려면 같은 구조의 객체를 `projects` 배열에 추가하면 됩니다.

### Fluento 모바일 UI 개선 추가

`projects`의 Fluento 항목에 있는 `additionalWork[0]`을 사용합니다. 현재 `published: false`이며 공개 화면에 표시되지 않습니다. 실제 작업 후 `description`, `contributions`, `gallery`에 내용을 채우고 `published: true`로 변경하세요. 갤러리 이미지 형식은 위 예시와 같으며 `layout: 'mobile'`은 세로 화면에 맞는 배치를 사용합니다. 기존 웹 화면 갤러리 아래에 후속 작업으로 표시됩니다.

## 참고 자료와 기여 범위

원본 `C:\Project\fluento`, `C:\Project\simus`는 수정하지 않았습니다. 프로젝트 전체 코드와 에셋을 개인 기여로 일괄 간주하지 않았습니다.

- **Fluento:** 3인 팀의 팀원. 전반적인 디자인과 홈·오답노트를 제외한 대부분의 화면 프론트엔드 구현.
- **SIMUS:** 초기 3인, 이후 2인 중심 진행. 건물·소품·환경·NPC 등 전반적인 에셋 제작과 기타 보조 작업.
- SIMUS의 웹·서버·DB·NPC 동작 개발이나 C# 경험을 개인 기술로 추가하지 않았습니다.

### Fluento 제공 캡처

2026-12-07 사용자가 `C:\Project\Prof\img`에 저장한 PNG 6개로 대표 이미지와 갤러리를 교체했습니다. 원본은 수정하지 않고 그대로 배포 폴더에 복사했습니다.

- 대표 이미지: `03-ai-chat.png` — 첫 화면 요약과 프로젝트 대표 이미지에 함께 적용합니다.
- 갤러리: 홈 대시보드, AI 친구 추가, AI 채팅, 실시간 교정 표시, 오답노트, AI 친구 만들기.
- 홈과 오답노트는 `scope: 'context'`, `서비스 개요` 분류와 `프로젝트 전체 화면` 캡션으로 서비스 흐름을 소개합니다. 직접 구현한 화면은 `담당 화면` 캡션으로 구분합니다.
- 교정 결과 표시 화면은 프론트엔드 UI 작업으로 소개하며 AI 처리 로직을 개인 개발로 소개하지 않습니다.
- 배포 위치: `public/images/fluento/`. 사용자 원본과 복사본의 SHA-256 일치를 확인했습니다.
- 이전 캡처는 Git에서 제외되는 `.reference/media-archive-20261206/`에 보존하고 배포 폴더에서 제외했습니다.
- 출처와 SHA-256은 `src/data/media-sources.json`에 기록했습니다.

### SIMUS 이미지

기존 Blender 전체 전경을 12월 v003 실행 검증 자료로 교체했습니다. 원본 프로젝트의 루트 AGENTS.md, 활성 Unity 빌드 씬, 검증 문서를 확인했습니다. 최종 전시 승인본이나 개인 단독 제작물로 표시하지 않았습니다.

- 도시 전경: `docs/verification/v003-result-review-20261202/finalized-scored-city.png`
- 정류장: `docs/verification/v003-event-staging-20261201/candidate-c/04-uncovered.png`
- 하천: `docs/verification/v003-event-staging-20261201/candidate-c/14-uncovered.png`
- 검증 근거: `docs/verification/v003-event-staging-20261201.md`와 관련 상황 재검수 문서

SIMUS 갤러리는 기본적으로 `실행 장면` 분류를 보여줍니다. `defaultGalleryCategory`를 변경하면 기본 분류를 바꿀 수 있습니다. 실행 장면은 `scope: 'context'`로 개인 제작물과 구분합니다.

건물·소품·환경·NPC 개별 갤러리는 개인 제작 여부가 확인되지 않은 파일을 임의로 선택하지 않고 비워두었습니다. 본인 제작물을 확인한 후 이미지를 추가하세요. 대용량 Blender·Unity·WebGL 파일은 포함하지 않습니다.

## GitHub Pages 배포

현재 원격 저장소는 `2024136008-dotcom/Prof`이며 공개 주소는 https://2024136008-dotcom.github.io/Prof/ 입니다. 최신 변경을 공개하려면 다음 순서로 진행합니다.

1. 직접 준비된 코드를 저장소에 올립니다.
2. GitHub 저장소의 **Settings → Pages → Source**를 **GitHub Actions**로 설정합니다.
3. **Actions → Deploy portfolio to GitHub Pages → Run workflow**를 직접 실행합니다.

`.github/workflows/deploy.yml`은 `workflow_dispatch`만 사용하므로 push만으로 배포되지 않습니다. 자동 배포를 원하면 이후 `on`에 `push` 트리거와 실제 기본 브랜치를 추가합니다.

워크플로는 GitHub 공식 `configure-pages`의 `base_path` 출력에 따라 Vite의 `VITE_BASE_PATH`를 지정합니다.

- 사용자 사이트 `<사용자>.github.io`: `/`
- 프로젝트 사이트 `<사용자>.github.io/Prof/`: `/Prof/`

이미지·파비콘은 이 기준 경로를 사용하며, 섹션 이동은 해시 앵커를 사용하므로 별도 SPA 404 라우팅 설정이 필요하지 않습니다.

저장소 하위 경로를 로컬에서 확인하려면:

```powershell
$env:VITE_BASE_PATH='/Prof/'
npm run build
npm run preview
# 브라우저에서 터미널의 주소 뒤에 /Prof/를 붙여 열기
Remove-Item Env:VITE_BASE_PATH
```

공식 참고: [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages), [Vite GitHub Pages 배포](https://vite.dev/guide/static-deploy.html#github-pages)

## 화면과 접근성

- 760px 이하 단일 열 배치, 더 좁은 화면의 메뉴·여백 조정
- 소개 / 기술스택 / 프로젝트의 섹션 이동
- 프로젝트 상세 팝업, 갤러리 분류, 확대 대화상자
- 키보드 포커스 표시와 본문 바로가기
- `prefers-reduced-motion`에 따른 부드러운 스크롤·전환 효과 해제
- 한글 본문: Noto Sans KR, 불러오기 실패 시 시스템 한글 폰트

최신 화면 확인과 상호작용 검증 결과는 `VERIFICATION.md`를 확인하세요. 이번 작업은 Chrome 앱 제어 대신 앱 내부 브라우저를 사용합니다.
