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
    description: 'AI 캐릭터와 영어로 대화하며 학습하는 서비스',
    team: '3인 팀 프로젝트',
    position: '팀원',
    role: '전반적인 디자인과 홈·오답노트를 제외한 대부분의 화면 프론트엔드 구현을 담당했습니다.',
    scope: '홈·오답노트의 프론트엔드 구현은 담당 범위에서 제외됩니다.',
    technologies: ['React', 'JavaScript', 'CSS', 'Vite'],
    cover: {
      src: '',
      preview: 'previews/fluento-custom.html',
      alt: 'Fluento 커스텀 캐릭터 설정 화면의 원본 코드 기반 정적 미리보기',
      title: '나만의 친구 만들기',
      caption: '담당 화면 · 원본 React 코드에서 추출한 정적 미리보기입니다. 화면 캡처가 아니며 서버 연동과 조작 기능은 포함하지 않습니다.',
    },
    galleryTitle: '화면을 따라 보는 작업',
    galleryDescription: '로그인부터 캐릭터 설정까지, 담당 범위에 해당하는 화면을 모았습니다.',
    gallery: [
      { id: 'login', category: '계정', title: '로그인', src: '', preview: 'previews/fluento-login.html', alt: 'Fluento의 로그인 화면 정적 미리보기', caption: '담당 화면 · 원본 코드 기반 정적 미리보기' },
      { id: 'signup', category: '계정', title: '회원가입', src: '', preview: 'previews/fluento-signup.html', alt: 'Fluento의 회원가입 화면 정적 미리보기', caption: '담당 화면 · 원본 코드 기반 정적 미리보기' },
      { id: 'custom', category: '캐릭터', title: '나만의 친구 만들기', src: '', preview: 'previews/fluento-custom.html', alt: 'Fluento의 커스텀 캐릭터 설정 화면 정적 미리보기', caption: '담당 화면 · 원본 코드 기반 정적 미리보기' },
      { id: 'settings', category: '설정', title: '설정', src: '', preview: 'previews/fluento-settings.html', alt: 'Fluento의 사용자 설정 화면 정적 미리보기', caption: '담당 화면 · 원본 코드 기반 정적 미리보기. 사용자 정보는 원본의 기본값입니다.' },
    ],
    notes: [
      { title: '디자인', body: '서비스 전반의 디자인 작업에 참여했습니다.' },
      { title: '프론트엔드', body: '홈·오답노트를 제외한 대부분의 화면을 구현했습니다. 채팅 관련 화면도 소스에서 확인할 수 있으며, 이 초안에는 계정·친구·설정 화면을 수록했습니다.' },
    ],
    links: { github: '', demo: '' },
  },
  {
    id: 'simus',
    name: 'SIMUS',
    category: '3D ASSET · ENVIRONMENT',
    shortRole: '에셋 제작 · 기타 보조',
    description: '참여자의 선택과 도시 상태를 웹과 Unity 도시 시각화로 연결하는 프로젝트',
    team: '2인 중심 진행 · 초기 3인 구성',
    position: '팀원',
    role: '건물·소품·환경·NPC 등 전반적인 에셋 제작과 기타 보조 작업을 담당했습니다.',
    scope: '아래 도시 전경은 프로젝트 맥락을 보여주는 이미지입니다. 개인이 전체 시스템이나 모든 구성 요소를 제작했다는 의미는 아닙니다.',
    technologies: ['Blender'],
    environment: 'Unity · 에셋 적용 환경',
    cover: {
      src: 'images/simus-city.webp',
      alt: 'SIMUS v003 도시의 건물, 도로, 녹지와 하천을 한눈에 보여주는 사선 전경',
      title: '도시의 전체 모습',
      caption: '프로젝트 전경 · CityMasterplan v003 시각 작업본. 최종 전시 승인본을 의미하지 않습니다.',
    },
    galleryTitle: '도시를 이루는 요소들',
    galleryDescription: '건물, 소품, 환경, NPC. 개별 제작물 이미지를 담을 공간입니다.',
    gallery: [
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
