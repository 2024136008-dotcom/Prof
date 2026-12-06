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
    overviewRole: '디자인 · 프론트엔드 구현',
    overviewNote: '홈·오답노트 구현 제외',
    teamSummary: '3인 팀 · 팀원',
    description: 'AI 캐릭터와 영어로 대화하며 학습하는 서비스',
    team: '3인 팀 프로젝트',
    position: '팀원',
    role: '전반적인 디자인과 홈·오답노트를 제외한 대부분의 화면 프론트엔드 구현을 담당했습니다.',
    scope: '홈·오답노트의 프론트엔드 구현은 담당 범위에서 제외됩니다.',
    technologies: ['React', 'JavaScript', 'CSS', 'Vite'],
    cover: {
      src: 'images/fluento/03-ai-chat.png',
      alt: 'Fluento에서 AI 캐릭터 Alex와 영어로 대화하는 화면',
      title: 'AI 캐릭터와 대화',
      caption: '담당 화면 · AI 캐릭터와 영어로 대화하는 채팅 UI',
    },
    galleryTitle: '화면을 따라 보는 작업',
    galleryDescription: '서비스 흐름과 담당 화면을 함께 소개합니다. 홈·오답노트는 프로젝트 전체 화면으로 구분했습니다.',
    gallery: [
      { id: 'dashboard', category: '서비스 개요', title: '홈 대시보드', src: 'images/fluento/01-dashboard.png', alt: 'Fluento 홈의 학습 현황, 오늘의 목표와 대화 시작 화면', caption: '프로젝트 전체 화면 · 홈 프론트엔드 구현은 담당 범위에서 제외됩니다.', scope: 'context' },
      { id: 'friends', category: '친구', title: 'AI 친구 추가', src: 'images/fluento/02-ai-friends.png', alt: 'AI 친구를 선택하고 추가할 수 있는 Fluento 친구 추가 화면', caption: '담당 화면 · AI 친구 선택과 추가 UI' },
      { id: 'chat', category: '채팅', title: 'AI 채팅', src: 'images/fluento/03-ai-chat.png', alt: 'AI 캐릭터와 영어 메시지를 주고받는 Fluento 채팅 화면', caption: '담당 화면 · 영어 대화 채팅 UI' },
      { id: 'correction', category: '채팅', title: '실시간 교정 표시', src: 'images/fluento/04-live-correction.png', alt: '영어 문장의 교정 결과와 설명을 채팅 상단에 표시한 화면', caption: '담당 화면 · 교정 결과를 보여주는 프론트엔드 UI' },
      { id: 'wrong-answer', category: '서비스 개요', title: '오답노트', src: 'images/fluento/05-wrong-answer-notes.png', alt: '영어 문장의 오답, 교정문과 설명을 모아 보여주는 Fluento 오답노트 화면', caption: '프로젝트 전체 화면 · 오답노트 프론트엔드 구현은 담당 범위에서 제외됩니다.', scope: 'context' },
      { id: 'custom', category: '캐릭터', title: '나만의 AI 친구 만들기', src: 'images/fluento/06-custom-friend.png', alt: '프로필 이미지, 이름, 성별, 직업과 성격을 설정하는 AI 친구 만들기 화면', caption: '담당 화면 · 커스텀 AI 친구 설정 UI' },
    ],
    notes: [
      { title: '디자인', body: '서비스 전반의 디자인 작업에 참여했습니다.' },
      { title: '프론트엔드', body: '홈·오답노트를 제외한 대부분의 화면을 구현했습니다. 친구 추가·AI 채팅·교정 결과 표시·커스텀 캐릭터 설정 화면을 수록하고, 홈·오답노트는 서비스 소개용 전체 화면으로 구분했습니다.' },
    ],
    links: { github: '', demo: '' },
  },
  {
    id: 'simus',
    name: 'SIMUS',
    category: '3D ASSET · ENVIRONMENT',
    shortRole: '에셋 제작 · 기타 보조',
    overviewRole: '건물·소품·환경·NPC 에셋 제작',
    overviewNote: '기타 보조 작업',
    teamSummary: '2인 중심 · 초기 3인 · 팀원',
    description: '참여자의 선택과 도시 상태를 웹과 Unity 도시 시각화로 연결하는 프로젝트',
    team: '2인 중심 진행 · 초기 3인 구성',
    position: '팀원',
    role: '건물·소품·환경·NPC 등 전반적인 에셋 제작과 기타 보조 작업을 담당했습니다.',
    scope: '아래 도시 전경은 프로젝트 맥락을 보여주는 이미지입니다. 개인이 전체 시스템이나 모든 구성 요소를 제작했다는 의미는 아닙니다.',
    technologies: ['Blender'],
    environment: 'Unity · 에셋 적용 환경',
    cover: {
      src: 'images/simus-city-v003-december.webp',
      alt: 'SIMUS v003 실제 실행 화면의 도시 건물과 캠퍼스, 도로와 하천',
      title: '도시 실행 화면',
      caption: '프로젝트 실행 화면 · 12월 v003 검증 자료. 전체 시스템이나 모든 에셋의 개인 단독 제작을 의미하지 않습니다.',
    },
    galleryTitle: '도시를 이루는 요소들',
    galleryDescription: '12월 검증 자료의 실제 실행 장면입니다. 분류별 개별 제작물 공간은 별도로 마련했습니다.',
    defaultGalleryCategory: '실행 장면',
    gallery: [
      { id: 'city-live', category: '실행 장면', title: '도시와 캠퍼스', src: 'images/simus-city-v003-december.webp', alt: 'v003 도시의 건물과 캠퍼스가 표시된 실제 실행 장면', caption: '프로젝트 맥락 · 12월 v003 결과 화면 검증 자료', scope: 'context' },
      { id: 'bus-stop-live', category: '실행 장면', title: '정류장의 NPC와 소품', src: 'images/simus-bus-stop-v003-december.webp', alt: '정류장 표지판과 벤치, 대기 NPC가 배치된 v003 실행 장면', caption: '프로젝트 맥락 · 정류장 연출 보완 검증 장면. NPC 동작 개발을 개인 담당으로 소개하지 않습니다.', scope: 'context' },
      { id: 'river-live', category: '실행 장면', title: '하천과 주변 환경', src: 'images/simus-river-v003-december.webp', alt: '하천의 산책로, 나무, 난간, 소품과 NPC가 표시된 v003 실행 장면', caption: '프로젝트 맥락 · 강변 연출 보완 검증 장면', scope: 'context' },
      { id: 'buildings', category: '건물', title: '건물 에셋', src: '', alt: '직접 제작한 건물 에셋 이미지', caption: '', placeholder: '건물 이미지' },
      { id: 'props', category: '소품', title: '소품 에셋', src: '', alt: '직접 제작한 소품 에셋 이미지', caption: '', placeholder: '소품 이미지' },
      { id: 'environment', category: '환경', title: '환경 구성', src: '', alt: '직접 제작한 환경 구성 이미지', caption: '', placeholder: '환경 이미지' },
      { id: 'npc', category: 'NPC', title: 'NPC 에셋', src: '', alt: '직접 제작한 NPC 에셋 이미지', caption: '', placeholder: 'NPC 이미지' },
    ],
    notes: [
      { title: '제작 범위', body: '건물·소품·환경·NPC 등 프로젝트 전반에 필요한 에셋 제작을 맡았습니다.' },
      { title: '도구와 환경', body: 'Blender는 에셋 제작 도구이며, Unity는 제작물이 적용되는 프로젝트 환경입니다.' },
    ],
    links: { github: '', demo: '' },
  },
];
