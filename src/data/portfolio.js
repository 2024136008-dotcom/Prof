const fluentoImages = 'images/fluento';

export const projects = [
  {
    id: 'fluento',
    name: 'Fluento',
    category: 'UI 디자인 · 프론트엔드',
    title: 'AI 친구와 대화하며 배우는 영어',
    cardDescription: 'AI 캐릭터와 영어로 대화하고, 채팅 중에 문장 교정과 수정 이유를 확인하는 학습 서비스입니다.',
    summary: 'AI 캐릭터를 선택해 영어로 대화하고, 채팅을 이어가면서 문장 교정을 확인하는 학습 서비스입니다.',
    team: '3인 팀 · 팀원',
    role: '로그인·회원가입, AI 친구·커스텀 캐릭터, 채팅 목록·대화·교정, 설정 화면의 UI 디자인과 프론트엔드 구현을 담당했습니다. 홈과 오답노트는 다른 팀원이 담당했습니다.',
    tools: 'React · JavaScript · CSS · Figma',
    cover: { src: fluentoImages + '/04-live-correction.png', alt: '채팅 상단에 실시간 문장 교정 결과를 보여주는 Fluento PC 화면', caption: 'PC 웹 구현 화면 · 채팅과 실시간 교정' },
    contributions: [
      { title: '대화 중에도 확인할 수 있는 교정 창', text: '채팅 상단에 교정 영역을 두고 원문, 수정 문장, 교정 이유를 한곳에 표시했습니다. 서버가 보내는 AI 응답은 채팅 말풍선에 순차적으로 표시하고, 교정 결과가 도착하면 상단 영역을 갱신하도록 연결했습니다.' },
      { title: '추천 친구 선택부터 캐릭터 만들기까지', text: '추천 친구의 역할과 성격을 카드에서 비교할 수 있도록 구성했습니다. 커스텀 화면에서는 이름, 프로필 이미지, 직업, 성격을 설정해 학습자가 원하는 대화 상대를 만들 수 있도록 했습니다.' },
      { title: 'PC 웹에서 이어지는 학습 흐름', text: '로그인과 친구 선택, 채팅 목록, 대화 화면을 설계하고 구현했습니다. 친구를 고른 뒤 대화를 시작하고, 다시 채팅 목록에서 진행 중인 대화를 찾을 수 있도록 화면을 연결했습니다.' },
    ],
    note: {
      label: '디자인 확장',
      title: '모바일 화면 개선 시안',
      text: '구현한 PC 웹 화면을 바탕으로 모바일 환경에 맞춘 UI 개선안을 Figma에서 별도로 제작했습니다.',
    },
    // Add the existing Figma URL and/or exported frames here to publish this section.
    figmaCase: { url: '', summary: '', frames: [] },
    gallery: [
      { src: fluentoImages + '/02-ai-friends.png', alt: '캐릭터별 역할과 성격을 카드에 배치한 AI 친구 선택 화면', title: 'AI 친구 추가', caption: '담당 화면 · 추천 캐릭터 탐색' },
      { src: fluentoImages + '/03-ai-chat.png', alt: 'AI 친구와 영어 메시지를 주고받는 채팅 화면', title: '영어 대화', caption: '담당 화면 · AI 친구와 영어 대화' },
      { src: fluentoImages + '/06-custom-friend.png', alt: '프로필 이미지와 캐릭터의 이름, 직업, 성격을 입력하는 화면', title: '커스텀 캐릭터', caption: '담당 화면 · 캐릭터 설정' },
    ],
  },
  {
    id: 'simus',
    name: 'SIM:US',
    category: '3D 에셋 · 도시 환경',
    title: '참여자의 선택을 도시 풍경으로',
    cardDescription: '웹에서 내린 선택의 결과를 Unity 도시에서 쓰레기, 배기가스, NPC 행동의 변화로 보여주는 시뮬레이션입니다.',
    summary: '참여자가 웹에서 내린 선택으로 도시 상태가 달라지고, 그 결과를 Unity 도시 화면에서 확인하는 팀 프로젝트입니다.',
    team: '초기 3인 · 이후 2인 중심',
    role: '전시용 도시 맵을 재구성하고 건물·소품·환경·NPC 에셋을 제작했습니다. 이벤트 장소와 NPC 이동 동선을 고려해 에셋을 배치하고 도시 지표의 변화를 보여주는 장면을 구성했습니다.',
    tools: 'Blender · Unity',
    cover: { src: 'images/simus-city-v003-december.webp', alt: '건물과 도로, 하천을 위에서 본 SIM:US v003 도시 화면', caption: '팀 프로젝트 실행 화면 · 도시 전체' },
    metrics: [
      { value: '30', label: '이벤트 장소' },
      { value: '114', label: '도시 상태 변화 지점' },
      { value: '60', label: '쓰레기 배치 지점' },
    ],
    contributions: [
      { title: '이벤트와 NPC 동선을 고려한 도시 맵', text: '건물, 도로, 공원, 상업시설을 배치하면서 30개 이벤트 장소를 함께 고려했습니다. 정류장과 하천 산책로처럼 NPC가 대기하거나 이동하는 곳의 주변 소품과 환경을 구성했습니다.' },
      { title: '도시 지표를 거리에서 읽을 수 있도록', text: '청결도는 인도와 정류장 주변의 쓰레기, 오염도는 차량과 건물의 배기가스, 치안은 낙서와 통제 구역으로 표현했습니다. 행복도는 벤치에서 쉬거나 공원에서 산책하고 대화하는 NPC 모습으로 보여주었습니다.' },
      { title: '경사로에서 NPC 이동 경로 검증', text: '완만한 경사에서 경유점의 높이와 실제 바닥 높이가 어긋나는 문제를 확인했습니다. 각 경유점 아래의 바닥 높이를 검사하고, 상호작용 위치에서 NPC가 멈추는 지점도 함께 확인했습니다.' },
    ],
    note: {
      label: '프로젝트 결과',
      title: '전시 준비와 실행 검증',
      text: '전시 직전까지 도시 시뮬레이션을 구동하고 장면과 NPC 동선을 확인했습니다. 맵 완성도와 일부 동선에 보완이 필요해 행사장에서는 설명 패널을 전시했습니다. 아래 이미지는 개발·검증 중에 캡처했습니다.',
    },
    gallery: [
      { src: 'images/simus-bus-stop-v003-december.webp', alt: '도로 옆 정류장 표지판과 벤치 주변에서 대기 중인 NPC', title: '정류장', caption: '팀 실행 화면 · 정류장 소품과 NPC' },
      { src: 'images/simus-river-v003-december.webp', alt: '하천 산책로에 배치된 나무, 난간과 NPC', title: '하천 산책로', caption: '팀 실행 화면 · 강변 환경 구성' },
    ],
  },
  {
    id: 'hobbist',
    name: 'Hobbist',
    category: '개인 프로젝트 · 모바일 앱',
    title: '취미 아티스트를 위한 온라인 갤러리',
    cardDescription: '작품을 등록하고 둘러보며, 작가와 실시간으로 채팅하거나 가격을 제안할 수 있는 모바일 앱입니다.',
    summary: '취미 아티스트가 자신의 갤러리를 열어 작품을 소개하고 판매할 수 있는 모바일 앱입니다. 관람객은 작품을 둘러보다가 작가에게 메시지를 보내고, 가격을 제안하거나 주문할 수 있습니다.',
    team: '개인 프로젝트',
    role: 'Flutter로 갤러리·작품 등록·채팅·주문 화면을 개발하고 Express API와 연결했습니다. PostgreSQL에 앱 데이터를 저장하고 채팅에는 Socket.IO를 사용했습니다.',
    tools: 'Flutter · Dart · Node.js · Express · PostgreSQL · Socket.IO · Stripe',
    cover: { src: 'images/hobbist-logo.png', alt: '정육면체 모양의 심벌이 들어간 Hobbist 로고', caption: 'Hobbist 로고' },
    contributions: [
      { title: '갤러리와 작품 관리', text: '작가가 갤러리를 만들고 작품 사진과 설명을 등록할 수 있습니다. 다른 이용자는 갤러리 목록에서 작품을 찾아 상세 정보를 확인할 수 있습니다.' },
      { title: '실시간 채팅과 가격 제안', text: 'Socket.IO로 대화 중 새 메시지를 받으면 채팅 화면에 표시합니다. 가격 제안은 수락·거절할 수 있도록 상태를 관리하고, 이전 제안은 대화에서 다시 확인할 수 있게 했습니다.' },
      { title: '배송지 입력부터 주문 확인까지', text: '구매자가 배송지를 선택하고 Stripe 결제로 이어지는 화면을 구성했습니다. 주문이 생성된 뒤에는 목록과 상세 화면에서 주문 정보를 확인할 수 있습니다.' },
      { title: '판매자용 매출 조회와 정산 요청', text: '구매 흐름과 함께 판매자 화면을 구현했습니다. 매출 요약과 거래 내역을 조회하고, 등록한 계좌로 정산을 요청할 수 있도록 앱 화면과 API를 연결했습니다.' },
    ],
    gallery: [],
  },
];
