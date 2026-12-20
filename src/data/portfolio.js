// Public portfolio data. Private drafts and provenance stay outside this module.
export const profile = {
  "name": "손민경",
  "hero": {
    "greeting": "안녕하세요.",
    "role": "프론트엔드 개발자",
    "suffix": "입니다."
  },
  "introduction": "복잡한 정보를 명확한 화면으로 정리하고, 자연스러운 사용 흐름을 구현합니다.",
  "portfolioPdf": {
    "src": "downloads/frontend-portfolio.pdf",
    "fileName": "손민경_프론트엔드_포트폴리오.pdf"
  },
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
    "summary": "AI 친구와 영어로 대화하며 학습하는 서비스입니다. 전반적인 화면 디자인과 계정·친구·채팅·설정 프론트엔드를 맡았고, 모바일에 맞춘 UI 개선 디자인을 추가로 작업했습니다.",
    "brief": "영어 대화 서비스의 웹 UI 구현과 모바일 화면 설계",
    "team": "3인 팀 프로젝트",
    "position": "팀원",
    "role": "서비스 전반의 화면 디자인과 계정·친구·채팅·설정 프론트엔드 구현, 모바일 UI 개선 디자인",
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
      "설정 화면 구현",
      "모바일 UI 개선 디자인"
    ],
    "cover": {
      "src": "images/fluento/04-live-correction.png",
      "title": "대화와 교정 결과",
      "caption": "담당 화면 · 영어 대화와 교정 결과 표시 UI",
      "alt": "Fluento 채팅 위쪽에 원문과 수정 문장, 설명이 표시된 PC 웹 화면",
      "width": 2880,
      "height": 1800
    },
    "flow": [
      "계정 화면",
      "AI 친구 선택·설정",
      "대화하기",
      "교정 내용 확인"
    ],
    "context": "영어로 말할 상대와 대화 주제를 직접 고르고 싶은 학습자를 위한 대화형 서비스입니다. 추천 AI 친구를 선택하거나 나만의 캐릭터를 설정한 뒤 영어 메시지를 보내고, 대화와 함께 문장 교정 내용을 읽는 흐름으로 구성했습니다.",
    "cases": [
      {
        "id": "conversation",
        "title": "대화와 피드백을 한 화면에서",
        "label": "채팅 · 교정 UI",
        "need": "학습자는 영어 메시지를 작성하고 상대의 답변을 읽으며, 자신의 문장이 어떻게 바뀌는지도 함께 살펴봅니다.",
        "work": "대화 말풍선·시간·메시지 입력창과 상단 교정 영역을 디자인하고 구현했습니다. 원문, 수정 문장, 교정 이유를 구분해 보여주고 대화 내용과 피드백을 한 화면에 배치했습니다.",
        "implementation": "React 상태로 메시지 목록과 입력값을 관리합니다. 서버에서 조각 단위로 전달되는 답변을 메시지에 누적하고, 교정 데이터는 별도 상태에 반영합니다. 대화방을 벗어날 때 수신 연결을 정리하는 처리도 구성했습니다.",
        "result": "친구 선택에서 진입한 대화방에서 메시지 작성과 교정 내용 확인으로 이어집니다. 수록 이미지는 대화·교정 UI의 표시 예시입니다.",
        "image": {
          "src": "images/fluento/03-ai-chat.png",
          "title": "영어 대화 화면",
          "caption": "담당 화면 · 대화 말풍선과 메시지 입력 영역",
          "alt": "영어 대화 화면",
          "width": 2880,
          "height": 1800
        }
      },
      {
        "id": "character",
        "title": "나에게 맞는 대화 상대를 고르는 흐름",
        "label": "친구 · 캐릭터 UI",
        "need": "기존 캐릭터의 역할과 성격을 비교하거나, 직접 이름과 역할을 입력해 대화 상대를 설정하는 과정입니다.",
        "work": "추천 친구 목록과 커스텀 캐릭터 입력 화면을 구현했습니다. 친구 카드에는 프로필과 설명을 배치하고, 커스텀 화면에서는 프로필 이미지·이름·직업 등 대화 상대를 구성하는 정보를 입력하도록 했습니다.",
        "implementation": "선택한 이미지 파일은 미리보기로 보여주고 입력값은 화면 상태로 관리합니다. 필수 항목을 확인한 뒤 이미지와 캐릭터 정보를 함께 전송할 수 있도록 폼 데이터를 구성했습니다.",
        "result": "준비된 캐릭터를 고르는 흐름과 직접 캐릭터를 만드는 흐름을 나눠 구성했습니다. 이후 친구 목록과 대화 화면으로 이동하는 화면 경로를 연결했습니다.",
        "image": {
          "src": "images/fluento/06-custom-friend.png",
          "title": "나만의 AI 친구",
          "caption": "담당 화면 · 프로필 이미지와 캐릭터 정보 입력",
          "alt": "나만의 AI 친구",
          "width": 2880,
          "height": 1800
        }
      },
      {
        "id": "account",
        "title": "계정에서 대화 목록까지 이어지는 화면",
        "label": "계정 · 탐색",
        "need": "서비스에 들어오는 계정 화면과 다시 대화를 찾는 목록, 사용 정보를 관리하는 설정 화면을 작업했습니다.",
        "work": "로그인·회원가입 폼, 친구 목록, 채팅 목록과 설정 UI를 구현했습니다. 계정 화면은 입력과 안내를 중심으로 구성하고, 목록 화면은 검색·선택 후 다음 화면으로 이동하는 흐름을 만들었습니다.",
        "implementation": "로그인 요청 중 상태와 오류 문구, 회원가입 비밀번호 확인을 처리했습니다. 채팅 목록은 검색어로 대화방을 걸러 보여주고 선택한 방으로 이동합니다. 설정에서는 프로필 이미지 미리보기와 계정 메뉴를 구성했습니다.",
        "result": "계정 입력, 대화 목록 검색과 설정을 각각의 화면으로 구성하고 서비스의 탐색 경로를 연결했습니다."
      },
      {
        "id": "mobile-ui",
        "label": "모바일 UI 개선 디자인",
        "className": "mobile-study",
        "title": "작은 화면에서 대화와 학습 흐름을 정리하기",
        "need": "PC 웹 화면과 별도로, 402px 너비의 모바일 화면 7종을 디자인했습니다. 대화 시작과 복습, 친구 선택, 캐릭터 설정을 세로 화면의 정보 순서에 맞춰 구성한 Figma 작업입니다.",
        "chapters": [
          {
            "title": "학습 시작과 복습을 구분한 화면",
            "text": "홈에서는 대화 시작 버튼을 먼저 배치하고 학습 기록, 오늘의 목표, 오늘의 표현을 차례로 보여줍니다. 오답노트는 오류 유형·원문·수정 문장·설명을 한 묶음으로 정리했습니다. 하단 메뉴와 선택 표시로 화면의 위치를 표현했습니다.",
            "media": [
              {
                "src": "images/fluento-mobile/01-home.png",
                "title": "모바일 홈",
                "alt": "대화 시작 버튼과 학습 기록 목표 표현을 세로로 배치한 모바일 홈 디자인",
                "caption": "모바일 UI 개선 디자인 · Figma 원본 프레임",
                "description": "대화 진입과 오늘의 학습 정보를 순서대로 구성한 디자인입니다. 학습 수치는 예시입니다.",
                "width": 804,
                "height": 2096,
                "kind": "mobile-design"
              },
              {
                "src": "images/fluento-mobile/02-review.png",
                "title": "모바일 오답노트",
                "alt": "대문자 단어 선택 문법 오류의 원문과 수정문 설명을 묶은 모바일 오답노트 디자인",
                "caption": "모바일 UI 개선 디자인 · Figma 원본 프레임",
                "description": "수정 문장과 교정 이유를 함께 읽는 복습 화면 디자인입니다.",
                "width": 804,
                "height": 1770,
                "kind": "mobile-design"
              }
            ]
          },
          {
            "title": "친구를 고르고 추가하는 단계 나누기",
            "text": "친구 목록에는 프로필·관계·성격과 대화 진입 버튼을 함께 배치했습니다. 친구 추가에서는 기본 AI 선택과 직접 만들기를 두 가지 경로로 나누고, 기본 AI 목록은 역할·성격과 추가 버튼을 세로 카드로 보여줍니다.",
            "media": [
              {
                "src": "images/fluento-mobile/03-friends.png",
                "title": "모바일 AI 친구",
                "alt": "프로필 관계 성격 대화하기 버튼과 추가 버튼이 있는 AI 친구 목록 디자인",
                "caption": "모바일 UI 개선 디자인 · Figma 원본 프레임",
                "description": "친구 정보와 대화 진입을 한 목록 안에서 보여줍니다.",
                "width": 804,
                "height": 1748,
                "kind": "mobile-design"
              },
              {
                "src": "images/fluento-mobile/05-add-method.png",
                "title": "AI 친구 추가 방식",
                "alt": "기본 AI 친구와 직접 만들기 두 경로를 보여주는 모바일 디자인",
                "caption": "모바일 UI 개선 디자인 · Figma 원본 프레임",
                "description": "준비된 친구 선택과 직접 설정의 차이를 먼저 설명합니다.",
                "width": 804,
                "height": 1748,
                "kind": "mobile-design"
              },
              {
                "src": "images/fluento-mobile/07-default-friends.png",
                "title": "기본 AI 선택",
                "alt": "Jamie Charles Alex Jenny의 역할과 성격 추가하기 버튼을 세로로 나열한 모바일 디자인",
                "caption": "모바일 UI 개선 디자인 · Figma 원본 프레임",
                "description": "PC의 추천 친구 탐색을 모바일의 세로 목록 형태로 구성했습니다.",
                "width": 804,
                "height": 1928,
                "kind": "mobile-design"
              }
            ]
          },
          {
            "title": "캐릭터 설정을 한 열의 입력 흐름으로",
            "text": "PC의 프로필 이미지와 여러 입력 열을 모바일에서는 한 열로 정리했습니다. 이미지·이름·관계·성별·성격·메모 순으로 입력하고 마지막에 생성 버튼을 배치했습니다. 필수 항목과 선택 사항을 글로 표시한 디자인입니다.",
            "media": [
              {
                "src": "images/fluento-mobile/06-custom.png",
                "title": "모바일 커스텀 AI 친구",
                "alt": "프로필 이름 관계 성별 성격 메모를 세로로 입력하는 커스텀 AI 친구 디자인",
                "caption": "모바일 UI 개선 디자인 · Figma 원본 프레임",
                "description": "입력 항목을 위에서 아래로 읽고 작성하는 순서로 구성했습니다.",
                "width": 804,
                "height": 2358,
                "kind": "mobile-design"
              }
            ]
          },
          {
            "title": "대화와 실시간 코칭을 같은 시야에",
            "text": "채팅 화면은 상대 정보, 실시간 코칭, 대화 말풍선, 입력 영역 순으로 구성했습니다. PC 교정 화면과 달리 모바일에서는 원문과 수정 문장을 짧은 코칭 영역에 함께 표시합니다. 메시지 정렬과 색상, 시간 표시로 발화자를 구분한 디자인입니다.",
            "media": [
              {
                "src": "images/fluento-mobile/04-chat.png",
                "title": "모바일 채팅과 코칭",
                "alt": "상단 코칭 원문 수정문과 대화 말풍선 하단 입력창이 있는 모바일 채팅 디자인",
                "caption": "모바일 UI 개선 디자인 · Figma 원본 프레임",
                "description": "영어 대화와 코칭을 함께 보여주는 디자인 예시입니다. AI 응답 실행 결과가 아닙니다.",
                "width": 804,
                "height": 1884,
                "kind": "mobile-design"
              }
            ]
          }
        ],
        "note": {
          "title": "디자인 작업 범위",
          "text": "Figma 모바일 화면 설계입니다. 홈·오답노트를 포함한 7개 화면 디자인을 수록했으며, 실제 앱 구현·서비스 적용 결과와 구분합니다."
        }
      }
    ],
    "galleryTitle": "PC 웹 화면",
    "gallery": [],
    "links": {
      "github": "",
      "demo": ""
    },
    "overview": [
      "계정 입력부터 친구 선택, 대화방 탐색, 메시지 작성과 피드백 확인까지 이어지는 웹 화면을 작업했습니다. 캐릭터의 정보와 대화 내용, 교정 정보를 서로 다른 영역에 배치해 각 화면의 역할을 구분했습니다."
    ],
    "caseTitle": "PC 웹 화면 구현과 모바일 UI 개선 디자인.",
    "screenGroups": [
      {
        "title": "추천 AI 친구 선택",
        "text": "역할과 성격을 비교하는 PC 친구 추가 화면입니다. 대화와 교정, 커스텀 캐릭터 화면은 위 구현 사례와 대표 이미지에서 이어서 볼 수 있습니다.",
        "images": [
          {
            "src": "images/fluento/02-ai-friends.png",
            "title": "PC AI 친구 추가",
            "caption": "담당 화면 · PC 웹 UI",
            "alt": "Fluento 역할과 성격별 추천 AI 친구를 보여주는 PC 화면",
            "description": "추천 캐릭터 정보를 살펴보고 친구를 선택하는 화면입니다.",
            "width": 2880,
            "height": 1800
          }
        ]
      }
    ],
    "closingTitle": "구현한 화면과 작업 범위",
    "closing": [
      "PC 웹에서는 계정·친구·캐릭터·채팅·교정 표시·설정 프론트엔드를 작업했습니다. 모바일에서는 학습 시작부터 친구 선택과 대화, 복습으로 이어지는 화면을 디자인했습니다.",
      "PC 캡처는 웹 UI를, 모바일 이미지는 Figma 디자인을 보여줍니다. 대화와 교정 내용은 화면 표시 예시이며 실제 AI 연동 성과와 구분합니다."
    ]
  },
  {
    "id": "simus",
    "number": "02",
    "name": "SIM:US",
    "discipline": "3D 에셋 · 도시 맵 · UI · 배포",
    "headline": "선택이 쌓이는 도시,\n그 결과를 읽는 화면.",
    "summary": "가상 도시의 시민이 되어 일상 속 상황에 응답하고, 선택이 개인 성향과 도시 지표에 어떻게 반영되는지 확인하는 시민 선택 시뮬레이션입니다.",
    "brief": "학교 중심 도시 맵·결과 리포트 UI·운영 서비스 업데이트",
    "team": "2인 팀 프로젝트",
    "position": "팀원",
    "role": "3D 에셋과 도시 맵 제작, 결과 리포트·로딩 UI, 서비스 배포 인수 및 업데이트를 담당했습니다. Blender로 건물·시설·소품·캐릭터 에셋을 제작하고 Unity에서 도시 맵을 구성했습니다.",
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
      "건물·시설·소품·캐릭터 등 3D 에셋 제작",
      "학교 중심 도시 맵과 이동 동선 구성",
      "결과 리포트·학과별 통계·로딩 UI 제작",
      "AWS EC2·Docker 운영 배포 인수 및 업데이트"
    ],
    "cover": {
      "src": "images/simus-city-v003-december.webp",
      "title": "리포트를 접고 둘러보는 도시",
      "caption": "프로젝트 전체 장면 · 결과 리포트 접힘 상태 · 테스트 회차",
      "alt": "결과 리포트가 접히고 패널 열기 화살표만 남은 SIMUS v003 도시 전체 화면",
      "width": 1280,
      "height": 720
    },
    "flow": [
      "시민증 만들기",
      "3D 도시에서 상황 마주하기",
      "상황을 읽고 선택하기",
      "개인 성향·최종 도시 리포트 확인"
    ],
    "context": "SIM:US는 참가자가 가상 도시의 시민이 되어 일상 속 상황에 응답하고, 그 선택이 개인 성향과 도시 지표에 어떻게 반영되는지 확인하는 시민 선택 시뮬레이션입니다. 참가자는 시민증을 만들고 3D 도시에서 상황을 마주합니다. 회차가 끝나면 결과 리포트에서 자신의 선택 성향과 최종 도시 상태를 확인할 수 있습니다.",
    "scopeTitle": "도시를 이루는 제작 범위",
    "scopes": [],
    "cases": [
      {
        "id": "city-map",
        "label": "3D 에셋 · 도시 맵",
        "title": "회색 동네에서 학교 중심 도시로",
        "need": "초기 맵은 도로와 건물을 배치한 로우폴리 동네였습니다. 구역의 특징이 약하고 도시 전체가 회색으로 보이는 점을 개선하고 싶었습니다.",
        "chapters": [
          {
            "title": "V1 · 초기 동네 맵",
            "text": "도로와 건물을 배치한 초기 맵에서 출발했습니다. 다음 버전에서는 개별 건물 배치보다 도시 전체의 구역과 동선을 먼저 정리하는 방향으로 작업했습니다.",
            "media": [
              {
                "src": "images/simus-process/v1-neighborhood.png",
                "title": "V1 초기 동네 맵",
                "caption": "초기 시제품 · Unity 조감도",
                "alt": "도로와 낮은 건물군으로 구성된 SIMUS 초기 동네 맵 조감도",
                "description": "이후 학교 중심 도시로 발전시키기 전의 시제품입니다.",
                "width": 1600,
                "height": 1200
              }
            ]
          },
          {
            "title": "V2 · 배치도를 먼저 만들기",
            "text": "도시 배치도를 먼저 만들고 학교를 중심으로 상가·광장·공원·하천을 배치했습니다. 도로와 보도, 횡단보도를 연결해 캐릭터가 이동할 동선도 함께 구성했습니다.",
            "media": [
              {
                "src": "images/simus-process/v2-layout.png",
                "title": "V2 도시 배치도",
                "caption": "제작 과정 · v002 배치 설계안",
                "alt": "학교 상가 공원 하천과 도로 보행로를 구분한 도시 배치 설계도",
                "description": "구역과 도로·보행 연결을 정리한 설계 단계입니다.",
                "width": 3240,
                "height": 3060
              },
              {
                "src": "images/simus-process/v2-unity.png",
                "title": "V2 Unity 도시 조감도",
                "caption": "제작 과정 · v002 Unity 실행 장면",
                "alt": "학교를 중심으로 주거 상업 구역과 하천이 놓인 v002 도시 조감도",
                "description": "배치도에서 구성한 도시를 Unity 공간으로 옮긴 모습입니다.",
                "width": 1920,
                "height": 1080
              }
            ]
          },
          {
            "title": "V3 · 공간을 보완하고 참여 화면에 적용하기",
            "text": "최종 맵에서는 건물의 창문과 외관 표현을 보완하고, 제작한 건물과 소품을 배치해 구역별 특징을 살렸습니다. 완성된 도시에는 상황이 발생하는 장소를 연결하고 웹 참여 화면에 적용했습니다.",
            "media": [
              {
                "src": "images/simus-process/v3-participation.png",
                "title": "V3 웹 참여 화면",
                "caption": "프로젝트 전체 화면 · v003 로컬 테스트",
                "alt": "캐릭터를 따라가는 도시와 상황 선택 패널이 표시된 SIMUS 웹 참여 화면",
                "description": "담당한 도시 맵이 웹 참여 흐름에 적용된 장면입니다. 참여·플레이 UI는 팀원 작업입니다.",
                "width": 1920,
                "height": 1080
              }
            ]
          },
          {
            "title": "가까이서 보는 제작 범위",
            "text": "기존 상가를 활용해 카페와 식당의 1층 외관을 따로 제작했습니다. 분리수거장은 기존 분리수거통에 지붕과 가림막을 추가해 구성했습니다.",
            "media": [
              {
                "src": "images/simus-map/cafe.png",
                "title": "카페 외관과 진입 공간",
                "caption": "맵 제작물 · v003 제작 미리보기",
                "alt": "기존 상가 1층에 카페 출입구 간판과 좌석을 구성한 제작 미리보기",
                "description": "상가를 활용해 시설의 외관과 진입 공간을 보완한 사례입니다.",
                "width": 1000,
                "height": 750
              },
              {
                "src": "images/simus-process/recycle-station.png",
                "title": "지붕과 가림막을 더한 분리수거장",
                "caption": "개인 제작물 · Unity 에셋 미리보기",
                "alt": "분리수거통 다섯 개 위에 지붕과 가림막을 더한 분리수거 시설",
                "description": "시설 에셋의 제작 범위를 보여주는 미리보기입니다.",
                "width": 1500,
                "height": 1000
              }
            ]
          }
        ]
      },
      {
        "id": "result-ui",
        "label": "결과 리포트 · 학과별 통계",
        "title": "흩어진 결과 정보를 하나의 패널로",
        "need": "결과 리포트의 정보가 여러 카드에 흩어져 있어 시민증·성향 그래프·응답 요약·최종 도시 스탯을 하나의 반투명 패널로 정리했습니다.",
        "image": {
          "src": "images/simus-map/result-report.png",
          "title": "통합 개인 결과 리포트",
          "caption": "담당 UI · 시민증과 성향 영역 · 테스트 데이터",
          "alt": "3D 도시 배경 위 반투명 패널에 시민증과 개인 성향을 정리한 결과 리포트",
          "width": 1280,
          "height": 720
        },
        "chapters": [
          {
            "title": "시민증과 성향, 도시 결과의 폭을 맞추기",
            "text": "각 영역의 가로 폭을 맞추고 시민증은 일반 카드에 가까운 비율로 조정했습니다. 개인의 선택 성향과 응답 요약을 먼저 읽고, 이어서 도시의 처음·최종 스탯을 살펴보는 구성입니다."
          },
          {
            "title": "리포트와 3D 도시를 함께 둘러보기",
            "text": "도시 결과는 해당 회차의 최종 상태가 반영된 3D 배경으로 보여주도록 구성했습니다. 리포트 바깥을 드래그해 도시를 둘러보고, 패널 하단의 화살표로 리포트를 접거나 다시 열 수 있게 했습니다. 상단 대표 이미지에는 리포트를 접은 도시 화면을 담았습니다."
          },
          {
            "title": "학과별 순위에서 상세 통계로",
            "text": "학과별 통계도 같은 패널 안에서 볼 수 있도록 정리했습니다. 도시 스탯별 학과 순위를 먼저 보고, 원하는 학과를 선택해 상세 통계로 들어가는 흐름입니다."
          }
        ]
      },
      {
        "id": "deployment",
        "label": "AWS EC2 · Docker · GitHub Actions",
        "title": "운영 환경을 이어받아 웹 컨테이너 업데이트",
        "need": "기존 AWS EC2 운영 환경을 인수해 팀에서 개발한 버전을 운영 사이트에 반영했습니다.",
        "chapters": [
          {
            "title": "기존 회차와 데이터베이스를 유지한 업데이트",
            "text": "GitHub Actions에서 배포 이미지를 빌드하고 EC2의 Docker Compose에서 운영 웹 컨테이너를 새 이미지로 교체하는 흐름으로 진행했습니다. 기존 데이터베이스와 진행 중인 회차를 유지한 채 웹만 업데이트했습니다."
          },
          {
            "title": "SSH 연결 시간 초과를 복구하기",
            "text": "배포 중 PuTTY에서 Network error: Connection timed out이 발생했습니다. 운영 사이트는 응답하고 있었지만 SSH 접속이 막혀 서버에 새 이미지를 적용할 수 없는 상태였습니다. 현재 공인 IP와 EC2 보안 그룹의 SSH 허용 설정을 확인하고, 접속을 복구한 뒤 배포를 이어갔습니다."
          }
        ],
        "note": {
          "title": "배포 후 확인 · 2026.12.07",
          "text": "cf3b5f7 배포에서 Codex를 사용해 참여 화면, 발표용 테스트 화면, 관리자 화면과 상태 API가 HTTPS에서 정상 응답하는 것을 확인했습니다. Unity WebGL 파일 7개도 검증했습니다. 확인 범위는 화면 응답과 파일 검증까지입니다."
        }
      }
    ],
    "galleryTitle": "맵의 구성 요소와 결과 화면 더 보기.",
    "gallery": [],
    "links": {
      "github": "",
      "demo": ""
    },
    "caseTitle": "맵의 변화, 리포트 정리, 운영 업데이트.",
    "overview": [],
    "screenGroups": [
      {
        "title": "도시 구역과 맵에 사용한 요소",
        "text": "도시 전체 장면에서 구역으로, 구역에서 출입구·계산대·정류장 같은 요소로 시선을 옮겨 볼 수 있습니다. 제작 미리보기와 Unity 적용 장면을 구분했습니다.",
        "images": [
          {
            "src": "images/simus-map/subway.png",
            "title": "지하철 진입 공간",
            "caption": "맵 제작물 · v003 제작 미리보기",
            "alt": "도시 맵의 지하철 출입구와 주변 보행 공간",
            "description": "도시 안의 교통시설과 진입 공간을 구성하는 요소입니다.",
            "width": 1000,
            "height": 800
          },
          {
            "src": "images/simus-map/cafe-counter.png",
            "title": "카페 계산대와 상황 소품",
            "caption": "맵 사용 에셋 · 이벤트 장소 제작 미리보기",
            "alt": "카페 내부 계산대와 배치된 상황 소품",
            "description": "카페 구역에 이어지는 내부 시설과 소품을 보여줍니다.",
            "width": 800,
            "height": 600
          },
          {
            "src": "images/simus-bus-stop-v003-december.webp",
            "title": "정류장과 거리",
            "caption": "프로젝트 전체 실행 장면 · v003",
            "alt": "Unity 도시의 정류장과 도로 주변 시설",
            "description": "개별 시설이 도로와 건물 사이에 적용된 모습입니다.",
            "width": 1280,
            "height": 720
          },
          {
            "src": "images/simus-river-v003-december.webp",
            "title": "하천과 주변 환경",
            "caption": "프로젝트 전체 실행 장면 · v003",
            "alt": "SIMUS 도시 하천과 주변 환경",
            "description": "건물 구역 사이의 환경 요소가 도시 장면으로 이어집니다.",
            "width": 1280,
            "height": 720
          }
        ]
      },
      {
        "title": "도시 변화 리포트",
        "text": "행복도·치안·청결도·오염도의 처음과 최종 수치를 비교하고, 변화량과 상태 설명을 함께 표시했습니다. 모바일에서는 지표를 세로로 이어 보여줍니다.",
        "images": [
          {
            "src": "images/simus-map/report-detail.png",
            "title": "도시 지표 비교",
            "caption": "담당 UI · 테스트 데이터",
            "alt": "SIMUS 행복도 치안 청결도 오염도의 처음과 최종 값 비교",
            "description": "네 지표의 상태와 변화량, 결과 공유와 다음 이동 메뉴를 배치했습니다.",
            "width": 1100,
            "height": 700
          },
          {
            "src": "images/simus-map/result-mobile.png",
            "title": "모바일 결과 영역",
            "caption": "담당 UI · 모바일 테스트 데이터",
            "alt": "세로 화면에서 도시 지표를 보여주는 SIMUS 결과 리포트",
            "description": "좁은 화면에서 결과 정보를 차례로 읽는 구성입니다.",
            "width": 390,
            "height": 700
          }
        ]
      },
      {
        "title": "결과 준비와 재시도",
        "text": "결과를 불러오는 동안에는 준비 중 안내를, 불러오지 못했을 때는 오류 설명과 재시도 버튼을 보여줍니다. 기존 결과 UI의 두 상태를 같은 화면 구성으로 작업했습니다.",
        "images": [
          {
            "src": "images/simus-map/loading.jpg",
            "title": "결과 리포트 준비 중",
            "caption": "담당 UI · 준비 중 예시 상태",
            "alt": "결과 리포트를 준비 중이라는 SIMUS 로딩 안내",
            "description": "선택과 도시 변화를 불러오는 동안 표시되는 안내입니다.",
            "width": 1440,
            "height": 900
          },
          {
            "src": "images/simus-map/result-error.jpg",
            "title": "불러오기 오류와 재시도",
            "caption": "담당 UI · 오류 예시 상태",
            "alt": "SIMUS 결과 불러오기 실패 설명과 다시 시도 버튼",
            "description": "오류 메시지와 다시 시도할 수 있는 행동을 함께 배치했습니다.",
            "width": 1440,
            "height": 900
          }
        ]
      }
    ],
    "closingTitle": "팀이 만든 서비스와 함께 확인한 결과",
    "closing": [
      "팀에서는 학교 중심의 3D 도시와 시민증 등록부터 캐릭터 추적, 상황 응답, 회차 종료 후 결과 리포트 확인까지 이어지는 서비스 흐름을 구현했습니다.",
      "팀 검증에서는 30개 상황의 선택지 총 91개가 화면에 표시되는 것을 확인했습니다. 로컬 API와 Chrome에서 각각 30개 상황의 첫 번째 선택지를 제출해 결과를 확인했습니다. 선택지 91개 전체를 제출한 검사는 아닙니다.",
      "저는 그중 3D 에셋과 도시 맵, 결과 리포트·로딩 UI, 운영 서비스 배포 인수 및 업데이트를 담당했습니다. 수록 리포트의 성향과 도시 수치는 테스트 데이터입니다."
    ],
    "collaboration": "팀원은 시스템 설계, 웹과 Unity 연동, 백엔드와 데이터베이스 설계를 담당했습니다.",
    "retrospective": {
      "title": "작업을 돌아보며",
      "paragraphs": [
        "SIM:US에서 가장 크게 바꾼 건 맵을 만드는 순서였습니다. 초기에는 도로와 건물을 배치하면서 도시의 형태를 잡았지만, 구역마다 어떤 역할을 하는지 한눈에 드러나기 어려웠습니다. 다음 버전에서는 배치도를 먼저 그리고 학교와 상가, 광장을 잇는 보행 동선을 정했습니다. 그 위에 건물과 소품을 얹으니 어떤 장소를 더 구체적으로 표현해야 하는지 판단하기 쉬웠습니다.",
        "결과 리포트에서도 정보의 순서가 중요했습니다. 시민증, 성향 그래프, 도시 스탯을 하나의 패널에 모으고, 도시를 자세히 보고 싶을 때는 리포트를 접을 수 있게 했습니다. 다음 프로젝트에서는 제작 초반부터 실제 화면 크기로 확인하면서, 사용자가 어디로 이동하고 어떤 정보를 먼저 읽는지 더 일찍 점검하고 싶습니다."
      ]
    }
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
      "caption": "개인 프로젝트 · Android 시연의 작품 등록 화면",
      "alt": "Hobbist 작품 사진, 제목과 설명을 입력하는 모바일 화면",
      "width": 1080,
      "height": 1920
    },
    "flow": [
      "갤러리·작품 탐색",
      "작품 등록",
      "대화·가격 제안",
      "주문 정보 확인"
    ],
    "context": "취미 아티스트가 자신의 갤러리를 만들고 작품을 전시하며, 관람객이 작품을 살펴보고 작가에게 문의할 수 있는 모바일 앱입니다. 작품을 올리는 작가의 흐름과 작품을 발견하고 대화하는 관람객의 흐름을 하나의 개인 프로젝트로 구성했습니다.",
    "caseTitle": "작품 등록과 소통을 연결하는 앱.",
    "cases": [
      {
        "id": "gallery",
        "label": "갤러리 · 작품 등록",
        "title": "갤러리를 열고 작품을 관리하는 흐름",
        "need": "작가는 갤러리의 제목·설명·커버 이미지를 정한 뒤 작품 사진과 정보를 등록합니다. 등록 후에는 작품 관리에서 공개 상태와 관리 메뉴를 다룹니다.",
        "work": "빈 갤러리 안내, 갤러리 생성, 작품 업로드와 작품 관리 화면을 구성했습니다. 갤러리에는 소개와 공개 여부를, 작품에는 사진·제목·설명·제작 연도 같은 정보를 입력하도록 했습니다.",
        "implementation": "Flutter 입력 위젯과 이미지 선택을 연결하고 선택한 파일을 미리보기로 보여줍니다. Provider로 요청 중 상태와 갤러리 목록을 관리하며, 목록에는 페이지 단위 추가 로딩을 구성했습니다.",
        "result": "시연에서는 갤러리 생성 입력, 작품 등록과 등록된 작품의 관리 메뉴를 볼 수 있습니다. 아래에 빈 상태부터 내용이 있는 작품 관리까지 순서대로 수록했습니다."
      },
      {
        "id": "messaging",
        "label": "대화 · 가격 제안",
        "title": "작품에 대해 이야기하는 화면",
        "need": "관람객이 작품을 자세히 보고 작가에게 질문하거나 가격을 제안하는 소통 흐름입니다.",
        "work": "작품 상세에서 이미지와 제목·연도·설명을 보여주고, 작가 문의로 이어지는 진입점을 구성했습니다. 대화 화면에는 메시지 입력과 가격 협상 메뉴를 배치했습니다.",
        "implementation": "메시지와 이전 대화 기록은 Provider로 관리하고 Socket.IO 연결로 수신 내용을 반영하는 구조입니다. 가격 제안은 제안 목록과 요청 상태를 별도로 관리하도록 구성했습니다.",
        "result": "작품 상세와 메시지 화면, 가격 협상 진입 UI를 시연 자료에 수록했습니다. 주문·결제는 앱의 기능 구성에 포함되며, 공개 자료는 시연과 UI 구현 범위입니다."
      }
    ],
    "galleryTitle": "등록부터 작품 상세, 대화까지.",
    "gallery": [],
    "links": {
      "github": "",
      "demo": ""
    },
    "mediaLayout": "mobile",
    "overview": [
      "Flutter·Dart로 모바일 화면을 만들고 Provider로 목록·입력·요청 상태를 관리했습니다. 프로젝트는 Express API와 PostgreSQL, 실시간 대화 구성을 포함합니다. 화면은 기존 Android 앱 시연 자료를 사용했습니다."
    ],
    "screenGroups": [
      {
        "title": "나의 전시 공간 만들기",
        "text": "아직 갤러리가 없는 상태에서 새 갤러리를 만들고, 제목·설명·커버와 공개 여부를 입력합니다. 시연 화면의 입력값과 이미지는 예시 데이터입니다.",
        "images": [
          {
            "src": "images/hobbist/gallery.jpg",
            "title": "빈 갤러리",
            "caption": "Android 시연 · 00:03",
            "alt": "갤러리가 아직 없는 Hobbist 내 갤러리 화면",
            "description": "새 갤러리를 만들기 전의 상태입니다.",
            "width": 1080,
            "height": 1920
          },
          {
            "src": "images/hobbist/create-gallery.jpg",
            "title": "갤러리 생성",
            "caption": "Android 시연 · 00:08 · 시연용 이미지",
            "alt": "제목 설명 커버 이미지와 공개 설정을 입력한 갤러리 생성 화면",
            "description": "커버를 고르고 공개 상태를 설정하는 입력 과정을 보여줍니다.",
            "width": 1080,
            "height": 1920
          }
        ]
      },
      {
        "title": "등록한 작품을 관리하고 살펴보기",
        "text": "작품 관리에서는 등록된 작품과 공개 상태 메뉴를, 작품 상세에서는 이미지·제목·제작 연도·설명을 보여줍니다. 화면 속 시연용 이미지는 앱 기능을 설명하기 위한 자료입니다.",
        "images": [
          {
            "src": "images/hobbist/manage-artwork.jpg",
            "title": "등록된 작품 관리",
            "caption": "Android 시연 · 00:17 · 시연용 이미지",
            "alt": "등록된 작품 카드와 비공개 전환 삭제 메뉴",
            "description": "작품별 공개 상태 전환과 삭제 메뉴를 배치했습니다.",
            "width": 1080,
            "height": 1920
          },
          {
            "src": "images/hobbist/artwork-detail.jpg",
            "title": "작품 상세",
            "caption": "Android 시연 · 00:20.7 · 시연용 이미지",
            "alt": "사진 제목 연도 설명 좋아요와 아티스트 문의를 보여주는 작품 상세",
            "description": "작품 정보와 작가에게 문의하는 진입점을 함께 보여줍니다.",
            "width": 1080,
            "height": 1920
          }
        ]
      },
      {
        "title": "작가에게 메시지 보내기",
        "text": "작품에 관해 대화하고 가격 협상으로 이동하는 화면입니다. 영상에는 메시지와 협상 진입 메뉴가 담겨 있으며, 가격 제안·주문 처리는 앱의 후속 기능으로 구성했습니다.",
        "images": [
          {
            "src": "images/hobbist/chat.jpg",
            "title": "메시지와 가격 협상",
            "caption": "Android 시연 · 00:22",
            "alt": "Hobbist 메시지 입력과 가격 협상 진입 화면",
            "description": "메시지 목록과 입력창, 가격 협상 메뉴를 구성했습니다.",
            "width": 1080,
            "height": 1920
          }
        ]
      }
    ],
    "closingTitle": "개인 앱 제작과 시연",
    "closing": [
      "갤러리·작품 등록과 관리, 작품 상세에서 대화로 이어지는 모바일 앱을 개인 프로젝트로 제작했습니다. AI 개발 도구를 코드 생성 과정에 활용했습니다.",
      "공개 이미지는 Android 시연 화면입니다. 가격 제안·주문·결제 관련 구현과 실제 결제 운영·스토어 출시는 구분합니다."
    ]
  }
];
