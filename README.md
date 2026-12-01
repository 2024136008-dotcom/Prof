# 손민경 Portfolio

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

자기소개 예시:

```js
introduction: '여기에 직접 작성한 소개를 넣으세요.\n줄바꿈도 적용됩니다.',
```

빈 자기소개는 화면에 문구 없이 여백만 남습니다. 입력 시 길이에 맞게 영역이 늘어납니다. 비어 있는 링크는 자동으로 숨겨지며, 이메일은 이메일 주소만 입력합니다.

첫 프로젝트의 내용이나 카드는 생성하지 않았으며 Flutter만 기술스택에 포함했습니다. 개인 숙련도나 경력 수치는 넣지 않았습니다.

## 이미지 교체

1. 이미지를 `public/images/`에 추가합니다. WebP 또는 압축된 PNG/JPEG를 권장합니다.
2. 데이터의 `src`를 `images/my-image.webp`처럼 입력합니다. 앞에 `/`나 `public/`을 붙이지 않습니다.
3. `alt`에 이미지 설명을, `caption`에 담당 범위와 출처·상태를 입력합니다.
4. Fluento의 정적 HTML 미리보기를 이미지로 교체할 때는 해당 항목의 `preview`를 빈 문자열로 바꿉니다. `preview`가 있으면 이미지보다 우선 표시됩니다.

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

`src`와 `preview`가 모두 비어 있으면 이미지 자리 표시자가 나타납니다. 존재하는 이미지가 불러와지지 않을 때도 기본 자리 표시자를 제공합니다. 이미지·미리보기 버튼은 확대 대화상자를 열며, 닫기 버튼·Escape·바깥 영역 클릭으로 닫습니다. 대화상자는 키보드 포커스를 가두고 닫은 뒤 원래 버튼으로 복귀합니다.

갤러리 분류는 각 이미지의 `category`에서 자동으로 생성됩니다. 프로젝트를 추가하려면 같은 구조의 객체를 `projects` 배열에 추가하면 됩니다.

## 참고 자료와 기여 범위

원본 `C:\Project\fluento`, `C:\Project\simus`는 수정하지 않았습니다. 프로젝트 전체 코드와 에셋을 개인 기여로 일괄 간주하지 않았습니다.

- **Fluento:** 3인 팀의 팀원. 전반적인 디자인과 홈·오답노트를 제외한 대부분의 화면 프론트엔드 구현.
- **SIMUS:** 초기 3인, 이후 2인 중심 진행. 건물·소품·환경·NPC 등 전반적인 에셋 제작과 기타 보조 작업.
- SIMUS의 웹·서버·DB·NPC 동작 개발이나 C# 경험을 개인 기술로 추가하지 않았습니다.

### Fluento 정적 미리보기

브라우저 화면 캡처 대신 **원본 React 컴포넌트의 초기 렌더 결과**를 정적 HTML로 추출했습니다. 화면을 재디자인하거나 예시 대화·사용자를 새로 작성한 모형이 아닙니다. 화면에서 정적 미리보기임을 표시합니다.

- 원본: `src/pages/LoginPage.jsx`, `SignupPage.jsx`, `CustomFriendPage.jsx`, `SettingsPage.jsx`
- 공통 화면 구성: 원본 `Sidebar.jsx`, 설정의 `Header.jsx`, 원본에서 전역으로 사용되는 `HomePage.css`
- 결과: `public/previews/fluento-*.html`
- 추출은 `C:\Project\Prof\.reference\fluento`의 복사본에서 실행했습니다. 원본 환경 변수와 인증정보는 복사하지 않았습니다.
- 서버 호출·이벤트 핸들러·JavaScript 실행이 없는 정적 자료이며, 기본 사용자 정보는 원본 초기값입니다.
- 원본의 사용자 정의 폰트 파일은 복사하지 않았습니다. 미리보기는 시스템 폰트로 표시하므로 실제 서비스의 글꼴과 차이가 있을 수 있습니다.
- 미리보기 iframe은 sandbox와 inert로 조작을 막으며, 전체 영역 버튼을 누르면 확대됩니다.
- `.reference/`는 임시 추출 자료이며 Git에서 제외됩니다. 실행과 배포에는 필요하지 않습니다.

### SIMUS 이미지

도시 전경은 `assets/library/maps/city_masterplan_v003/previews/Full_Environment_03.png`에서 가져와 WebP로 압축한 것입니다. 해당 폴더 README와 루트 AGENTS.md를 참고했습니다. 개발 중 시각 작업본이며 최종 전시 승인본이라는 주장을 하지 않습니다. 전경 전체를 개인 단독 제작물로 표시하지 않았습니다.

건물·소품·환경·NPC 개별 갤러리는 개인 제작 여부가 확인되지 않은 파일을 임의로 선택하지 않고 비워두었습니다. 본인 제작물을 확인한 후 이미지를 추가하세요. 대용량 Blender·Unity·WebGL 파일은 포함하지 않습니다.

## GitHub Pages 배포

현재 원격 저장소는 `2024136008-dotcom/Prof`입니다. 이 작업에서는 **push나 공개 배포를 수행하지 않았습니다**.

1. 직접 준비된 코드를 저장소에 올립니다.
2. GitHub 저장소의 **Settings → Pages → Source**를 **GitHub Actions**로 설정합니다.
3. **Actions → Deploy portfolio to GitHub Pages → Run workflow**를 직접 실행합니다.

`.github/workflows/deploy.yml`은 `workflow_dispatch`만 사용하므로 push만으로 배포되지 않습니다. 자동 배포를 원하면 이후 `on`에 `push` 트리거와 실제 기본 브랜치를 추가합니다.

워크플로는 GitHub 공식 `configure-pages`의 `base_path` 출력에 따라 Vite의 `VITE_BASE_PATH`를 지정합니다.

- 사용자 사이트 `<사용자>.github.io`: `/`
- 프로젝트 사이트 `<사용자>.github.io/Prof/`: `/Prof/`

이미지·미리보기·파비콘은 이 기준 경로를 사용하며, 섹션 이동은 해시 앵커를 사용하므로 별도 SPA 404 라우팅 설정이 필요하지 않습니다.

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
- 상세 작업 펼침, 갤러리 분류, 확대 대화상자
- 키보드 포커스 표시와 본문 바로가기
- `prefers-reduced-motion`에 따른 부드러운 스크롤·전환 효과 해제
- 한글 본문: Noto Sans KR, 불러오기 실패 시 시스템 한글 폰트

브라우저 화면 제어가 승인되지 않아 실제 모바일·데스크톱 화면과 클릭·키보드 동작의 수동 검증은 수행하지 못했습니다. 빌드와 정적 자료 검증 결과는 `VERIFICATION.md`에 기록합니다. 공개 전 브라우저에서 화면과 조작을 한 번 확인하세요.
