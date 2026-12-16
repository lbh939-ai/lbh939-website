import { OG_CONTENT_TYPE, OG_SIZE, renderHomeOgImage } from "@/lib/ogImage";

// 링크 공유 미리보기 (= 인스타 DM·카카오톡에서 보이는 카드). 홈과 같은 GANGHA STUDIO 카드를 쓴다.
export const runtime = "nodejs";
export const alt = "강하스튜디오 | 직접 쓰려고 만드는 1인 개발 스튜디오";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  return renderHomeOgImage();
}

// 정적 사이트(output: export)라 빌드 때 한 번 만든다.
export const dynamic = "force-static";
