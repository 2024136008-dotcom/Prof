// Public portfolio data. Private drafts stay in future-work.js.
export const profile = {
  "name": "손민경",
  "introduction": "",
  "fields": [
    "UI 디자인",
    "프론트엔드",
    "3D 에셋 제작"
  ],
  "links": {
    "github": "https://github.com/2024136008-dotcom",
    "email": "sopmin136008@gmail.com",
    "resume": "",
    "blog": ""
  }
};
export const skills = [
  {
    "group": "프론트엔드",
    "items": [
      {
        "name": "React",
        "use": "컴포넌트 · UI 상태"
      },
      {
        "name": "JavaScript",
        "use": "화면 로직 · 데이터 처리"
      },
      {
        "name": "HTML",
        "use": "화면 구조"
      },
      {
        "name": "CSS",
        "use": "스타일 · 레이아웃"
      }
    ]
  },
  {
    "group": "모바일",
    "items": [
      {
        "name": "Flutter",
        "use": "모바일 앱 UI"
      },
      {
        "name": "Dart",
        "use": "Flutter 앱 로직"
      }
    ]
  },
  {
    "group": "3D 제작",
    "items": [
      {
        "name": "Blender",
        "use": "3D 에셋 · 도시 맵 제작"
      },
      {
        "name": "Unity",
        "use": "도시 장면 · 에셋 적용"
      }
    ]
  },
  {
    "group": "서비스 배포",
    "items": [
      {
        "name": "Docker",
        "use": "컨테이너 기반 배포"
      },
      {
        "name": "AWS EC2",
        "use": "서비스 배포 환경"
      }
    ]
  }
];
export const projects = [
  {
    "id": "fluento",
    "number": "01",
    "name": "Fluento",
    "discipline": "서비스 화면 디자인 · 프론트엔드",
    "headline": "대화하고,\n배움을 확인하는 화면.",
    "summary": "AI 캐릭터와 영어로 대화하며 학습하는 서비스. 친구 선택부터 채팅과 교정 결과 확인까지, 학습자가 이용하는 화면을 디자인하고 구현했습니다.",
    "brief": "AI 친구와의 영어 대화를 화면으로 연결한 작업",
    "team": "3인 팀 프로젝트",
    "position": "팀원",
    "role": "서비스 전반의 화면 디자인과 계정·친구·채팅·설정 화면의 프론트엔드 구현",
    "personalTools": [
      "React",
      "JavaScript",
      "HTML",
      "CSS"
    ],
    "projectTools": [
      "React",
      "React Router",
      "Axios",
      "Vite"
    ],
    "tasks": [
      "서비스 전반의 화면 디자인",
      "로그인·회원가입 UI 구현",
      "친구 목록·추천 친구·커스텀 캐릭터 화면 구현",
      "채팅 목록·대화·교정 결과 UI 구현",
      "설정 화면 구현"
    ],
    "cover": {
      "src": "images/fluento/04-live-correction.png",
      "title": "대화와 교정 결과",
      "caption": "담당 화면 · 영어 대화와 교정 결과 표시 UI",
      "alt": "Fluento 채팅 위쪽에 원문과 수정 문장, 설명이 표시된 사용자 제공 캡처"
    },
    "flow": [
      "계정 화면",
      "AI 친구 선택·설정",
      "대화하기",
      "교정 내용 확인"
    ],
    "context": "친구의 역할과 성격을 선택하고 영어 대화를 이어가는 서비스입니다. 프로젝트의 전체 학습 흐름 안에서 화면 디자인과 프론트엔드 작업을 맡았습니다.",
    "cases": [
      {
        "id": "conversation",
        "title": "대화와 피드백을 한 화면에서",
        "label": "채팅 · 교정 UI",
        "need": "영어 메시지를 주고받는 동안 문장의 교정 결과도 함께 확인하는 화면입니다.",
        "work": "대화 말풍선과 교정 영역을 나누어 구성했습니다. 채팅 상단에는 원문·수정 문장·교정 이유를 표시하고, 대화 영역에는 메시지와 시간을 보여줍니다.",
        "implementation": "ChatPage의 메시지 상태에 SSE 응답 조각을 누적하고, evaluation 이벤트의 교정 데이터를 별도 상태에 반영하는 코드가 있습니다. 채팅방을 벗어나면 연결을 닫습니다.",
        "result": "제공된 채팅·교정 캡처에서 두 영역의 화면 구성을 확인했습니다. 실제 서버 응답과 AI 교정 품질은 이번 자료 분석의 검증 범위에 포함하지 않습니다.",
        "evidence": [
          "src/pages/ChatPage.jsx",
          "src/api/chat.js"
        ],
        "image": {
          "src": "images/fluento/03-ai-chat.png",
          "title": "영어 대화 화면",
          "caption": "담당 화면 · 대화 말풍선과 메시지 입력 영역",
          "alt": "영어 대화 화면"
        }
      },
      {
        "id": "character",
        "title": "나에게 맞는 대화 상대를 고르는 흐름",
        "label": "친구 · 캐릭터 UI",
        "need": "추천 캐릭터를 둘러보거나, 이름과 역할을 입력해 자신만의 대화 상대를 설정합니다.",
        "work": "추천 친구의 정보를 카드로 보여주는 화면과 커스텀 캐릭터 입력 화면을 구현했습니다. 이미지 미리보기, 이름·직업 등 입력값을 한 화면에서 다룹니다.",
        "implementation": "CustomFriendPage는 입력 상태와 FileReader 미리보기를 관리하고 필수 항목을 확인한 뒤 FormData를 구성합니다. 친구 선택과 설정 화면은 라우트로 연결됩니다.",
        "result": "사용자 제공 캡처와 입력 처리 코드를 대조했습니다. 화면 구성과 요청 코드가 확인되며, 서버에서의 캐릭터 생성 성공은 별도 확인이 필요합니다.",
        "evidence": [
          "src/pages/AddFriendsPage.jsx",
          "src/pages/CustomFriendPage.jsx"
        ],
        "image": {
          "src": "images/fluento/06-custom-friend.png",
          "title": "나만의 AI 친구",
          "caption": "담당 화면 · 프로필 이미지와 캐릭터 정보 입력",
          "alt": "나만의 AI 친구"
        }
      },
      {
        "id": "account",
        "title": "계정에서 대화 목록까지 이어지는 화면",
        "label": "계정 · 탐색",
        "need": "계정 입력 상태를 확인하고 기존 대화방을 찾아 다시 대화할 수 있어야 합니다.",
        "work": "로그인·회원가입, 채팅 목록과 설정 화면을 구현했습니다. 로그인 요청 중 상태와 오류 문구, 채팅방 검색·선택 UI를 구성했습니다.",
        "implementation": "LoginPage에는 loading·errorMsg 상태와 요청 종료 처리가 있습니다. ChatListPage는 검색어를 기준으로 목록을 필터링하고 선택한 방의 채팅 화면으로 이동합니다.",
        "result": "소스에서 화면 상태와 이동 경로를 확인했습니다. 저장소에는 API 모킹 기반 인증 테스트가 있으며, 이번 포트폴리오 작업에서 그 테스트를 재실행한 결과로 소개하지 않습니다.",
        "evidence": [
          "src/pages/LoginPage.jsx",
          "src/pages/ChatListPage.jsx",
          "test-auth.spec.js"
        ]
      }
    ],
    "galleryTitle": "화면으로 보는 작업",
    "gallery": [
      {
        "src": "images/fluento/02-ai-friends.png",
        "title": "AI 친구 추가",
        "caption": "담당 화면 · 역할과 성격을 비교하는 친구 목록",
        "alt": "AI 친구 추가"
      },
      {
        "src": "images/fluento/04-live-correction.png",
        "title": "교정 결과",
        "caption": "담당 화면 · 대화 중 교정 결과 확인",
        "alt": "교정 결과"
      }
    ],
    "validation": "화면 자료는 사용자가 제공한 PC 웹 캡처입니다. 저장소의 현재 화면·라우트·상태 처리 코드와 대조했습니다. 예시 응답 경로가 포함되어 있어 캡처만으로 운영 서버 연동을 증명하지 않습니다.",
    "links": {
      "github": "",
      "demo": ""
    }
  },
  {
    "id": "simus",
    "number": "02",
    "name": "SIM:US",
    "discipline": "3D 에셋 · 도시 맵 · UI · 배포",
    "headline": "도시의 공간에서,\n결과를 만나는 화면까지.",
    "summary": "참여자의 선택을 웹과 Unity 도시 시각화로 연결하는 프로젝트입니다. 3D 에셋과 도시 맵을 제작하고 결과·리포트·로딩 UI, AWS EC2·Docker 기반 서비스 배포를 맡았습니다.",
    "brief": "3D 에셋·도시 맵, 결과 UI와 서비스 배포",
    "team": "2인 중심 진행 · 초기 3인 구성",
    "position": "팀원",
    "role": "3D 에셋과 도시 맵 제작, 결과 화면·결과 리포트·로딩 UI 제작, 서비스 배포 인수 및 진행",
    "personalTools": [
      "Blender",
      "Unity",
      "React",
      "Docker",
      "AWS EC2"
    ],
    "projectTools": [
      "Unity",
      "Next.js",
      "React",
      "PostgreSQL",
      "Docker"
    ],
    "environment": "Unity · 제작 에셋의 적용 환경",
    "tasks": [
      "3D 에셋 제작",
      "도시 맵 제작",
      "결과·리포트·로딩 UI 제작",
      "AWS EC2·Docker 배포 인수 및 진행"
    ],
    "cover": {
      "src": "images/simus-city-v003-december.webp",
      "title": "도시 전체 장면",
      "caption": "프로젝트 전체 장면 · CityMasterplan v003 개발·검증 자료",
      "alt": "SIMUS v003 도시의 건물, 캠퍼스, 도로와 하천을 위에서 바라본 실행 장면"
    },
    "flow": [
      "웹에서 참여",
      "상황에 응답",
      "도시 상태에 반영",
      "Unity 도시에서 변화 확인"
    ],
    "context": "여러 참여자의 선택이 하나의 가상 도시에 반영되는 참여형 시뮬레이션입니다. 웹에서 상황에 응답하고, 함께 달라진 도시의 모습을 Unity 화면에서 확인합니다.",
    "scopeTitle": "도시를 이루는 제작 범위",
    "scopes": [
      {
        "title": "건물과 도로로 구성한 도시 맵",
        "keywords": "도시 맵 · 캠퍼스 구역",
        "text": "건물과 도로, 가로수와 주변 시설을 배치해 도시 맵을 제작했습니다. 캠퍼스와 주변 거리의 건물군을 하나의 도시 공간으로 구성했습니다.",
        "image": {
          "src": "images/simus-map/campus.png",
          "title": "캠퍼스 구역 제작",
          "caption": "맵 제작물 · v003 캠퍼스 구역의 제작 당시 미리보기",
          "alt": "캠퍼스 건물과 도로, 가로수가 배치된 SIMUS 도시 맵 제작 미리보기"
        },
        "process": "현재 빌드 장면이 참조하는 QualityPass 통합 맵과 library 교환본의 해시 일치를 확인했습니다. 이미지는 같은 v003 제작 묶음의 구역 미리보기이며, 현재 실행 장면은 상단의 도시 전체 이미지로 구분했습니다."
      },
      {
        "title": "맵 안의 상업시설과 공간",
        "keywords": "맵 사용 에셋 · 카페",
        "text": "도시의 상업 구역에 카페 외관과 진입 공간을 구성했습니다. 출입구와 간판, 내부의 계산대·좌석이 함께 보이는 제작 자료입니다.",
        "image": {
          "src": "images/simus-map/cafe.png",
          "title": "카페 진입 공간",
          "caption": "맵 제작물 · v003 통합 맵의 카페 제작 미리보기",
          "alt": "SIMUS 맵의 카페 간판, 출입구, 계산대와 좌석"
        },
        "process": "독립 편의점 후보 이미지 대신 통합 맵 제작 묶음의 카페를 수록했습니다. 이벤트 장소 기록은 기존 카페 공간을 유지하고 계산대의 상황 소품을 추가한 범위를 설명합니다."
      },
      {
        "title": "상황이 발생하는 거리의 소품",
        "keywords": "맵 사용 에셋 · 도로 통제",
        "text": "도로의 상황을 표현하는 바리케이드와 안내 요소를 제작했습니다. 횡단보도 앞에 소품을 배치해 통제된 구간을 시각적으로 나타냈습니다.",
        "image": {
          "src": "images/simus-map/road-control.png",
          "title": "도로 통제 소품",
          "caption": "맵 사용 에셋 · 이벤트 장소 28번 제작 미리보기",
          "alt": "횡단보도 앞에 놓인 도로 통제 바리케이드와 안내판"
        },
        "process": "EVS_28 도로 통제 공간이 포함된 이벤트 FBX는 현재 활성 장면에서 직접 참조됩니다. library 교환본과 장면 사용 파일의 해시도 일치합니다. 이벤트 진행 로직이 아닌 공간·소품 제작 사례입니다."
      }
    ],
    "cases": [
      {
        "id": "result-ui",
        "label": "결과 · 리포트 · 로딩 UI",
        "title": "참여 이후의 결과를 읽는 화면",
        "need": "플레이가 끝난 뒤 자신의 선택 성향과 함께 만들어진 도시 결과를 확인합니다.",
        "work": "결과 화면과 결과 리포트, 로딩 화면 등 플레이 이후의 UI 제작을 맡았습니다. 시민 정보, 선택 성향과 도시 수치를 결과 화면에 정리했습니다.",
        "implementation": "ResultReport는 결과 유형에 따라 성향·도시 수치와 안내를 표시합니다. ResultPreparation은 결과 준비 중 상태와 오류 시 다시 시도 동작을 구성합니다.",
        "result": "결과 UI 코드와 저장소의 로컬 테스트 캡처를 대조했습니다. 수록 화면은 테스트 데이터가 표시된 검증 자료입니다.",
        "evidence": [
          "web/src/app/result/ResultReport.tsx",
          "web/src/app/result/ResultPreparation.tsx",
          "web/src/app/result/[id]/ResultClient.tsx"
        ],
        "image": {
          "src": "images/simus-map/result-report.png",
          "title": "개인 결과 리포트",
          "caption": "담당 UI · 로컬 테스트 데이터를 표시한 결과 리포트",
          "alt": "SIMUS 개인 결과 리포트의 시민증과 도시 성향 표시 화면"
        }
      },
      {
        "id": "deployment",
        "label": "AWS EC2 · Docker",
        "title": "서비스 배포를 이어받아 진행",
        "need": "팀이 만든 서비스를 배포 환경에서 제공하는 작업입니다.",
        "work": "초기 배포 작업 이후 담당을 인수해 AWS EC2와 Docker를 통한 서비스 배포를 이어 진행했습니다.",
        "implementation": "저장소에는 Docker 이미지와 운영 Compose, EC2 배포 절차가 있습니다. 프로젝트의 배포 구성을 맥락으로 소개하며, 전체 인프라를 단독 설계했다고 주장하지 않습니다.",
        "result": "개인 담당 범위는 사용자 설명으로 확인했고 배포 설정과 운영 문서를 대조했습니다. 이번 포트폴리오 수정에서 운영 서버를 변경하거나 서비스를 새로 배포하지 않았습니다.",
        "evidence": [
          "Dockerfile",
          "compose.prod.yaml",
          "docs/operations/docker-ghcr-ec2.md"
        ]
      }
    ],
    "galleryTitle": "맵 적용 장면과 결과 UI",
    "gallery": [
      {
        "src": "images/simus-bus-stop-v003-december.webp",
        "title": "정류장 적용 장면",
        "caption": "프로젝트 실행 장면 · 정류장과 주변 맵 요소",
        "alt": "정류장 적용 장면"
      },
      {
        "src": "images/simus-map/result-mobile.png",
        "title": "모바일 결과 리포트",
        "caption": "담당 UI · 로컬 검증 자료의 모바일 결과 영역",
        "alt": "모바일 결과 리포트"
      }
    ],
    "validation": "맵 에셋은 활성 장면 참조와 library 교환본을 연결해 선정했습니다. 제작 당시 미리보기와 개발·검증 실행 화면을 구분합니다. UI 담당과 EC2·Docker 배포 인수 범위는 본인 설명을 기준으로 반영했습니다. 이번 작업에서 Unity·운영 서버를 새로 실행하거나 변경하지 않았습니다.",
    "links": {
      "github": "",
      "demo": ""
    },
    "caseTitle": "도시 맵, 결과 UI, 그리고 서비스 배포."
  },
  {
    "id": "hobbist",
    "number": "03",
    "name": "Hobbist",
    "discipline": "개인 프로젝트 · 모바일 앱",
    "headline": "작품을 올리고,\n작가와 연결되는 갤러리.",
    "brief": "취미 아티스트를 위한 온라인 작품 전시 앱",
    "summary": "작가가 갤러리를 열고 작품을 소개하며, 관람객이 작품을 탐색하고 대화할 수 있는 모바일 앱입니다. Flutter 기반 개인 프로젝트로 제작했습니다.",
    "team": "개인 프로젝트",
    "position": "개인 제작",
    "role": "Flutter 기반 모바일 앱 제작",
    "personalTools": [
      "Flutter",
      "Dart"
    ],
    "projectTools": [
      "Flutter",
      "Provider",
      "Node.js · Express",
      "PostgreSQL",
      "Socket.IO",
      "Stripe"
    ],
    "tasks": [
      "모바일 앱 개인 프로젝트 제작",
      "갤러리·작품 등록 화면",
      "대화·가격 제안·주문 흐름 구성"
    ],
    "cover": {
      "src": "images/hobbist/upload.jpg",
      "title": "작품 업로드 화면",
      "caption": "개인 프로젝트 · 기존 Android 시연 영상 00:10 프레임",
      "alt": "Hobbist 작품 사진, 제목과 설명을 입력하는 모바일 화면"
    },
    "flow": [
      "갤러리·작품 탐색",
      "작품 등록",
      "대화·가격 제안",
      "주문 정보 확인"
    ],
    "context": "취미 아티스트가 작품을 전시하고 관람객과 소통하는 개인 모바일 프로젝트입니다. 실제 저장소는 Flutter 앱과 Express API로 구성되어 있습니다.",
    "caseTitle": "작품 등록과 소통을 연결하는 앱.",
    "cases": [
      {
        "id": "gallery",
        "label": "갤러리 · 작품 등록",
        "title": "빈 갤러리에서 작품 등록까지",
        "need": "작가가 처음 갤러리를 만들고 작품 사진과 정보를 등록하는 흐름입니다.",
        "work": "갤러리와 작품을 관리하는 모바일 화면을 구성했습니다. 갤러리가 없는 상태와 작품 사진·제목·설명 입력 화면을 연결합니다.",
        "implementation": "Flutter 화면과 Provider 상태를 사용합니다. 갤러리 목록에는 로딩 상태와 페이지 단위 추가 로딩을 관리하는 코드가 있습니다.",
        "result": "기존 Android 시연 영상에서 빈 갤러리와 작품 업로드 화면을 확인했습니다. 앱을 새로 실행하거나 실제 게시 요청을 수행한 것은 아닙니다.",
        "evidence": [
          "mobile/lib/providers/gallery_list_provider.dart",
          "mobile/lib/presentation/screens/gallery/create_gallery_screen.dart",
          "mobile/lib/presentation/screens/artwork/upload_artwork_screen.dart"
        ]
      },
      {
        "id": "messaging",
        "label": "대화 · 가격 제안",
        "title": "작품에 대해 이야기하는 화면",
        "need": "작품을 보다가 작가와 대화하고 가격을 제안할 수 있는 흐름입니다.",
        "work": "모바일 메시지 화면과 가격 협상 진입 UI를 구성했습니다. 주문·결제 관련 화면도 프로젝트에 포함되어 있습니다.",
        "implementation": "MessagingProvider와 SocketService에 대화 상태·메시지 수신·이전 메시지 로딩 코드가 있습니다. NegotiationProvider는 제안 목록과 요청 상태를 관리합니다.",
        "result": "기존 영상의 메시지 화면과 관련 코드를 확인했습니다. 결제 SDK와 주문 코드의 존재를 실결제 운영 성공으로 소개하지 않습니다.",
        "evidence": [
          "mobile/lib/providers/messaging_provider.dart",
          "mobile/lib/services/socket_service.dart",
          "mobile/lib/providers/negotiation_provider.dart"
        ]
      }
    ],
    "galleryTitle": "모바일 앱 시연 화면",
    "gallery": [
      {
        "src": "images/hobbist/gallery.jpg",
        "title": "내 갤러리",
        "caption": "기존 Android 시연 영상 · 00:03 빈 갤러리",
        "alt": "내 갤러리"
      },
      {
        "src": "images/hobbist/chat.jpg",
        "title": "메시지와 가격 협상",
        "caption": "기존 Android 시연 영상 · 00:22 메시지 입력 화면",
        "alt": "메시지와 가격 협상"
      }
    ],
    "validation": "하비스트의 개인 프로젝트 여부는 본인 설명으로 확인했습니다. 화면은 저장소의 기존 Android 시연 영상에서 추출했으며 관련 Flutter 코드를 대조했습니다. 발표 제작 자료에 코드 생성 과정의 AI 도구 활용이 명시되어 있습니다. 이번에는 앱·API·실결제를 새로 실행하지 않았습니다.",
    "links": {
      "github": "",
      "demo": ""
    },
    "mediaLayout": "mobile"
  }
];
