/**
 * 메인 페이지(/)·인스타 링크 페이지(/links)·봇 상세 페이지가 함께 쓰는 프로젝트 목록 (단일 출처).
 * 문구는 사실만 적는다: 출시·운영 여부와 기능은 각 프로젝트 저장소에서 확인한 내용이다.
 * (퀀트뷰 v1.7.4 = 두 스토어 출시 · 러닝뷰 1.5.218 = 두 스토어 출시 · 포고뷰 = pogo.lbh939.com 운영 중, 2026-12-04 확인)
 * 러닝 기록·이용자 수는 쓰지 않는다 (PRODUCT.md "Brand Commitments").
 */

export type Project = {
  name: string;
  desc: string;
  /** 앱 아이콘 경로. 없으면 텔레그램 봇 아이콘(강조색 박스)으로 표시한다. */
  icon?: string;
  /** 사이트 안 상세 페이지. */
  href: string;
  /** /download/<slug> 스마트 링크 (= 기기에 맞는 스토어로 이동). */
  download?: string;
  /** 스토어 밖에서 바로 여는 주소 (웹 서비스). */
  live?: string;
  status: string;
  /** 실제 앱 화면 (public/shots, 원본 출처는 DESIGN.md "이미지 출처"). */
  shot?: string;
  /** 휴대폰 화면에서 보여 줄 세로 화면 (웹 서비스는 가로 화면이 작아 글씨가 안 보인다). */
  shotMobile?: string;
};

export const APPS: Project[] = [
  {
    name: "퀀트뷰",
    desc: "한국·미국 주식 AI 분석 · 히트맵 · 가격 알림",
    icon: "/icons/quantview.png",
    href: "/quantapp",
    download: "/download/quantview",
    status: "출시",
    shot: "/shots/quantview-indicators-v2.jpg",
  },
  {
    name: "러닝뷰",
    desc: "마라톤 일정 · 실시간 응원 · 크루 관리",
    icon: "/icons/runningview.png",
    href: "/running-view",
    download: "/download/runningview",
    status: "출시",
    shot: "/shots/runningview-lab-v2.jpg",
  },
];

/**
 * 앱 스토어 밖에서 직접 운영하는 웹 서비스.
 * 포고뷰 = 포켓몬 GO 공식 공지 16개 언어판을 매일 모아 한국 시간으로 정리하는 사이트 (pogo.lbh939.com).
 */
export const SERVICES: Project[] = [
  {
    name: "포고뷰",
    desc: "포켓몬 GO 이벤트를 한국 시간으로 정리하는 이벤트 다이어리",
    icon: "/icons/pogoview.png",
    href: "/pogoview",
    live: "https://pogo.lbh939.com",
    status: "운영 중",
    shot: "/shots/pogoview-calendar.jpg",
    shotMobile: "/shots/pogoview-mobile.jpg",
  },
];

export const BOTS: Project[] = [
  {
    name: "텔레그램 봇",
    desc: "퀀트뷰의 분석을 텔레그램에서 받는 봇",
    href: "/telegram-bot",
    status: "운영 중",
  },
  {
    name: "카카오톡 봇",
    desc: "단톡방에서 시세, 환율, 코인, 유튜브 요약을 답해주는 봇",
    icon: "/icons/kakaobot.png",
    href: "/kakao-bot",
    status: "운영 중",
  },
  {
    name: "트럼프봇",
    desc: "트럼프의 새 글을 한국어로 번역해 보내주는 봇",
    icon: "/icons/trumpbot.png",
    href: "/trump-bot",
    status: "운영 중",
  },
];

/** 화면에 나오는 모든 프로젝트 (선언문의 앱 아이콘 찾기 등). */
export const ALL_PROJECTS: Project[] = [...APPS, ...SERVICES, ...BOTS];

