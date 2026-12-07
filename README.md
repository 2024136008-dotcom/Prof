# 손민경

React와 Vite로 만든 개인 작업 소개 페이지입니다. Fluento의 UI 디자인·프론트엔드 작업, SIM:US의 도시 환경·3D 에셋 작업, 개인 모바일 앱 Hobbist를 소개합니다.

## 실행

```powershell
npm ci
npm run dev
```

정적 배포 파일은 `npm run build`로 빌드합니다. `npm run preview`로 빌드 결과를 볼 수 있습니다.

## 내용 수정

- `src/data/portfolio.js`에서 프로젝트 설명, 담당 범위, 작업 사례, 이미지 캡션을 수정합니다.
- `src/App.jsx`에서 첫 화면과 기술 스택을 수정합니다.
- 프로젝트 이미지는 `public/images/`에 저장하고 데이터에서는 `images/파일명`으로 지정합니다.
- `#fluento`, `#simus`, `#hobbist`로 해당 프로젝트 카드에 바로 이동할 수 있습니다. 카드 이미지를 누르면 상세 내용이 열립니다.
- Fluento의 모바일 개선 시안은 `figmaCase`에 넣습니다. `url`에 Figma 링크를 넣거나 `frames`에 내보낸 이미지의 `src`, `alt`, `caption`을 추가하면 프로젝트 하단에 표시됩니다. `summary`는 시안 설명입니다.

## GitHub Pages

공개 주소는 https://2024136008-dotcom.github.io/Prof/ 입니다. 배포하려면 변경 사항을 GitHub에 올린 뒤 저장소의 **Actions → Deploy portfolio to GitHub Pages → Run workflow**에서 실행합니다. 이 워크플로는 수동으로 실행됩니다.
