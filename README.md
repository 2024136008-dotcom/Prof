# 손민경의 작업 기록

React + Vite로 새롭게 설계한 한국어 포트폴리오입니다. 소개와 개인 기술스택을 먼저 확인하고 Fluento·SIM:US·Hobbist 세 프로젝트의 상세 페이지에서 작업을 읽습니다. 마지막에는 본인이 제공한 GitHub와 이메일을 표시합니다.

이 버전은 **로컬 검토용**입니다. 원격 push와 공개 배포는 실행하지 않았습니다.

## 픽셀 컬러 디자인

기존 소개·기술스택·프로젝트 데이터와 원본 작업 이미지를 유지하면서 메인과 세 상세 페이지 전체에 같은 디자인 규칙을 적용했습니다. 소개·기술스택·프로젝트 카드·연락·상세 목차·본문 섹션·다음 프로젝트·이미지 확대 창에 계단형 프레임을 사용하고, 제목에는 라벤더·민트·연노랑의 픽셀 리본을 반복합니다. 버튼의 테두리와 그림자, 이미지 매트와 캡션, 번호와 선택 상태도 공통 규칙을 따릅니다. 본문과 원본 캡처에는 픽셀 효과를 적용하지 않아 읽기 쉽게 유지합니다.

기본 초기화는 `src/styles.css`, 디자인 색상과 반응형 규칙은 `src/pixel-theme.css`, 장식 그림은 `src/components/PixelArt.jsx`에서 수정합니다. 이전 디자인의 누적 덮어쓰기 대신 하나의 테마 파일에서 전체 화면을 관리합니다. 프레임은 `src/assets/pixel-frame*.png`의 24px 계단형 모서리를 공통 사용하며 같은 모양의 SVG 원본도 함께 둡니다. 이름 옆 그림은 작은 창·별·커서로 구성하고, Fluento는 양방향 채팅 말풍선, SIM:US는 건물, Hobbist는 액자 모양을 사용합니다. 시안의 그림체를 살린 로컬 PNG 스티커(`src/assets/pixel-stickers.png`)와 SVG를 함께 사용하며 장식은 접근성 트리에서 제외했습니다. 실행 시 외부 이미지 생성 서비스나 3D 라이브러리를 호출하지 않습니다.

문구를 수정할 때는 기존처럼 `src/data/portfolio.js`를 사용합니다. 이번 디자인 적용에서는 해당 파일을 변경하지 않았습니다.

상세의 갤러리와 작업 과정 이미지는 데스크톱에서 2열, 모바일에서 1열로 표시합니다. 세로 캡처는 미리보기의 폭과 높이를 제한하고, 원본은 이미지 확대 창에서 확인합니다. 상세 목차는 `src/hooks/useReadingSection.js`에서 실제 스크롤 위치를 따라 강조하며, 수동 스크롤로 주소나 방문 기록을 변경하지 않습니다. 상세 본문에 도달하기 전에는 선택 항목을 표시하지 않습니다.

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

`npm run check`는 제공된 자기소개·세 프로젝트·등록 연락처·공개 자료 경계·실제 이미지 경로·빌드 자원을 검사합니다. Fluento는 승인한 사용자 캡처/첨부 Figma만 사용하도록 SHA와 공개 폴더를 검사합니다. 나중에 프로젝트나 자료를 추가하면 허용 출처와 검사 기대값도 함께 갱신하세요.

## PDF 다운로드

첫 화면의 PDF 다운로드 링크는 `public/downloads/frontend-portfolio.pdf`를 사용합니다. 연락처 영역에는 GitHub와 이메일만 표시합니다. 완성한 18쪽 PDF만 공개 파일에 포함하며, 편집 원본 ZIP과 내부 검토 메모는 배포하지 않습니다. PDF를 갱신할 때는 이 파일을 교체한 뒤 다시 빌드·배포합니다. 경로와 저장 파일명은 `src/data/portfolio.js`의 `profile.portfolioPdf`에서 수정할 수 있고, 링크에는 GitHub Pages의 하위 경로가 자동 적용됩니다.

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
| 구현 사례 | `cases[]`: need/work/implementation/result/image 또는 chapters[] |
| 단계별 작업 이야기 | `cases[].chapters[]`: title/text/media, note: title/text |
| 팀원 담당 범위 | collaboration |
| SIMUS 제작 사례 | `scopes[]`: text/image/process |
| 흐름별 화면 | `screenGroups[]`: title/text/images |
| 이미지 | cover/scopes/cases의 image, screenGroups의 images, 추가 gallery |
| 작업 정리 | closingTitle / closing[] |
| 프로젝트 회고 | retrospective.title / retrospective.paragraphs |
| 저장소·데모 주소 | links.github / links.demo |

소개는 본인이 제공한 문구를 반영했으며 빈 줄로 문단을 구분합니다. 소개와 개인 기술스택은 데스크톱·모바일 모두 세로로 이어집니다. 그 아래 세 프로젝트와 마지막 연락처가 있습니다. 실제 값이 있는 주소만 링크로 표시합니다. 이메일에는 주소만 입력하세요. 이력서 파일은 `public/`에 두고 사이트 기준 경로를 쓸 경우 배포 base에 맞는 실제 주소를 넣으세요.

