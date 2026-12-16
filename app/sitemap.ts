import type { MetadataRoute } from "next";

/**
 * Next.js 자동 sitemap 생성 방식 (= /sitemap.xml 경로 안 자동 응답).
 *
 * lastModified 는 빌드 시각이 아니라 "그 페이지 내용을 마지막으로 바꾼 날"을 쓴다.
 * (전에는 모든 URL 이 new Date() 라 배포할 때마다 전부 '오늘 바뀜'으로 보였고,
 *  크롤러 입장에서는 무엇이 실제로 바뀌었는지 알 수 없었다.)
 * 내용을 고치면 해당 상수를 그 날짜로 올린다.
 */
const CONTENT_UPDATED = new Date("2026-12-04"); // 홈·앱·봇·포고뷰·링크 (앱 현황 반영일)
const LEGAL_UPDATED = new Date("2026-11-20"); // 개인정보처리방침·이용약관·계정 삭제 안내

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://lbh939.com";
  return [
    { url: `${base}/`, lastModified: CONTENT_UPDATED, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/links`, lastModified: CONTENT_UPDATED, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/lab`, lastModified: CONTENT_UPDATED, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/quantapp`, lastModified: CONTENT_UPDATED, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/telegram-bot`, lastModified: CONTENT_UPDATED, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/kakao-bot`, lastModified: CONTENT_UPDATED, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/trump-bot`, lastModified: CONTENT_UPDATED, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/running-view`, lastModified: CONTENT_UPDATED, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/pogoview`, lastModified: CONTENT_UPDATED, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/privacy`, lastModified: LEGAL_UPDATED, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/terms`, lastModified: LEGAL_UPDATED, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/account-delete`, lastModified: LEGAL_UPDATED, changeFrequency: "yearly", priority: 0.3 },
  ];
}

// 정적 사이트(output: export)라 빌드 때 한 번 만든다.
export const dynamic = "force-static";
