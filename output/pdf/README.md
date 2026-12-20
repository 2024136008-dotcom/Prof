# 손민경 프론트엔드 포트폴리오 PDF

최종 PDF는 **손민경_프론트엔드_포트폴리오.pdf**입니다. A4 세로 17쪽이며 기존 포트폴리오 웹사이트와 별개로 편집했습니다. 웹사이트 소스·실행 방식과 원본 프로젝트·이미지·Figma 파일은 이번 PDF 작업에서 수정하지 않았습니다.

## 파일 구성

- `손민경_프론트엔드_포트폴리오.pdf`: 제출용 문서
- `source/index.html`: 같은 페이지와 글꼴·이미지를 사용하는 로컬 HTML 미리보기
- `source/content.mjs`: PDF용 원고와 페이지 구성
- `source/styles.css`: A4 인쇄 전용 레이아웃, 글꼴·여백·색상
- `source/site-data.json`: 제작 시점 웹사이트 공개 데이터의 사본
- `source/assets`: 로컬 이미지 사본, 확대용 크롭, Pretendard 글꼴
- `source/generate.mjs`: HTML과 PDF 재생성, 이미지·레이아웃·링크 검사
- `source/prepare-assets.py`: 웹사이트의 원본으로 이미지 사본을 다시 만드는 선택 도구
- `source/asset-manifest.json`: 이미지 출처 해시와 확대 좌표 기록. 제출용 PDF에는 표시하지 않음
- `추가작성항목.md`: 본인이 보충하면 좋은 내용과 이미지
- `점검결과.md`, `layout-check.json`, `pdf-check.json`: 완료 점검
- `previews`: 최종 PDF 17쪽의 렌더링 이미지와 모아보기

## 원고와 이미지 수정

1. `source/content.mjs`에서 페이지별 `title`, `lead`, 본문 문장을 수정합니다. `pages` 배열 순서가 PDF 페이지 순서입니다.
2. 개인 소개·기술 데이터는 `source/site-data.json`을 참조합니다. 문서 전용 요약이나 사례 문장은 `content.mjs`에서 편집합니다. 페이지를 추가·삭제하면 본문의 쪽수 안내도 함께 바꿉니다. 하단 쪽번호는 자동 생성됩니다.
3. 이미지는 `source/assets/images`의 사본을 교체하고 캡션·대체 텍스트도 맞춥니다. 원본 비율을 유지합니다. 확대 사본은 `assets/crops`에 있으며 캡션에 확대·발췌를 표시합니다.
4. `source/styles.css`에서 글자 크기와 이미지 높이·여백을 조정합니다. 내용을 늘렸을 때 글자를 무조건 줄이기보다 페이지를 나눕니다.
5. 재생성하고 `layout-check.json`과 PDF를 확인합니다.

`source/index.html`은 파일을 직접 열어도 읽을 수 있습니다. 이 파일은 생성 결과이므로 지속할 수정은 `content.mjs`와 `styles.css`에서 합니다. 로컬 원본의 별표는 현재 웹사이트와 같은 모양·색상·기준선을 사용합니다.

## PDF 재생성

Node.js 22 이상을 권장합니다. 수정 가능한 원본 폴더를 별도 위치로 옮겨도 `source`의 파일과 `assets`를 함께 유지하면 생성할 수 있습니다.

```powershell
cd C:\Project\Prof\output\pdf\source
npm install
npx playwright install chromium
npm run build
```

의존성과 Chromium 설치에는 최초 1회 네트워크 연결이 필요합니다. 이후 제작은 로컬 파일만 사용하며 외부 글꼴 요청이나 서비스 업로드가 없습니다. 현재 작업 환경에서는 기존 로컬 Playwright와 브라우저를 재사용하므로 `node generate.mjs`로도 재생성됩니다. 웹사이트의 루트 `package.json`과 의존성은 변경하지 않습니다.

출력 파일은 `source`의 상위 폴더에 같은 이름으로 생성됩니다. 기존 PDF를 뷰어에서 잠근 상태라면 닫은 후 실행합니다. 본문과 하단 쪽번호가 겹치거나 이미지·내부 링크가 없으면 생성 스크립트가 오류를 내고 `layout-check.json`에 결과를 남깁니다.

## 원본 이미지에서 사본을 다시 만들 때만

현재 `assets`는 준비되어 있으므로 일반 문구 수정에는 이 단계가 필요 없습니다.

```powershell
python -m pip install Pillow
python prepare-assets.py
```

이 선택 도구는 원래 저장소 위치와 원본 글꼴·이미지가 있어야 합니다. 웹사이트가 변경되었다면 `site-data.json` 사본도 필요한 범위에서 갱신합니다. Fluento는 허용된 사용자 PC 캡처·Figma 이미지인지 해시를 검사합니다. 원본은 덮어쓰지 않습니다.

## PDF와 미리보기 점검

Poppler가 설치되어 있다면 다음으로 PDF 전체를 다시 렌더링할 수 있습니다.

```powershell
cd C:\Project\Prof\output\pdf
New-Item -ItemType Directory previews -Force
pdftoppm -r 110 -png 손민경_프론트엔드_포트폴리오.pdf previews/page
```

텍스트·폰트 포함·쪽수·링크 대상 검사는 Python과 `pypdf`가 있을 때 실행합니다.

```powershell
python -m pip install pypdf
python source/verify_pdf.py
```

`previews`의 그림은 현재 최종 PDF를 렌더링한 것이므로 PDF를 바꾸면 다시 생성해야 합니다. 작성자 보충 항목과 점검 문서는 제출용 PDF 본문에 포함되지 않습니다.