// 레인 보드 (홈의 고정 무대): 만든 것 6개가 레인 1~6 에 서고, 스크롤하면 차례로 불이 켜진다.
// "왜" 문장은 각 상세 페이지의 "만든 이유"에서 줄인 것이다. 순서 = 앱 → 웹 서비스 → 봇.
// 6개 고정 — 숫자 애니메이션(app/globals.css steps(6))과 첫 화면 트랙 레인 수가 이 길이에 맞춰져 있다.
const [quantview, runningview] = APPS;
const [pogoview] = SERVICES;
const [telegram, kakao, trump] = BOTS;
export const LANES: (Project & { why: string })[] = [
  { ...quantview, why: "투자하며 보던 분석과 지표를 한 앱에" },
  { ...runningview, why: "대회 일정과 기록을 한 앱에서 보려고" },
  { ...pogoview, why: "흩어진 이벤트 일정을 한 곳에서" },
  { ...telegram, why: "앱 없이 텔레그램에서 같은 분석을" },
  { ...kakao, why: "단톡방 시세 질문에 봇이 대신 답하게" },
  { ...trump, why: "트럼프 새 글을 바로 한국어로" },
];

// 그 밖에 혼자·크루·회사에서 쓰려고 만든 작은 도구들 (2026-12-16 병하 "만든 거 엄청 많은데 짤짤이들도 조금 언급").
// 깃허브 저장소에서 확인한 것만, 하는 일만 짧게. 링크는 없다(비공개). 만든 방법은 쓰지 않는다.
// 영화 예매(CGV) 봇은 일부러 뺀다 (~/.claude/instagram/voice.md "Off limits").
export const TOOLS: { name: string; desc: string }[] = [
  { name: "IPS 업무 도구", desc: "기술 교범 정리를 자동으로 돕는 회사 업무 도구" },
  { name: "러닝 크루 운영 도구", desc: "크루 지원서와 기록증을 운영진이 폰으로 함께 검토" },
  { name: "포켓몬 GO 대전 도우미", desc: "배틀 리그 화면을 읽고 대전을 도와주는 안드로이드 앱" },
  { name: "포켓몬 GO 배틀 계산기", desc: "어떤 포켓몬을 키울지 대전 결과를 미리 계산" },
  { name: "AI 가상 회사", desc: "AI 직원들이 목표를 나눠 맡아 일하는 실험" },
  { name: "유튜브 라이브 요약", desc: "챙겨 보는 라이브를 놓쳐도 요약으로 따라잡기" },
  { name: "AI 비서 대시보드", desc: "AI 비서가 하루 일을 정리해 보고하는 1인 회사 본부" },
];

// 지금 만들고 있는 것 (= 아직 공개 링크가 없어 글로만 보여준다).
export const LAB: { name: string; desc: string; status: string }[] = [
  {
    name: "토스증권 자동매매",
    desc: "토스증권과 연결해 지표에 따라 나눠 사는 자동매매 웹앱입니다.",
    status: "개발 중",
  },
  {
    name: "릴스 자동 편집",
    desc: "폰으로 찍은 영상과 사진을 인스타그램 릴스 형식으로 잘라 붙이고 자막까지 자동으로 편집해 주는 도구입니다. 협찬 가게, 러닝 크루 훈련, 대회 기록 릴스를 이 도구로 만들고 있습니다.",
    status: "개발 중",
  },
];

export const SOCIALS = [
  { label: "Instagram", handle: "@bbing_he", href: "https://www.instagram.com/bbing_he/" },
  { label: "삥랩 (앱 연구소)", handle: "@bbing_lab", href: "https://www.instagram.com/bbing_lab/" },
  { label: "러닝 계정", handle: "@run_bbing_he", href: "https://www.instagram.com/run_bbing_he/" },
  { label: "Threads", handle: "@bbing_he", href: "https://www.threads.com/@bbing_he" },
  { label: "TikTok", handle: "@bbing__he", href: "https://www.tiktok.com/@bbing__he" },
];

export const EMAIL = "lbh939@gmail.com";
export const KAKAO_CHANNEL = "https://pf.kakao.com/_CAIxbX";

// 연락 목적별 메일 (홈 연락 구역과 /links 가 같이 씀). 제목을 미리 채워 두면 받는 쪽에서 분류가 쉽다.
export const CONTACTS = [
  { label: "협업·협찬 문의", note: "릴스 협찬, 브랜드 협업", href: `mailto:${EMAIL}?subject=${encodeURIComponent("[협업 문의]")}` },
  { label: "개발 제안", note: "외주, 개발 협업", href: `mailto:${EMAIL}?subject=${encodeURIComponent("[개발 제안]")}` },
  { label: "앱 문의", note: "카카오톡 채널 @quantapp", href: KAKAO_CHANNEL },
];
