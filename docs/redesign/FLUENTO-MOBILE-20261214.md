# 제공 캡처·Figma 모바일 디자인·소개·회고 반영

이 문서는 내부 자료다. 사용자가 승인한 PC 캡처와 Figma 프레임만 Fluento의 공개 이미지로 사용한다. 원본 .fig와 프로젝트는 수정하지 않았다. 외부 Figma 서비스로 업로드하지 않았고 push·공개 배포도 수행하지 않았다.

## 원본 분석

- 파일: `C:/Users/sonmi/Downloads/Untitled.fig`, 225,286 bytes.
- SHA-256: `775ac5b65ff1f5d87d94abe79c49c2340d561dabbc2c13a25b31603fdc01dd53`.
- ZIP 안 `canvas.fig`(fig-kiwi version 101), thumbnail.png, meta.json, 비어 있는 images 폴더.
- meta export 시각: `2026-12-13T19:32:34.266Z`. 파일명 Untitled, Page 1, 루트 프레임 7개. 화면 폭 모두 402px, 높이 874~1179px. 원본 폰트 Pretendard.
- 프레임 텍스트·크기·노드 수는 `fluento-mobile-figma-analysis.json`. 읽어낸 트리에서 interaction/transition/reaction/prototype 설정은 발견하지 못했다. 실제 프로토타입 연결 동작을 검증한 것은 아니므로 이동 구현·테스트 성과를 주장하지 않는다.

| ID | 공개 이미지 | 원본 크기 | 디자인 내용 |
| --- | --- | --- | --- |
| 1:2 | 01-home.png | 402×1048 | 대화 시작·학습 기록·목표·표현·하단 메뉴 |
| 1:588 | 02-review.png | 402×885 | 오류 유형·원문·수정문·이유를 묶은 복습 |
| 1:1038 | 03-friends.png | 402×874 | 친구 정보·대화 버튼·추가 진입 |
| 1:1241 | 04-chat.png | 402×942 | 상대 정보·코칭·말풍선·입력창 |
| 1:1411 | 05-add-method.png | 402×874 | 기본 AI·직접 만들기 선택 |
| 1:1559 | 06-custom.png | 402×1179 | 프로필·이름·관계·성별·성격·메모 입력 |
| 1:1748 | 07-default-friends.png | 402×964 | 역할/성격별 기본 AI 목록과 추가 버튼 |

## 추출 방법과 제한

`.reference/figma-mobile`에서 로컬 분석. npm의 `@grida/refig` 0.0.7로 원본 노드 트리의 고정 geometry를 2배 PNG로 렌더링했다. HTML/CSS로 화면을 재구현하거나 이미지를 합성하지 않았다. `pretendard` 1.3.9 공식 배포의 WOFF 글꼴 400/600/700/800/900을 FontTools로 TTF 인코딩 변환해 같은 서체를 로드했다. 기본 폰트 원격 로딩은 끄고 로컬 내보내기를 수행했다. 사용 도구와 폰트는 `.reference`에만 있으며 앱 의존성과 배포물에 포함하지 않는다.

원본 미리보기와 프레임을 눈으로 대조했고 7장 모두 텍스트·아이콘·색상·레이아웃을 확인했다. Figma 앱의 공식 PNG export가 아니라 원본 노드의 로컬 렌더링이다. 원본에 그려진 위치와 길이를 보존했으며, 긴 홈·커스텀·기본 AI 프레임에서는 하단 메뉴가 중간 콘텐츠와 겹치는 배치가 있다. 실제 스크롤·고정 메뉴·가상 키보드 상태는 구현 및 기기 검증 자료가 없어 완성된 동작으로 소개하지 않는다. 원본의 인사 문구 오타와 예시 수치도 임의 수정하지 않았다.

공개 모바일 캡션은 디자인 단계로 통일했다. PC↔모바일은 화면 형식 비교이며, 같은 크기의 모바일 개선 전후 테스트가 아니다. 홈·오답노트는 이번 본인 제공 **모바일 디자인**에 포함하고, 과거 PC 프론트엔드 구현 담당으로 확장하지 않는다.

## 이미지 출처 정리

- PC 캡처: `img/02-ai-friends.png`, `03-ai-chat.png`, `04-live-correction.png`, `06-custom-friend.png`와 SHA가 같은 파일만 사용.
- 자동/보관 캡처 07-login~11-settings는 공개 폴더에서 제거하고 `.reference/public-unused-20261214`에 보관. 미사용 PC 홈·오답노트 사본도 보관 폴더로 이동. 사용자 원본 `img`는 보존.
- 미사용 SIMUS campus/road-control 사본도 같은 보관 폴더로 이동해 배포 낭비를 줄임. 사용 중인 에셋·원본은 유지.
- SHA와 허용 출처(`user-capture`/`user-figma`)는 `media-sources.json`. 검사에서 PC 원본 일치·허용 출처·모바일 7프레임·공개 폴더 내 금지 캡처 부재를 확인.
- 최종 Fluento 이미지 11장, SIMUS 16장, Hobbist 6장: 전체 33장, 사용 이미지 약 7.4MB.

## 내용·탐색 개선

- 본인 소개는 제공 문구를 유지하며 두 문단으로 나눔. SIMUS 회고 두 문단은 프로젝트 결과 다음 별도 ‘작업을 돌아보며’에 배치. 작성 안내에서 완료 항목 제거.
- 긴 사례 페이지에 사례별 바로가기와 안정적인 해시 앵커 추가.
- 모바일 프레임은 두 열/한 열의 세로 비율 갤러리. 홈/기본 AI의 겹침을 감추는 이미지 편집은 하지 않음.
- 긴 세로 화면을 읽을 수 있게 이미지 팝업에 ‘크게 보기/화면에 맞추기’와 스크롤 중 유지되는 도구 모음 추가. 두 버튼의 Tab/Shift+Tab·Escape·닫기·원래 버튼 포커스 복원 지원.

## 참고한 도구 문서

- [Refig 로컬 Figma 렌더링](https://grida.co/docs/packages/%40grida/refig)
- [Pretendard 공식 배포](https://github.com/orioncactus/pretendard)

운영 SIMUS, Fluento API, AI 응답, 결제·계정·DB를 이번에 실행하거나 변경하지 않았다.
