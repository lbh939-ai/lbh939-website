import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { OG_CONTENT_TYPE, OG_SIZE, renderAppOgImage } from "@/lib/ogImage";
import { APPS } from "../projects";

// 러닝뷰 공유 카드 — 이 페이지를 카톡·인스타 DM 으로 보냈을 때 뜨는 그림.
export const runtime = "nodejs";
export const alt = "러닝뷰 | 마라톤 일정, 실시간 응원, 크루 관리";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

const APP = APPS.find((a) => a.href === "/running-view")!;

export default async function OpengraphImage() {
  // 리터럴 경로로 읽어야 파일 트레이서가 이 아이콘만 번들에 포함한다.
  const iconData = await readFile(join(process.cwd(), "public/icons/runningview.png"));
  return renderAppOgImage({
    iconData,
    appName: APP.name,
    // 설명은 app/projects.ts 의 desc 그대로 (새 문구를 만들지 않는다).
    subtitle: APP.desc,
    // 러닝뷰 브랜드 초록 계열.
    accent: "#14A05C",
  });
}

// 정적 사이트(output: export)라 빌드 때 한 번 만든다.
export const dynamic = "force-static";
