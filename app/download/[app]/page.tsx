import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TARGETS } from "../targets";
import { StoreRedirect } from "../StoreRedirect";

// 일반 다운로드 라우트 — 기기별 스토어로 이동만 한다(색인 제외).
// 정적 사이트라 서버가 user-agent 를 볼 수 없어, 같은 분기(detectPlatform)를 브라우저에서 돌린다(StoreRedirect).
// 리치 미리보기(OG)가 필요한 앱은 전용 라우트를 둔다(예: app/download/quantview) — 정적 세그먼트가 우선한다.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(TARGETS).map((app) => ({ app }));
}

export default async function DownloadAppPage({
  params,
}: {
  params: Promise<{ app: string }>;
}) {
  const { app } = await params;
  const target = TARGETS[app];
  if (!target) notFound();
  return <StoreRedirect target={target} />;
}
