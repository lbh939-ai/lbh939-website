import { OG_CONTENT_TYPE, OG_SIZE, renderTextOgImage } from "@/lib/ogImage";
import { BOTS } from "../projects";

// 카카오톡 봇 공유 카드.
export const runtime = "nodejs";
export const alt = "카카오톡 봇 | 단톡방에서 바로 답해주는 도우미";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

const BOT = BOTS.find((b) => b.href === "/kakao-bot")!;

export default async function OpengraphImage() {
  return renderTextOgImage({ title: BOT.name, subtitle: BOT.desc, tag: "lbh939 · 운영 중인 봇" });
}
