// PDF-specific editorial copy. This file never changes the portfolio website.
import { readFileSync } from 'node:fs';
export const site = JSON.parse(readFileSync(new URL('./site-data.json', import.meta.url), 'utf8'));
const { profile, skills, projects } = site;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const mark = '<svg class="name-mark" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/></svg>';
export const name = () => `<span class="name">${esc(profile.name)}${mark}</span>`;
const p = text => `<p>${esc(text)}</p>`;
const note = text => `<p class="note">${esc(text)}</p>`;
const section = (title, text) => `<div class="text-section"><h3>${esc(title)}</h3>${p(text)}</div>`;
const flow = (...items) => `<ol class="flow">${items.map((t,i)=>`<li><b>${String(i+1).padStart(2,'0')}</b>${esc(t)}</li>`).join('')}</ol>`;
const fig = (src, caption, cls='', height=0) => `<figure class="${cls}"><div class="image" ${height?`style="height:${height}px"`:''}><img src="assets/${src.replace(/\.[^/.]+$/,'.jpg')}" alt="${esc(caption)}"></div><figcaption>${esc(caption)}</figcaption></figure>`;
const grid = (html, cls='') => `<div class="grid ${cls}">${html}</div>`;
const contacts = () => `<div class="contacts"><a href="${esc(profile.links.github)}">github.com/2024136008-dotcom ↗</a><a href="mailto:${esc(profile.links.email)}">${esc(profile.links.email)} ↗</a></div>`;
const facts = (items) => `<dl class="facts">${items.map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`;

