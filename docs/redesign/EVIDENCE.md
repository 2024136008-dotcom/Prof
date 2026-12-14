# 프로젝트 분석·기여 근거표

이 표는 초기 재설계 분석의 보존 기록입니다. 이후 사용자가 확인한 SIMUS UI·배포 범위, Hobbist와 맵 사용 에셋 추적 결과는 [후속 수정 기록](UPDATE-20261214.md)이 우선합니다.

분석일: 2026-12-14. 아래 로컬 경로는 내부 검토용이며 사이트 공개 데이터에 포함하지 않습니다.

## 판정 기준

`U` 사용자 설명으로 확인된 개인 기여. `C` 코드·문서에서 구현 확인. `V` 캡처·미리보기 등 결과물을 직접 확인. `P` 계획·추가 확인. 이 판정은 서로 대체하지 않으며 V는 이번에 원본 앱을 실행했다는 의미가 아닙니다. 원본 앱·Unity 실행 및 원본 테스트 재실행은 하지 않았습니다.

## Fluento

근거 루트: `C:/Project/fluento/`. 사용자는 전반적인 디자인 및 홈·오답노트 이외 대부분 화면 프론트엔드 담당으로 설명했습니다. 페이지 단위 담당 범위는 이에 따릅니다. 코드의 모든 줄을 혼자 작성했다는 의미는 아닙니다.

| 기능 | 근거 경로 | 버전·상태 | 개인 기여 근거 | 실행·검증 | 공개 설명 후보 | 추가 확인 |
| --- | --- | --- | --- | --- | --- | --- |
| 서비스와 페이지 연결 | `src/App.jsx`, `package.json` | 현재 React·Router·Axios·Vite 구성 | U | C, 원본 실행 없음 | 영어 대화 학습 서비스의 화면 구현 | 서버 연결·실제 운영 상태 |
| 로그인 | `src/pages/LoginPage.jsx` | loading, errorMsg, token 저장, 성공 이동 코드 | U | C | 계정 입력과 요청 상태·오류 표시 | 실제 서버·계정으로 성공 검증 안 함 |
| 회원가입 | `src/pages/SignupPage.jsx`, `test-auth.spec.js` | 화면·테스트 파일 존재 | U | C, 테스트 미실행 | 회원가입 UI 구현 | 테스트는 API 모킹 포함, 실행 결과·본인 테스트 작성 범위 미확인 |
| 친구 탐색 | `src/pages/FriendsPage.jsx`, `AddFriendsPage.jsx` | 추천 API 실패 시 MOCK_RECOMMENDED 경로 존재 | U | C+V, 제공 캡처 | 역할·성격 정보를 보여주는 친구 화면 | 예시 데이터와 실제 서버 응답 구분 |
| 커스텀 캐릭터 | `src/pages/CustomFriendPage.jsx` | 입력 상태, FileReader, FormData. catch 후 finally에서 성공 안내 | U | C+V | 캐릭터 입력·미리보기·요청 구성 | 실패에도 성공 안내가 나올 수 있어 생성 완료로 단정 금지 |
| 채팅 목록 | `src/pages/ChatListPage.jsx` | 검색·고정 정렬·삭제·이동. API 실패 시 예시 방 | U | C | 기존 방을 찾고 대화로 진입하는 UI | 고정·삭제 실서버 연동 미검증 |
| 채팅 | `src/pages/ChatPage.jsx`, `src/api/chat.js` | EventSource ai_chunk 누적, 정리 코드, 실패 시 mock 응답 | U | C+V | 메시지와 응답을 표시하는 프론트 UI | 캡처가 실제 AI 응답인지 확정하지 않음 |
| 교정 결과 | `src/pages/ChatPage.jsx` | evaluation 상태 반영, 로컬 오답 저장, mock 교정 경로 | U (교정 UI) | C+V | 상단 원문·수정문·이유 영역 | 모델·서버·오답노트 페이지 구현을 개인 작업으로 확대 금지 |
| 설정 | `src/pages/SettingsPage.jsx` | 프로필 조회·미리보기·로그아웃·탈퇴 요청 코드 | U | C | 설정 화면 UI | 언어·테마 옵션의 실제 전역 적용 미확인, 삭제 등 원격 변경 미실행 |
| 공통 탐색 | `src/component/Sidebar.jsx`, `Header.jsx`, `src/App.css` | 공통 레이아웃 및 1024px 규칙 존재 | U 범위에서 보조 분석 | C | 화면별 이동 구조 | 마우스 전용 클릭·폼 접근성 등 원본 품질 한계 존재, 개선 완료로 쓰지 않음 |
| 홈·오답노트 | `HomePage.jsx`, `WrongAnswerPage.jsx` | 사용자 캡처 두 장 존재 | 개인 프론트 기여 아님 | C+V | 필요시 서비스 전체 흐름 맥락 | 현재 새 사이트에는 이미지 미수록 |
| 모바일 개선 | 현재 포트폴리오의 기존 문구만으로 완료·Figma 사용 확정 불가 | P | 추후 추가한다는 사용자 설명 | 실행·결과 없음 | 공개하지 않음 | 개선 전후·기기·시안·사용 도구 확인 후 추가 |

