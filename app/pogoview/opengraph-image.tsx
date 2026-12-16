import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { OG_CONTENT_TYPE, OG_SIZE, renderAppOgImage } from "@/lib/ogImage";
import { SERVICES } from "../projects";

// 포고뷰 공유 카드 — 이 페이지를 카톡·인스타 DM 으로 보냈을 때 뜨는 그림.
export const runtime = "nodejs";
export const alt = "포고뷰 | 포켓몬 GO 이벤트를 한국 시간으로";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

const SERVICE = SERVICES.find((s) => s.href === "/pogoview")!;

export default async function OpengraphImage() {
  // 리터럴 경로로 읽어야 파일 트레이서가 이 아이콘만 번들에 포함한다.
  const iconData = await readFile(join(process.cwd(), "public/icons/pogoview.png"));
  return renderAppOgImage({
    iconData,
    appName: SERVICE.name,
    subtitle: SERVICE.desc,
    // 사이트 강조색 --accent (#1B64DA).
    accent: "#1B64DA",
    footnote: "pogo.lbh939.com",
  });
}

// 정적 사이트(output: export)라 빌드 때 한 번 만든다.
export const dynamic = "force-static";