export const pages = [
{
 id:'intro',label:'소개',title:'',className:'cover',
 body: `<div class="cover-intro"><p class="eyebrow">프론트엔드 개발자</p><h1>${name()}</h1><p class="cover-statement">복잡한 정보는 명확하게,<br>사용 흐름은 자연스럽게.</p>${p(profile.introduction)}</div>`+
 `<div class="cover-images">${fig('crops/cover-fluento.png','Fluento · 개인 담당 대화·교정 UI / 원본 상단 발췌','',210)}${fig('crops/cover-simus.png','SIM:US · 직접 제작한 도시 맵 / 프로젝트 전체 장면 일부','',210)}</div>`+
 `<div class="cover-bottom"><p>웹 UI 구현 · 모바일 UI 디자인 · 3D 도시 제작</p>${contacts()}</div>`
},
{
 id:'skills',label:'소개 / 기술스택',title:'기술을 실제 작업에 연결합니다.',
 lead:'화면의 정보 순서와 입력·요청 상태를 정리하고, 웹과 모바일에서 다음 행동이 드러나는 UI를 만듭니다.',
 body: `<div class="skills">${skills.map((g,i)=>`<section><div class="skill-heading"><span>0${i+1}</span><h3>${esc(g.group)}</h3></div>${g.items.map(s=>`<div class="skill-row"><strong>${esc(s.name)}</strong><span>${esc(s.use)}</span></div>`).join('')}<p class="related">${['Fluento 계정·친구·채팅 UI / SIM:US 결과·로딩 UI','Hobbist 갤러리·작품 등록·대화 화면','SIM:US 건물·시설·소품·캐릭터 / 학교 중심 도시 맵','SIM:US 기존 운영 환경 인수 / 웹 컨테이너 업데이트'][i]}</p></section>`).join('')}</div>`+
 section('화면 설계 도구','Figma로 Fluento 모바일 화면 7종을 디자인했습니다. 홈·복습·친구 선택·대화·캐릭터 설정의 정보를 세로 화면에 맞게 정리했습니다.')+
 note('아래 프로젝트 상세에서는 개인 사용 기술과 프로젝트 전체의 기술 구성을 구분했습니다.')
},
{
 id:'projects',label:'프로젝트 한눈에 보기',title:'서로 다른 환경에서\n사용 흐름을 만들었습니다.',
 lead:'웹 서비스 화면 구현, 3D 도시와 결과 UI, 개인 모바일 앱 제작을 각각의 담당 작업으로 소개합니다.',
 body:`<div class="project-index">${projects.map((v,i)=>`<a href="#${['fluento','simus','hobbist'][i]}"><div class="index-num">0${i+1}</div><div><h3>${esc(v.name)}</h3><p class="index-team">${esc(v.team)} · ${esc(v.position)}</p>${p(v.summary)}<div class="index-role"><b>담당 작업</b>${esc(v.role)}</div><span class="page-range">${['04-08쪽 · PC UI 구현 / 모바일 디자인','09-13쪽 · 도시 맵 / 리포트 UI / 배포 인수','14-15쪽 · 갤러리 / 작품 / 대화'][i]} ↗</span></div></a>`).join('')}</div>`
},
{
 id:'fluento',label:'01 / Fluento / PC 웹 구현',title:'대화와 교정 내용을\n한 화면에서 읽도록.',
 lead:'Fluento는 AI 캐릭터와 영어로 대화하며 학습하는 서비스입니다. 대화를 이어가면서 원문과 수정 문장, 교정 이유를 함께 살펴보는 화면을 작업했습니다.',
 body: facts([['팀 구성','3인 팀 프로젝트 · 팀원'],['내 역할','전반적인 화면 디자인, 계정·친구·캐릭터·채팅·교정 표시·설정 프론트엔드'],['사용 기술','React · JavaScript · HTML · CSS / 프로젝트 빌드: Vite']])+
 fig('images/fluento/04-live-correction.png','개인 담당 PC UI · 대화와 교정 결과 표시 예시','',278)+
 fig('crops/fluento-pc-correction.png','확대 · 원문·수정 문장·교정 이유를 구분한 영역','',82)+
 grid(section('정보의 역할을 구분','교정 영역에서 원문·수정 문장·이유를 구분하고, 아래에는 대화 말풍선과 시간, 입력창을 배치했습니다.')+section('응답을 화면 상태에 반영','메시지 목록과 입력값을 React 상태로 관리하고, 조각 단위로 전달되는 답변을 누적합니다. 교정 정보는 별도 상태에 반영합니다.'))+
 note('대화방을 벗어날 때 수신 연결을 정리했습니다. 수록 화면의 대화·교정 내용은 UI 표시 예시입니다.')
},
{
 id:'fluento-friends',label:'01 / Fluento / 친구·캐릭터 UI',title:'고르거나, 직접 만드는\n두 가지 대화 상대 설정.',
 lead:'기존 캐릭터의 역할과 성격을 비교하는 경로와 직접 정보를 입력하는 경로를 나누고, 친구 목록과 대화 화면으로 연결했습니다.',
 body:fig('images/fluento/02-ai-friends.png','개인 담당 PC UI · 추천 AI 친구 선택 · 원본 상단 확대','wide-crop',198)+
 fig('crops/fluento-pc-form.png','확대 · 개인 담당 PC UI의 프로필 이미지와 캐릭터 정보 입력','',294)+
 grid(section('추천 친구 선택','친구 카드에 프로필과 역할·성격 설명을 함께 보여줍니다. 원하는 친구를 선택한 뒤 대화로 이어지는 경로를 구성했습니다.')+section('입력과 이미지 미리보기','이미지 파일을 선택하면 미리보기를 보여주고, 필수 입력값을 확인해 이미지와 캐릭터 정보를 함께 전송하도록 폼 데이터를 구성했습니다.'))+
 note('계정 화면에서는 요청 중 상태와 오류 안내, 비밀번호 확인을 처리했습니다. 채팅 목록 검색과 설정 UI도 담당했습니다.')
},
{
 id:'fluento-mobile-learning',label:'01 / Fluento / 모바일 UI 개선 디자인',title:'학습 시작, 복습, 대화의\n읽는 순서를 정리했습니다.',
 lead:'402px 너비의 Figma 화면 설계입니다. PC 구현과 별도로, 세로 화면에서 먼저 볼 정보와 행동을 배치했습니다.',
 body:grid(fig('images/fluento-mobile/01-home.png','홈 · 대화 시작과 학습 정보','mobile',340)+fig('images/fluento-mobile/02-review.png','오답노트 · 문장과 교정 이유','mobile',340)+fig('images/fluento-mobile/04-chat.png','채팅 · 코칭과 대화','mobile',340),'three')+
 fig('crops/fluento-mobile-chat-coaching.png','확대 · 모바일 채팅 상단의 실시간 코칭 영역','',146)+
 grid(section('시작과 복습을 나누기','홈은 대화 시작을 먼저 보여주고 기록·목표·표현을 이어 배치했습니다. 복습 화면은 원문·수정 문장·설명을 묶었습니다.')+section('대화 중 피드백 읽기','상대 정보 다음에 코칭을 배치하고, 말풍선과 입력 영역으로 이어집니다. 코칭의 원문과 수정문을 짧은 영역에서 비교합니다.'))+
 note('Figma 원본 기반 디자인 · 실제 모바일 앱 구현·기기 검증과 구분합니다. 화면 속 학습 수치는 예시입니다.')
},
{
 id:'fluento-mobile-friends',label:'01 / Fluento / 모바일 UI 개선 디자인',title:'친구를 추가하기 전에\n선택 경로부터 보여줍니다.',
 lead:'목록에서는 친구의 정보와 대화 진입을 함께 보여주고, 추가 화면에서는 기본 AI 선택과 직접 만들기의 차이를 먼저 안내했습니다.',
 body:grid(fig('images/fluento-mobile/03-friends.png','친구 목록 · 정보와 대화 진입','mobile',300)+fig('images/fluento-mobile/05-add-method.png','추가 방식 · 두 경로 선택','mobile',300)+fig('images/fluento-mobile/07-default-friends.png','기본 AI · 역할과 성격 비교','mobile',300),'three')+
 fig('crops/fluento-mobile-friend-options.png','확대 · 기본 AI 선택과 직접 만들기를 구분한 안내','',228)+
 section('목록과 입력의 역할 분리','기본 AI는 역할·성격·추가 버튼을 세로 목록으로 보여줍니다. 직접 만들기는 다음 페이지의 입력 화면으로 나눠, 선택과 설정의 단계를 구분했습니다.')+
 note('모바일 UI 개선 디자인 · Figma 원본 프레임을 사용했습니다. 수록 범위는 친구 탐색·추가 방식·선택 화면의 설계입니다.')
},
{
 id:'fluento-mobile-custom',label:'01 / Fluento / 모바일 UI 개선 디자인',title:'캐릭터 설정은\n한 열의 입력 흐름으로.',
 lead:'PC의 프로필 이미지와 여러 입력 열을 모바일에서는 위에서 아래로 작성하는 한 열의 폼으로 정리했습니다.',
 body:`<div class="custom-layout">${fig('images/fluento-mobile/06-custom.png','전체 · 커스텀 AI 친구 디자인','mobile',640)}<div>${fig('crops/fluento-mobile-custom-fields.png','확대 · 이름·관계·성별 입력 영역','',326)}${section('입력 순서','프로필 이미지, 이름, 관계, 성별, 성격, 메모 순으로 배치하고 마지막에 생성 버튼을 두었습니다.')}${section('필수와 선택의 구분','필수 항목과 선택 사항을 글로 표시했습니다. 사용자가 각 항목의 역할을 읽고 작성하도록 구성한 디자인입니다.')}</div></div>`+
 note('전체 화면과 확대 이미지는 같은 Figma 프레임입니다. 원본 배치를 보존했으며 스크롤·고정 메뉴·가상 키보드 동작을 구현한 결과는 아닙니다.')
},
{
 id:'simus',label:'02 / SIM:US / 3D 도시 제작',title:'건물 배치보다 먼저,\n도시의 구역과 동선을.',
 lead:'SIM:US는 시민의 선택이 개인 성향과 도시 지표에 반영되는 시뮬레이션입니다. 저는 2인 팀에서 3D 에셋·도시 맵, 결과·로딩 UI, 운영 배포 인수와 업데이트를 맡았습니다.',
 body:flow('시민증 만들기','도시에서 상황 응답','개인·도시 결과 확인')+
 `<div class="map-process">${fig('images/simus-process/v1-neighborhood.png','V1 · 초기 시제품 / Unity 조감도','',185)}${fig('images/simus-process/v2-layout.png','V2 · 구역·동선을 정리한 배치도','',185)}</div>`+
 fig('images/simus-process/v2-unity.png','V2 · 배치도를 Unity 도시로 옮긴 제작 과정','',229)+
 grid(section('초기의 한계','도로와 건물을 배치한 로우폴리 동네는 구역의 특징이 약하고 도시 전체가 회색으로 보였습니다.')+section('제작 순서 변경','학교를 중심으로 상가·광장·공원·하천의 배치도를 먼저 만들고, 도로·보도·횡단보도로 보행 동선을 연결했습니다.'))+
 note('개인 작업: Blender 에셋 제작·Unity 맵 구성 / 팀원: 시스템 설계, 웹·Unity 연동, 백엔드·DB 설계')
},
{
 id:'simus-assets',label:'02 / SIM:US / 맵 적용과 에셋',title:'구역의 특징을\n건물과 소품으로 구체화.',
 lead:'최종 맵에서는 창문과 외관 표현을 보완하고 제작한 건물과 소품을 배치했습니다. 상황이 발생하는 장소를 연결해 웹 참여 흐름에 적용한 도시입니다.',
 body:fig('images/simus-city-v003-december.webp','V3 · 도시 전체 실행 장면 / 담당: 도시 맵 · 리포트를 접은 상태','',278)+
 grid(fig('images/simus-map/cafe.png','제작 미리보기 · 기존 상가의 카페 1층 외관','',205)+fig('images/simus-process/recycle-station.png','개인 제작물 · 지붕·가림막을 더한 분리수거장','',205))+
 grid(section('시설의 외관과 진입 공간','기존 상가를 활용해 카페와 식당의 1층 외관을 따로 제작했습니다. 시설의 용도가 읽히는 출입구와 주변 공간을 구성했습니다.')+section('기존 요소를 조합해 보완','기존 분리수거통에 지붕과 가림막을 추가해 분리수거장을 구성했습니다. 도시 안에서 쓰이는 시설 단위로 제작 범위를 확장했습니다.'))
},
{
 id:'simus-report',label:'02 / SIM:US / 결과 리포트 UI',title:'개인의 선택과 도시 결과를\n하나의 패널에서.',
 lead:'여러 카드에 흩어진 시민증·성향 그래프·응답 요약·최종 도시 스탯을 하나의 반투명 패널로 정리했습니다. 각 영역의 가로 폭을 맞추고 시민증 비율도 조정했습니다.',
 body:fig('images/simus-map/result-report.png','개인 담당 UI · 시민증과 성향 영역 / 테스트 데이터','',284)+
 `<div class="report-layout">${fig('images/simus-map/report-detail.png','담당 UI · 도시 지표 비교 / 테스트 데이터','',249)}${fig('images/simus-map/result-mobile.png','담당 UI · 모바일 결과 영역','mobile',249)}</div>`+
 grid(section('결과를 읽는 순서','개인의 성향과 응답 요약 다음에 도시의 처음·최종 스탯과 변화량을 배치했습니다. 좁은 화면에서는 지표를 세로로 이어 보여줍니다.')+section('도시를 함께 탐색하기','패널 하단 화살표로 리포트를 접고 다시 열 수 있게 했습니다. 패널 바깥을 드래그하면 해당 회차의 최종 도시를 둘러볼 수 있습니다.'))
},
{
 id:'simus-states',label:'02 / SIM:US / 로딩·오류·통계 UI',title:'기다리는 중에도,\n다시 시도할 때도 안내를.',
 lead:'결과를 준비하는 상태와 불러오기에 실패한 상태를 나누고, 화면에서 현재 상태와 다음 행동을 알 수 있도록 안내했습니다.',
 body:grid(fig('images/simus-map/loading.jpg','개인 담당 UI · 결과 준비 중 예시 상태','',213)+fig('images/simus-map/result-error.jpg','개인 담당 UI · 오류와 재시도 예시 상태','',213))+
 grid(fig('crops/simus-loading.png','확대 · 결과 리포트 준비 안내','',149)+fig('crops/simus-error.png','확대 · 실패 설명과 다시 시도 버튼','',149))+
 grid(section('준비 중에는 현재 상태를','결과를 불러오는 동안 리포트 준비 안내를 표시합니다. 데이터가 없는 화면과 준비 중인 상태를 구분해 보여줍니다.')+section('오류에는 복구 행동을','불러오기 실패 설명과 다시 시도 버튼을 같은 안내 안에 배치했습니다. 사용자가 다음에 할 수 있는 행동을 함께 보여줍니다.'))+
 section('학과별 통계의 탐색 순서','학과별 통계도 같은 패널 안에서 보도록 정리했습니다. 도시 스탯별 학과 순위를 먼저 확인한 뒤 원하는 학과의 상세 통계로 들어가는 흐름을 구성했습니다.')
},
{
 id:'simus-deployment',label:'02 / SIM:US / 배포 인수·업데이트',title:'기존 운영 환경을 이어받아\n웹 컨테이너를 업데이트.',
 lead:'기존 AWS EC2 운영 환경을 인수해 팀에서 개발한 버전을 반영했습니다. 데이터베이스와 진행 중인 회차는 유지하고 운영 웹 컨테이너를 새 이미지로 교체했습니다.',
 body:`<div class="deployment"><p class="eyebrow">운영 업데이트 흐름</p>${flow('GitHub Actions\n배포 이미지 빌드','AWS EC2\nDocker Compose','웹 컨테이너\n새 이미지로 교체')}<div class="preserve">기존 데이터베이스 · 진행 중인 회차 유지</div></div>`+
 section('상황 · 사이트는 응답하지만 SSH 접속이 실패','PuTTY에서 “Network error: Connection timed out”이 발생했습니다. 운영 사이트는 응답하고 있었지만 서버 접속이 막혀 새 이미지를 적용할 수 없었습니다.')+
 section('조치 · 접속 설정 확인 후 배포 재개','현재 공인 IP와 EC2 보안 그룹의 SSH 허용 설정을 확인했습니다. 접속을 복구한 뒤 컨테이너 업데이트를 이어갔습니다.')+
 `<div class="verification"><h3>배포 후 확인한 범위</h3>${p('2026.12.07 배포에서 Codex를 활용해 참여 화면, 발표용 테스트 화면, 관리자 화면과 상태 API의 HTTPS 응답을 확인했습니다. Unity WebGL 파일 7개도 검증했습니다.')}<p class="small">확인 범위는 화면·API 응답과 파일 검증입니다. 전체 기능·부하·보안 검증과는 구분합니다.</p></div>`+
 note('개인 담당: 기존 운영 환경에서 배포를 이어받아 웹 컨테이너를 업데이트하고, 배포 후 화면 응답과 파일을 확인했습니다.')
},
{
 id:'hobbist',label:'03 / Hobbist / 개인 모바일 앱',title:'나의 전시 공간에서\n작품 등록까지 이어지도록.',
 lead:'Hobbist는 취미 아티스트가 갤러리를 만들고 작품을 전시하며 관람객과 소통하는 앱입니다. Flutter·Dart로 제작한 개인 프로젝트입니다.',
 body:flow('갤러리 만들기','작품 정보 입력','작품 관리')+
 grid(fig('images/hobbist/gallery.jpg','Android 시연 · 빈 갤러리','mobile',356)+fig('images/hobbist/create-gallery.jpg','Android 시연 · 갤러리 생성','mobile',356)+fig('images/hobbist/upload.jpg','Android 시연 · 작품 등록','mobile',356),'three')+
 grid(section('빈 상태에서 생성으로','갤러리가 없을 때 새로 만드는 진입점을 보여줍니다. 제목·설명·커버와 공개 여부를 입력하고, 작품 사진과 정보를 등록하는 흐름을 구성했습니다.')+section('입력과 요청 상태 관리','Flutter 입력 위젯과 이미지 선택·미리보기를 연결했습니다. Provider로 요청 중 상태와 목록을 관리하고 페이지 단위 추가 로딩을 구성했습니다.'))+
 note('AI 개발 도구를 코드 생성 과정에 활용했습니다. 화면 속 입력값과 작품 이미지는 앱 기능을 설명하는 시연용 자료입니다.')
},
{
 id:'hobbist-contact',label:'03 / Hobbist / 작품 관리·대화',title:'작품을 살펴본 뒤\n작가에게 이야기하는 흐름.',
 lead:'등록한 작품의 공개 상태를 관리하고, 관람객은 작품 정보를 읽은 뒤 작가에게 문의할 수 있도록 구성했습니다.',
 body:grid(fig('images/hobbist/manage-artwork.jpg','Android 시연 · 작품 관리','mobile',366)+fig('images/hobbist/artwork-detail.jpg','Android 시연 · 작품 상세','mobile',366)+fig('images/hobbist/chat.jpg','Android 시연 · 대화·협상 진입','mobile',366),'three')+
 grid(section('상세에서 문의로','작품 이미지·제목·제작 연도·설명을 보여주고 작가 문의로 이어지는 진입점을 배치했습니다. 대화에는 메시지 입력과 가격 협상 메뉴를 구성했습니다.')+section('메시지와 요청 상태','Provider로 대화 기록과 메시지를 관리하고 Socket.IO 수신 내용을 반영하는 구조입니다. 가격 제안 목록과 요청 상태도 별도로 관리했습니다.'))+
 `<div class="verification"><h3>시연으로 보여주는 범위</h3>${p('수록 이미지는 갤러리·작품 등록과 관리, 작품 상세, 대화와 가격 협상 진입 UI입니다. 주문·결제 관련 구현은 실제 결제 운영이나 스토어 출시 성과와 구분합니다.')}</div>`
},
{
 id:'reflection',label:'결과와 회고',title:'무엇을 만들었는지에서,\n어떻게 만들 것인지로.',
 lead:'SIM:US를 진행하며 공간을 구성하는 순서와 결과 정보를 읽는 순서가 작업의 기준이 되었습니다.',
 body:`<div class="reflection"><span class="large-num">01</span>${section('개별 건물보다 도시의 구조를 먼저',projects[1].retrospective.paragraphs[0])}<span class="large-num">02</span>${section('실제 화면 크기로 더 일찍 점검하기',projects[1].retrospective.paragraphs[1])}</div>`+
 `<div class="verification"><h3>팀이 함께 확인한 서비스 흐름</h3>${p('시민증 등록부터 캐릭터 추적, 상황 응답, 회차 종료 후 결과 리포트 확인까지 연결했습니다. 저는 도시 맵·에셋과 결과·로딩 UI, 운영 배포 업데이트를 담당했습니다.')}<div class="metrics"><div><b>30개</b><span>상황의 화면 표시 확인</span></div><div><b>91개</b><span>선택지의 화면 표시 확인</span></div></div><p class="small">팀 검증 결과 · 로컬 API와 Chrome에서 각각 30개 상황의 첫 번째 선택지를 제출해 결과를 확인했습니다. 91개 선택지 전체 제출 검사는 아닙니다.</p></div>`
},
{
 id:'contact',label:'연락처',title:'',className:'contact-page',
 body:`<p class="eyebrow">프론트엔드 개발자</p><h1>${name()}</h1><h2>복잡한 정보를 정리하고,<br>사용 흐름을 구현합니다.</h2>${p(profile.introduction)}<div class="contact-list"><a href="${esc(profile.links.github)}"><span>GitHub</span><strong>2024136008-dotcom</strong><b>↗</b></a><a href="mailto:${esc(profile.links.email)}"><span>이메일</span><strong>${esc(profile.links.email)}</strong><b>↗</b></a></div><nav class="reading-links"><a href="#fluento">Fluento <span>04쪽 ↗</span></a><a href="#simus">SIM:US <span>09쪽 ↗</span></a><a href="#hobbist">Hobbist <span>14쪽 ↗</span></a><a href="#projects">프로젝트 요약 <span>03쪽 ↗</span></a></nav><p class="contact-closing">화면 디자인과 구현부터<br>도시 제작과 운영 업데이트까지의 작업을 담았습니다.</p>`
}
];

export function renderDocument(){
return `<!doctype html><html lang="ko"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>손민경 · 프론트엔드 개발자</title><link rel="stylesheet" href="styles.css"></head><body><main>${pages.map((page,i)=>`<article class="page ${page.className||''}" id="${page.id}"><header class="running-header"><a href="#intro">${name()}</a><span>${esc(page.label)}</span></header><div class="page-content">${page.title?`<div class="page-heading"><p class="eyebrow">${esc(page.label)}</p><h2>${esc(page.title).replaceAll('\n','<br>')}</h2>${page.lead?`<p class="lead">${esc(page.lead)}</p>`:''}</div>`:''}${page.body}</div><footer class="running-footer"><span>손민경 · 프론트엔드 개발자</span><span>${String(i+1).padStart(2,'0')} / ${String(pages.length).padStart(2,'0')}</span></footer></article>`).join('')}</main></body></html>`;
}