`docs/redesign/media-sources.json`에는 기존 캡처의 출처·해시가 보존됩니다(공개 데이터 폴더에서 이동). 제공 PNG는 현재 코드와 화면 목적·영역을 대조했으나 동일 커밋의 실행 화면임을 증명하지 않습니다.

## SIM:US

근거 루트: `C:/Project/simus/`. 사용자는 건물·소품·환경·NPC 전반 에셋과 기타 보조를 담당했다고 설명했으며, 이번 질의에서 직접 제작물 경로를 `assets/library`로 지정했습니다. 세 제작 묶음을 해당 확인 범위에서 선택했습니다. 기능별 저작 경위·외부 기반 모델 사용 여부는 별도 확인 항목입니다.

| 기능·에셋 | 근거 경로 | 버전·상태 | 개인 기여 근거 | 실행·검증 | 공개 설명 후보 | 추가 확인 |
| --- | --- | --- | --- | --- | --- | --- |
| 프로젝트 목적·흐름 | `README.md`, `web/package.json` | 웹 참여→도시 상태→Unity, Next·PostgreSQL 등 | 팀 맥락 | C | 참여형 도시 시뮬레이션 | 웹·DB·NPC 로직은 개인 담당으로 소개 안 함 |
| 현재 장면 | `AGENTS.md`, `unity/ProjectSettings/EditorBuildSettings.asset` | v003 EventPlaces 장면 enabled | 팀 맥락 | C, Unity 미실행 | v003 개발·검증 전체 장면 | 최종 전시 승인과 별개 |
| 자산 상태 | `assets/ASSET_RULES.md`, `assets/manifest.csv`, `assets/catalog/inventory.json` | received·planned·approved 분리 | 개인 담당 증거와 별개 | C, 파일 목록 확인 | 내부 검토 기준 | catalog README의 오래된 활성 장면 표기보다 현재 빌드 설정 우선 |
| 편의점 외관 | `assets/library/buildings/convenience_store/README.md`, `사용안내.md`, `reports/validation.json`, `previews/SIMUS_Convenience_Store_Preview.png` | received 후보, Blender·FBX·GLB·이미지 | U: library 지정 | C+V, 사선 미리보기 직접 확인 | 간판·차양·쇼윈도·진입공간의 외관 제작 | 사용 안내가 Unity 가져오기 미검증 명시. 내부·구매·문 동작 주장 금지 |
| 가로수·거리 소품 | `assets/library/vegetation/street_landscape/README.md`, `사용안내.md`, `previews/SIMUS_Trees_Preview.png` | received 후보, 개별 교환본과 전체 원본 | U | C+V | 수종별 형태·색상·개별 모델 묶음 | 계절 자동 전환 아님. 현재 v003 개별 사용 여부 미확인 |
| 역할 NPC | `assets/library/characters/role_variants_v001/README.md`, `previews/environment_states_v3/NPC_CLEANER_Front.png` | 2026-10-09 접수 기록, 3역할 FBX | U | C+V, 정면 미리보기 | 복장·도구로 역할을 표현한 미화원 에셋 | 당시 Unity Play·맵 배치 미실행. 이동·상황 로직 개발로 확대 금지 |
| 도시 전체 이미지 | `docs/verification/v003-result-review-20261202/finalized-scored-city.png` | 과거 v003 검증 캡처 | 팀 전체 맥락 | V, 기존 출처 기록 교차 확인 | 개발·검증 중 도시 전체 장면 | 개인 제작 에셋 전부가 배치됐다는 주장 아님 |
| 정류장·강변 이미지 | `docs/verification/v003-event-staging-20261201/candidate-c/04-uncovered.png`, `14-uncovered.png` | 과거 v003 실행 자료 | 팀 전체 맥락 | V | 개발 검증 장면 | 당시 연출 기록을 개인 코딩·최종 전시 성과로 전환 금지 |
| 이전 Neighborhood | `AGENTS.md` | 이전 시제품 | 별개 | 문서 확인 | 미수록 | 현재 결과로 재사용 금지 |

## 공개 문구 기준

- 제작·구현 사실은 직접 맡은 작업 동사로 기술. 당시 의도와 비교 대안은 문서 없으면 만들지 않음.
- 코드의 동작 분석은 ‘코드에서 확인’, 캡처는 ‘제공 화면’, 제작 묶음은 ‘제작 미리보기’로 표시.
- 팀 성과 수치, 행사 결과, Figma 완료, 개인 NPC 경로 개발 등 기존 사이트의 미확인 서술을 새 콘텐츠에 가져오지 않음.
- 개인 링크·자기소개는 빈 값. Flutter는 기술 항목에만 존재.
