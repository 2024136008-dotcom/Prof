// Edit this file to update the portfolio. Public images live in public/images/.
// Leave links empty until the actual public addresses are available.
export const profile = {
  name: '손민경',
  introduction: '',
  links: { github: '', email: '' },
};

export const skills = [
  { name: 'React', mark: 'R', context: 'Fluento · 화면 구현', group: '프론트엔드' },
  { name: 'JavaScript', mark: 'JS', context: 'Fluento · 화면 로직', group: '프론트엔드' },
  { name: 'HTML / CSS', mark: '</>', context: 'Fluento · 화면 구조와 스타일', group: '프론트엔드' },
  { name: 'Blender', mark: 'B', context: 'SIMUS · 에셋 제작', group: '에셋 제작' },
  { name: 'Flutter', mark: 'F', context: '앱 UI 제작', group: '앱' },
];

export const workEnvironment = {
  name: 'Unity',
  description: 'SIMUS 에셋이 적용되는 프로젝트 환경',
};

export const projects = [
  {
    id: 'fluento',
    name: 'Fluento',
    category: 'UI DESIGN · FRONTEND',
    shortRole: '화면 디자인 · 프론트엔드',
    overviewTasks: ['화면 디자인', '계정·친구 UI', '채팅·교정 UI', '커스텀 캐릭터'],
    teamSummary: '3인 팀 · 팀원',
    description: 'AI 캐릭터와 영어로 대화하며 학습하는 서비스',
    team: '3인 팀 프로젝트',
    position: '팀원',
    role: '서비스 전반의 화면 디자인과 주요 화면의 프론트엔드 구현을 담당했습니다.',
    contributions: [
      '서비스 전반의 화면 디자인',
      '로그인·회원가입 화면 구현',
      'AI 친구 선택·추가 및 커스텀 캐릭터 설정 화면 구현',
      'AI 채팅과 실시간 교정 결과 표시 UI 구현',
    ],
    technologies: ['React', 'JavaScript', 'CSS', 'Vite'],
    cover: {
      src: 'images/fluento/03-ai-chat.png',
      alt: 'Fluento에서 AI 캐릭터 Alex와 영어로 대화하는 화면',
      title: 'AI 캐릭터와 대화',
      caption: '담당 화면 · AI 캐릭터와 영어로 대화하는 채팅 UI',
    },
    galleryTitle: '화면을 따라 보는 작업',
    galleryDescription: '담당한 화면과 서비스 전체 흐름을 함께 소개합니다.',
    gallery: [
      { id: 'dashboard', category: '서비스 개요', title: '홈 대시보드', src: 'images/fluento/01-dashboard.png', alt: 'Fluento 홈의 학습 현황, 오늘의 목표와 대화 시작 화면', caption: '프로젝트 전체 화면 · 학습 현황과 오늘의 목표', scope: 'context' },
      { id: 'friends', category: '친구', title: 'AI 친구 추가', src: 'images/fluento/02-ai-friends.png', alt: 'AI 친구를 선택하고 추가할 수 있는 Fluento 친구 추가 화면', caption: '담당 화면 · AI 친구 선택과 추가 UI' },
      { id: 'chat', category: '채팅', title: 'AI 채팅', src: 'images/fluento/03-ai-chat.png', alt: 'AI 캐릭터와 영어 메시지를 주고받는 Fluento 채팅 화면', caption: '담당 화면 · 영어 대화 채팅 UI' },
      { id: 'correction', category: '채팅', title: '실시간 교정 표시', src: 'images/fluento/04-live-correction.png', alt: '영어 문장의 교정 결과와 설명을 채팅 상단에 표시한 화면', caption: '담당 화면 · 교정 결과를 보여주는 프론트엔드 UI' },
      { id: 'wrong-answer', category: '서비스 개요', title: '오답노트', src: 'images/fluento/05-wrong-answer-notes.png', alt: '영어 문장의 오답, 교정문과 설명을 모아 보여주는 Fluento 오답노트 화면', caption: '프로젝트 전체 화면 · 학습 내용 복습', scope: 'context' },
      { id: 'custom', category: '캐릭터', title: '나만의 AI 친구 만들기', src: 'images/fluento/06-custom-friend.png', alt: '프로필 이미지, 이름, 성별, 직업과 성격을 설정하는 AI 친구 만들기 화면', caption: '담당 화면 · 커스텀 AI 친구 설정 UI' },
    ],
    // Fill this section later, then set published to true to show it inside Fluento.
    additionalWork: [
      { id: 'mobile-ui', title: '모바일 UI 개선', published: false, description: '', contributions: [], gallery: [], layout: 'mobile' },
    ],
    links: { github: '', demo: '' },
  },
  {
    id: 'simus',
    name: 'SIMUS',
    category: '3D ASSET · ENVIRONMENT',
    shortRole: '에셋 제작 · 기타 보조',
    overviewTasks: ['건물·소품 제작', '환경 에셋', 'NPC 에셋', '프로젝트 보조'],
    teamSummary: '2인 중심 · 초기 3인 · 팀원',
    description: '참여자의 선택과 도시 상태를 웹과 Unity 도시 시각화로 연결하는 프로젝트',
    team: '2인 중심 진행 · 초기 3인 구성',
    position: '팀원',
    role: '건물·소품·환경·NPC 등 전반적인 에셋 제작과 기타 보조 작업을 담당했습니다.',
    contributions: ['건물 에셋 제작', '소품 에셋 제작', '환경 에셋 제작', 'NPC 에셋 제작', '프로젝트 보조 작업'],
    technologies: ['Blender'],
    environment: 'Unity · 에셋 적용 환경',
    cover: {
      src: 'images/simus-city-v003-december.webp',
      alt: 'SIMUS v003 실제 실행 화면의 도시 건물과 캠퍼스, 도로와 하천',
      title: '도시 실행 화면',
      caption: '프로젝트 실행 화면 · CityMasterplan v003 개발·검증 장면',
    },
    galleryTitle: '도시를 이루는 요소들',
    galleryDescription: '12월 검증 자료의 실제 실행 장면입니다. 분류별 개별 제작물 공간은 별도로 마련했습니다.',
    defaultGalleryCategory: '실행 장면',
    gallery: [
      { id: 'city-live', category: '실행 장면', title: '도시와 캠퍼스', src: 'images/simus-city-v003-december.webp', alt: 'v003 도시의 건물과 캠퍼스가 표시된 실제 실행 장면', caption: '프로젝트 맥락 · 12월 v003 결과 화면 검증 자료', scope: 'context' },
      { id: 'bus-stop-live', category: '실행 장면', title: '정류장의 NPC와 소품', src: 'images/simus-bus-stop-v003-december.webp', alt: '정류장 표지판과 벤치, 대기 NPC가 배치된 v003 실행 장면', caption: '프로젝트 실행 화면 · 정류장과 NPC 배치', scope: 'context' },
      { id: 'river-live', category: '실행 장면', title: '하천과 주변 환경', src: 'images/simus-river-v003-december.webp', alt: '하천의 산책로, 나무, 난간, 소품과 NPC가 표시된 v003 실행 장면', caption: '프로젝트 맥락 · 강변 연출 보완 검증 장면', scope: 'context' },
      { id: 'buildings', category: '건물', title: '건물 에셋', src: '', alt: '직접 제작한 건물 에셋 이미지', caption: '', placeholder: '건물 이미지' },
      { id: 'props', category: '소품', title: '소품 에셋', src: '', alt: '직접 제작한 소품 에셋 이미지', caption: '', placeholder: '소품 이미지' },
      { id: 'environment', category: '환경', title: '환경 구성', src: '', alt: '직접 제작한 환경 구성 이미지', caption: '', placeholder: '환경 이미지' },
      { id: 'npc', category: 'NPC', title: 'NPC 에셋', src: '', alt: '직접 제작한 NPC 에셋 이미지', caption: '', placeholder: 'NPC 이미지' },
    ],
    links: { github: '', demo: '' },
  },
];
