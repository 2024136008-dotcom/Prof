# 세로 배치·상세 콘텐츠·화면 보강 기록

최신 요청 기준: 소개 아래 독립 기술스택, 세 프로젝트, 마지막 연락처. 기존 `UPDATE-20261214.md`의 ‘데스크톱 좌우 배치’는 이번 변경으로 대체. 원본 프로젝트 수정, 운영 계정 변경, 서버 접속·재배포, 원격 push 없음.

## 공개 내용

- `profile.introduction`은 빈 문자열. 비었을 때 별도 높이를 만들지 않음.
- 근거 파일 펼침 컴포넌트를 삭제하고 공개 데이터의 `evidence` 배열도 제거. 기존 출처/기여 판단 자료는 docs와 Git 이력으로 보존.
- ‘확인한 범위’ 대신 방문자 관점의 작업 정리. 실제 기능 구성과 입력·목록·로딩·메시지 상태를 설명. 개인 문제 해결·선택 이유·회고는 만들지 않음.
- 사례 이미지 외에도 `screenGroups[].images`로 흐름별 갤러리 관리. 이미지 이름·역할·짧은 설명 표시. 실제 화면·제작 미리보기·적용 장면·예시/테스트 데이터를 캡션으로 구분.
- 추가 경험과 화면 요청은 `CONTENT-TO-WRITE.md`. 앱에 import하지 않으며 `public`에 복사하지 않음.

## 이미지 출처와 제한

### Fluento

기존 사용자 제공 대화/친구/커스텀 캡처는 유지. 기존 실제 브라우저 캡처 `.qa/fluento-*-20261206.jpg`에서 로그인·회원가입·친구 목록·대화방 목록·설정 5장을 추가. 현재 원본과 `.reference/fluento/src`의 화면 관련 JS/JSX/CSS 26파일을 비교해 차이 없음(`fluento-capture-source-comparison.json`). 새 원본 앱 실행으로 주장하지 않음. 예시 친구/프로필/대화 데이터 포함. Home/WrongAnswers는 개인 프론트엔드 갤러리에 포함하지 않음. 서버 연결 성공·AI 품질·전역 설정 반영을 주장하지 않음.

### SIMUS

활성 v003 장면·통합 FBX·library 교환본의 동일성은 이전 `simus-map-source-check.json` 유지. 자료는 동일 v003 제작 묶음과 연결된 구역/소품만 선정.

| 추가 이미지 | 원본 | 종류 |
| --- | --- | --- |
| subway.png | assets/library/maps/city_masterplan_v003/previews/Subway_Entry_Review_02.png | 맵 제작 미리보기 |
| cafe-counter.png | 같은 경로의 previews/event_places/Event_08.png | 카페 이벤트 장소 제작 미리보기 |
| report-detail.png | docs/verification/v003-result-review-20261202/fixture-desktop-report.png | 기존 결과 UI 테스트 캡처 |
| loading.jpg / result-error.jpg | web/src/app/result/ResultPreparation.tsx 및 components/StatusScreen.tsx / .module.css | 기존 컴포넌트의 격리 실행 캡처 |

로딩·오류는 `.reference/state-capture`에 원본 세 파일을 변경 없이 복사해 기존 컴포넌트를 렌더링. 원본 프로젝트·API·운영 서버를 실행하거나 수정하지 않음. 캡처용 React 진입점에서 `error`·`onRetry` 예시 props를 전달. 오류 문구는 시연용. 재시도 callback은 no-op이며 실제 재조회 성공으로 소개하지 않음. 원본의 로딩/오류 디자인을 새로 제작한 과거 결과물로 위장하지 않음. 1440×900 실제 브라우저 JPEG 캡처. 셸/키/환경 파일 출력 없음.

개인 배포는 본인 확인 범위인 초기 작업 이후 인수·EC2/Docker 진행까지만 서술. 운영 문서에 있는 GHCR 게시·DB·보안 설정·롤백 등을 모두 개인 실적으로 열거하지 않음.

### Hobbist

원본 `C:/Project/Hobbist/docs/media/demo.mp4`를 로컬 FFmpeg로 프레임 추출. 기존 00:03 / 00:10 / 00:22 외에 다음 추가:

- 00:08 → create-gallery.jpg: 커버 이미지·공개 설정을 입력한 갤러리 생성. 요청 중 스피너가 보이는 실제 시연 상태.
- 00:17 → manage-artwork.jpg: 작품이 등록된 관리 화면, 비공개 전환·삭제 메뉴.
- 00:20.7 → artwork-detail.jpg: 사진·제목·연도·설명·문의 진입. 화면 전환 중 겹침이 있는 00:20 프레임 대신 전환 후 프레임 선정.

전체 프레임 유지. 화면 속 캐릭터 그림·사진은 시연용 자료이며 손민경의 미술 제작물로 소개하지 않음. 첫 화면/갤러리 탐색/가격 제안 완료·주문은 선명한 추가 캡처가 없어 자료 요청 목록에 남김. AI 도구의 코드 생성 활용을 한 문장으로 유지. 앱·API·결제·정산 새 실행과 실제 스토어 출시 주장은 없음.

## 편집 구조

`cover`, `scopes[].image`, `cases[].image`, `screenGroups[].images` 순으로 다른 이미지를 배치. 빈 기존 `gallery` 배열은 단순 이미지 추가 호환용. `closingTitle`/`closing[]`는 작업 정리. 내부 근거 파일은 이 문서와 기존 분석 문서에서만 조회.
