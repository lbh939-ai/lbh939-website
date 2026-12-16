import { OG_CONTENT_TYPE, OG_SIZE, renderTextOgImage } from "@/lib/ogImage";
import { BOTS } from "../projects";

// 텔레그램 봇 공유 카드 — 아이콘 파일이 없어 글 카드로 만든다.
export const runtime = "nodejs";
export const alt = "텔레그램 봇 | 퀀트뷰의 분석을 텔레그램에서";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

const BOT = BOTS.find((b) => b.href === "/telegram-bot")!;

export default async function OpengraphImage() {
  // 설명은 app/projects.ts 의 desc 그대로 (새 문구를 만들지 않는다).
  return renderTextOgImage({ title: BOT.name, subtitle: BOT.desc });
}

// 정적 사이트(output: export)라 빌드 때 한 번 만든다.
export const dynamic = "force-static";
