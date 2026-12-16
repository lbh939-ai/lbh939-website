import { OG_CONTENT_TYPE, OG_SIZE, renderTextOgImage } from "@/lib/ogImage";
import { BOTS } from "../projects";

// 트럼프봇 공유 카드.
export const runtime = "nodejs";
export const alt = "트럼프봇 | 트럼프의 새 글을 한국어로, 실시간으로";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

const BOT = BOTS.find((b) => b.href === "/trump-bot")!;

export default async function OpengraphImage() {
  return renderTextOgImage({ title: BOT.name, subtitle: BOT.desc });
}

// 정적 사이트(output: export)라 빌드 때 한 번 만든다.
export const dynamic = "force-static";
