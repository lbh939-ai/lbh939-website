/**
 * 구조화 데이터(JSON-LD) — 검색엔진과 AI 검색이 이 사이트의 "사람·사이트·앱"을 같은 대상으로
 * 묶어 읽게 하는 부분. 화면 문구는 바꾸지 않고, 페이지에 이미 보이는 사실만 넣는다.
 *
 * 값의 출처 (하드코딩 금지):
 * - SNS 주소: app/projects.ts 의 SOCIALS
 * - 스토어 주소: app/download/targets.ts 의 TARGETS
 */

import { SOCIALS } from "@/app/projects";
import { TARGETS } from "@/app/download/targets";

const SITE_URL = "https://lbh939.com";
const SITE_NAME = "lbh939";
/** 검색 결과에 보이는 사이트 이름 (= og:site_name). 실명·아이디 대신 스튜디오 이름. */
const STUDIO_NAME = "강하스튜디오";
/** 스토어 개발자명 = App Store 등록명(BYEONGHA LIM). 표기가 갈리지 않게 한 번만 적는다. */
const PERSON_NAME = "임병하";
const GITHUB_URL = "https://github.com/lbh939-ai";

type JsonLd = Record<string, unknown>;

/** SNS 주소 목록 (projects.ts 순서 유지). */
export function socialUrls(): string[] {
  return SOCIALS.map((s) => s.href);
}

/** 1인 개발자 본인. alternateName 으로 사이트·SNS 표기(lbh939, bbing_he)를 한 사람으로 묶는다. */
export function person(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PERSON_NAME,
    alternateName: [SITE_NAME, "bbing_he"],
    url: SITE_URL,
    jobTitle: "1인 개발자",
    sameAs: [...socialUrls(), GITHUB_URL],
  };
}

/** 사이트 자체. */
export function website(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: STUDIO_NAME,
    alternateName: "GANGHA STUDIO",
    url: SITE_URL,
    inLanguage: "ko-KR",
    author: { "@type": "Person", name: PERSON_NAME },
  };
}

/**
 * 앱 소개 (퀀트뷰·러닝뷰).
 * @param category schema.org applicationCategory. 예: "FinanceApplication", "HealthApplication"
 * @param slug app/download/targets.ts 의 키 ("quantview" | "runningview")
 */
export function softwareApplication({
  name,
  description,
  category,
  icon,
  screenshot,
  slug,
}: {
  name: string;
  description: string;
  category: string;
  icon: string;
  screenshot: string;
  slug: keyof typeof TARGETS;
}): JsonLd {
  const target = TARGETS[slug];
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name,
    description,
    applicationCategory: category,
    operatingSystem: "iOS, Android",
    url: `${SITE_URL}${slug === "quantview" ? "/quantapp" : "/running-view"}`,
    offers: { "@type": "Offer", price: "0", priceCurrency: "KRW" },
    author: { "@type": "Person", name: PERSON_NAME },
    sameAs: [target.ios, target.android],
    installUrl: [target.ios, target.android],
    image: `${SITE_URL}${icon}`,
    screenshot: `${SITE_URL}${screenshot}`,
  };
}

/**
 * 스토어 밖에서 바로 쓰는 웹 서비스 소개 (포고뷰).
 * 앱이 아니라 브라우저에서 열리므로 WebApplication 으로 적고, 설치가 없다는 점을 함께 적는다.
 */
export function webApplication({
  name,
  description,
  url,
  category = "EntertainmentApplication",
  icon,
  screenshot,
}: {
  name: string;
  description: string;
  /** 서비스 주소. 예: "https://pogo.lbh939.com" */
  url: string;
  category?: string;
  icon: string;
  screenshot: string;
}): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name,
    description,
    applicationCategory: category,
    operatingSystem: "Web",
    browserRequirements: "설치 없이 웹 브라우저에서 실행됩니다.",
    inLanguage: "ko-KR",
    url,
    offers: { "@type": "Offer", price: "0", priceCurrency: "KRW" },
    author: { "@type": "Person", name: PERSON_NAME },
    image: `${SITE_URL}${icon}`,
    screenshot: `${SITE_URL}${screenshot}`,
  };
}
