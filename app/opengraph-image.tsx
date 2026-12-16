import { OG_CONTENT_TYPE, OG_SIZE, renderHomeOgImage } from "@/lib/ogImage";

// Next.js opengraph-image 파일 규칙 — 홈의 og:image / twitter:image 를 코드로 생성한다.
// 하위 라우트(/quantapp, /running-view, /links, /download/*)는 각자 카드가 있고,
// 봇 3종 페이지는 이 홈 카드를 그대로 쓴다.
export const runtime = "nodejs";
export const alt = "강하스튜디오 | 직접 쓰려고 만드는 1인 개발 스튜디오";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function OpengraphImage() {
  return renderHomeOgImage();
}

// 정적 사이트(output: export)라 빌드 때 한 번 만든다.
export const dynamic = "force-static";
