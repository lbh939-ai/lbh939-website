import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { OG_CONTENT_TYPE, OG_SIZE, renderAppOgImage } from "@/lib/ogImage";
import { APPS } from "../projects";

// 퀀트뷰 공유 카드 — 이 페이지를 카톡·인스타 DM 으로 보냈을 때 뜨는 그림.
export const runtime = "nodejs";
export const alt = "퀀트뷰 | 한국·미국 주식 AI 분석과 시장 지표";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

const APP = APPS.find((a) => a.href === "/quantapp")!;

export default async function OpengraphImage() {
  // 리터럴 경로로 읽어야 파일 트레이서가 이 아이콘만 번들에 포함한다.
  const iconData = await readFile(join(process.cwd(), "public/icons/quantview.png"));
  return renderAppOgImage({
    iconData,
    appName: APP.name,
    // 설명은 app/projects.ts 의 desc 그대로 (새 문구를 만들지 않는다).
    subtitle: APP.desc,
    // 사이트 강조색 --accent (#1B64DA) = 퀀트뷰 로고 파랑과 같은 계열.
    accent: "#1B64DA",
  });
}

// 정적 사이트(output: export)라 빌드 때 한 번 만든다.
export const dynamic = "force-static";