작성할 경험과 추가 화면은 [직접 작성·제공할 내용](docs/redesign/CONTENT-TO-WRITE.md)에 우선순위·구체 질문·사용 위치별로 정리했습니다. 이 문서는 사이트 방문자에게 노출하지 않습니다.

### Fluento 모바일 디자인과 후속 구현

첨부 `Untitled.fig`에서 추출한 402px 모바일 디자인 7종은 Fluento의 `cases` 중 `mobile-ui`에 공개했습니다. 실제 앱 구현 완료와 구분하는 디자인 사례입니다. 원본 .fig는 공개 폴더에 포함하지 않습니다. 원본 노드/텍스트·추출 방식은 [Figma 분석 기록](docs/redesign/FLUENTO-MOBILE-20261214.md)에 있습니다.

`src/data/future-work.js`는 아직 없는 실제 모바일 코드 적용·기기 테스트를 위한 비공개 작성용 파일입니다. 앱에서 import하지 않으며 `published`만 true로 바꿔도 자동 공개되지 않습니다. 실제 적용 이미지·기기·결과가 준비되면 확인한 내용만 별도 공개 사례에 추가하세요.

### 이미지 교체

`public/images/`에 가벼운 PNG/WebP/JPEG를 저장하고 `src: 'images/my-image.webp'`처럼 입력합니다. 앞에 `/` 또는 `public/`을 붙이지 않습니다. 이름·alt·caption도 함께 변경하세요. 예:

```js
image: {
  src: 'images/my-asset.webp',
  title: '제작물 이름',
  alt: '형태와 시점을 설명하는 문장',
  caption: '개인 제작물 · 제작 미리보기',
  width: 1400,
  height: 1050,
  description: '이 화면이나 제작 요소의 역할',
}
```

`width`/`height`에는 실제 이미지 픽셀 크기를 입력하세요. 로딩 전에도 공간을 확보해 상세 목차 이동 시 위치가 흔들리는 것을 줄입니다. 대표 이미지만 먼저 읽고 나머지는 지연 로딩합니다. 개인 제작물, 프로젝트 전체 장면, 제작 미리보기·테스트 자료를 캡션으로 구분합니다. 이미지 확대는 ‘크게 보기/화면에 맞추기’, 닫기 버튼·Escape·바깥 클릭을 지원하고 원래 버튼으로 포커스가 돌아갑니다. 이미지 로드가 실패하면 제목이 있는 대체 영역을 표시합니다.

출처와 해시는 공개 데이터에서 분리한 `docs/redesign/media-sources.json`에 기록합니다. Fluento 11장(직접 제공한 PC 캡처 4장·첨부 Figma 디자인 7장), SIMUS 16장, Hobbist 6장으로 전체 33장입니다. Fluento의 다른 보관 캡처와 미사용 사본은 `.reference/public-unused-20261214`에 보관해 배포에서 제외했습니다. SIMUS는 맵과 연결된 구역·소품과 결과 UI를, Hobbist는 기존 Android 시연의 실제 프레임을 사용합니다. SIMUS 로딩·오류는 기존 컴포넌트의 격리 실행 예시 상태입니다. Blender·Unity·WebGL·Figma 원본은 배포에 포함하지 않습니다.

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

- [Figma 원본 분석·모바일 디자인·출처 제한 반영](docs/redesign/FLUENTO-MOBILE-20261214.md)
- [SIMUS 본인 작성 경험·버전별 이미지 반영](docs/redesign/SIMUS-STORY-20261214.md)
- [이번 상세 콘텐츠·이미지 보강 기록](docs/redesign/CONTENT-EXPANSION-20261214.md)
- [직접 작성·제공할 내용](docs/redesign/CONTENT-TO-WRITE.md)
- [이번 수정의 담당 범위·맵 사용 근거·하비스트 분석](docs/redesign/UPDATE-20261214.md)
- [설계와 문서 적용 원칙](docs/redesign/PLAN.md)
- [프로젝트 근거·기여 분석표](docs/redesign/EVIDENCE.md)
- [추가 입력·확인 항목](docs/redesign/TO-FILL.md)
- [실제 검증 기록](VERIFICATION.md)

Fluento는 소스·제공 캡처를 분석했고 원본 서비스를 이번에 실행하지 않았습니다. SIMUS도 제작 문서·이미지·빌드 설정을 확인했으며 Unity Play Mode를 새로 실행하지 않았습니다. 새 포트폴리오 자체는 별도로 빌드하고 브라우저에서 확인했습니다.

## 기존 사이트 보존

기준 커밋 `3c3411d`, 보존 브랜치 `archive/pre-redesign-20261214`, 작업 브랜치 `codex/portfolio-redesign-20261214`입니다. 원본 프로젝트는 수정하지 않았습니다. 현재 수정도 이 작업 브랜치에서 이어 진행하며 공개 배포는 하지 않습니다. 이전 코드·사용하지 않는 로고의 로컬 사본은 Git 제외 폴더 `.reference/redesign-backup/`에 있습니다. 복구할 때 현재 작업을 먼저 보존하고 보존 브랜치를 확인하세요.
