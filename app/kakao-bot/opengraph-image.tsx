import { OG_CONTENT_TYPE, OG_SIZE, renderTextOgImage } from "@/lib/ogImage";
import { BOTS } from "../projects";

// 카카오톡 봇 공유 카드.
export const runtime = "nodejs";
export const alt = "카카오톡 봇 | 단톡방에서 바로 답해주는 도우미";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

const BOT = BOTS.find((b) => b.href === "/kakao-bot")!;

export default async function OpengraphImage() {
  return renderTextOgImage({ title: BOT.name, subtitle: BOT.desc });
}

// 정적 사이트(output: export)라 빌드 때 한 번 만든다.
export const dynamic = "force-static";
