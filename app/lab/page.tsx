import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { ProjectIcon } from "@/components/ProjectIcon";
import { APPS, SERVICES, KAKAO_CHANNEL, type Project } from "../projects";

const LAB_INSTAGRAM = "https://www.instagram.com/bbing_lab/";

export const metadata: Metadata = {
  title: { absolute: "삥랩 | 1인 앱 연구소" },
  description: "연구소장 1명, 실험체도 1명. 필요해서 만든 앱 러닝뷰·퀀트뷰·포고뷰를 한곳에 모았어요.",
  openGraph: {
    title: "삥랩 | 1인 앱 연구소",
    description: "필요해서 만든 앱 3개, 여기서 바로 받아 보세요.",
    type: "profile",
    locale: "ko_KR",
    url: "https://lbh939.com/lab",
    siteName: "lbh939",
  },
  alternates: { canonical: "https://lbh939.com/lab" },
};

/**
 * 인스타 @bbing_lab 프로필 링크 페이지 (= lbh939.com/lab).
 * 2026-12-16 병하가 고른 레퍼런스 두 개를 섞었다: 큰 그림 카드 + 아래 고정 버튼(리틀리 사다리),
 * 그림 바로 밑 진한 받기 버튼(리틀리 Ourday). 말투는 재미있게, 앱 문구는 projects.ts 의 사실만.
 * 만든 방법(기술·서버)은 쓰지 않는다.
 */
const [quantview, runningview] = APPS;
const [pogoview] = SERVICES;

const EXPERIMENTS: {
  app: Project;
  tint: string;
  hook: string;
  where: string;
  cta: string;
  href: string;
}[] = [
  {
    app: runningview,
    tint: "#1858d8",
    hook: "달리는 연구소장이 대회 일정이랑 기록 한 번에 보려고 만든 앱",
    where: "앱스토어 · 구글 플레이",
    cta: "🏃 러닝뷰 무료로 받기",
    href: runningview.download!,
  },
  {
    app: quantview,
    tint: "#e5484d",
    hook: "투자할 때 보던 분석과 지표, 이 앱 하나에 다 모았어요",
    where: "앱스토어 · 구글 플레이",
    cta: "📈 퀀트뷰 무료로 받기",
    href: quantview.download!,
  },
  {
    app: pogoview,
    tint: "#f5a524",
    hook: "포켓몬 GO 이벤트 마감, 한국 시간으로 하나도 안 놓치게",
    where: "설치 없이 웹에서",
    cta: "⚡ 포고뷰 바로 열기",
    href: pogoview.live!,
  },
];

export default function LabPage() {
  return (
    <main className="flex-1 bg-[var(--section-bg)] px-4 pt-12 pb-32">
      <div className="mx-auto max-w-[440px]">
        {/* ── 프로필 ── */}
        <header className="hero-in flex flex-col items-center text-center">
          <Image
            src="/lab/profile.jpg"
            alt="삥랩 프로필 사진"
            width={104}
            height={104}
            priority
            className="rounded-[34px] object-cover ring-1 ring-black/5 dark:ring-white/10"
          />
          <h1 className="mt-4 text-[22px] font-bold tracking-[-0.02em]">@bbing_lab</h1>
          <p className="mt-0.5 text-[15px] text-[var(--secondary)]">삥랩 | 1인 앱 연구소</p>
          <p className="mt-3 rounded-full bg-[var(--card-bg)] px-4 py-2 text-[14px] font-semibold shadow-[0_1px_2px_rgb(0_0_0/0.05)]">
            연구소장 1명, 실험체도 1명 🧪
          </p>
        </header>

        <h2 className="mt-10 px-1 text-[13px] font-semibold text-[var(--secondary)]">
          살아남은 실험들 · 필요해서 만든 앱 {EXPERIMENTS.length}개
        </h2>

        {EXPERIMENTS.map((e) => (
          <Experiment key={e.app.name} {...e} />
        ))}

        <hr className="my-8 border-t border-dashed border-[var(--card-border)]" />

        <ul className="space-y-3">
          <Row href={KAKAO_CHANNEL} thumb="💬" title="앱 쓰다 막히면 물어보세요" note="카카오톡 채널" />
          <Row href="/" thumb="🗂️" title="만든 것 전부 구경하기" note="lbh939.com" internal />
        </ul>

        <footer className="mt-10 flex justify-center">
          <Image
            src="/brand/gangha-studio.png"
            alt="GANGHA STUDIO"
            width={132}
            height={45}
            className="rounded-[12px] opacity-90"
          />
        </footer>
      </div>

      {/* ── 아래 고정 버튼 ── */}
      <div className="fixed inset-x-0 bottom-0 px-4 pt-3 pb-[max(14px,env(safe-area-inset-bottom))] bg-gradient-to-t from-[var(--section-bg)] from-60% to-transparent">
        <a
          href={LAB_INSTAGRAM}
          className="mx-auto flex min-h-14 max-w-[440px] items-center justify-center rounded-[18px] bg-[var(--accent-fill)] text-[16px] font-bold text-white shadow-[0_8px_24px_-8px_rgb(24_88_216/0.6)] transition active:scale-[0.98]"
        >
          🧪 망한 실험까지 구경하기 · 실험 일지
        </a>
      </div>
    </main>
  );
}

/** 앱 하나 = 큰 그림 카드 (위: 색 바탕 + 실제 앱 화면, 아래: 한 줄 + 진한 받기 버튼). */
function Experiment({ app, tint, hook, where, cta, href }: (typeof EXPERIMENTS)[number]) {
  const shot = app.shotMobile ?? app.shot!;
  return (
    <article className="mt-3 overflow-hidden rounded-[26px] bg-[var(--card-bg)] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_10px_28px_-14px_rgb(0_0_0/0.18)]">
      <div
        className="relative h-[212px] overflow-hidden px-5 pt-5"
        style={{
          background: `linear-gradient(140deg, color-mix(in srgb, ${tint} 22%, var(--card-bg)), color-mix(in srgb, ${tint} 6%, var(--card-bg)))`,
        }}
      >
        <span className="inline-flex items-center gap-1 rounded-full bg-[var(--card-bg)]/85 px-2.5 py-1 text-[12px] font-semibold">
          🟢 생존 중 <span className="font-normal text-[var(--secondary)]">· {where}</span>
        </span>
        <div className="mt-3 flex items-center gap-2.5">
          <ProjectIcon name={app.name} icon={app.icon} size={36} />
          <h3 className="text-[24px] font-bold tracking-[-0.02em]">{app.name}</h3>
        </div>
        <p className="mt-2 max-w-[54%] text-[14px] font-medium leading-[1.45] [word-break:keep-all]">{hook}</p>
        {/* 실제 앱 화면: 폰 윗부분만 올라와 잘려 보이게 (DESIGN.md 앱 타일과 같은 방식). */}
        <div className="absolute right-5 -bottom-1 h-[176px] w-[124px] overflow-hidden rounded-t-[22px] border-[5px] border-b-0 border-[#16181d] bg-[#16181d] rotate-[4deg] origin-bottom shadow-[0_10px_24px_-10px_rgb(0_0_0/0.45)]">
          <Image src={shot} alt={`${app.name} 실제 화면`} fill sizes="124px" className="rounded-t-[17px] object-cover object-top" />
        </div>
      </div>
      <div className="p-4 pt-3.5">
        <p className="text-center text-[13px] text-[var(--secondary)]">{app.desc}</p>
        <a
          href={href}
          className="mt-3 flex min-h-12 items-center justify-center rounded-[14px] bg-[var(--foreground)] text-[16px] font-bold text-[var(--card-bg)] transition active:scale-[0.98]"
        >
          {cta}
        </a>
      </div>
    </article>
  );
}

/** 작은 그림 + 가운데 글자 목록 버튼. */
function Row({ href, thumb, title, note, internal }: { href: string; thumb: ReactNode; title: string; note: string; internal?: boolean }) {
  const inner = (
    <>
      <span className="flex size-12 shrink-0 items-center justify-center rounded-[14px] bg-[var(--section-bg)] text-[22px]">{thumb}</span>
      <span className="min-w-0 flex-1">
        <span className="block text-[16px] font-semibold">{title}</span>
        <span className="block text-[13px] text-[var(--secondary)]">{note}</span>
      </span>
      <ChevronRight size={18} className="shrink-0 text-[var(--tertiary)]" />
    </>
  );
  const cls =
    "flex min-h-[72px] items-center gap-3 rounded-[20px] bg-[var(--card-bg)] px-3 py-3 shadow-[0_1px_2px_rgb(0_0_0/0.04)] transition active:scale-[0.98]";
  return (
    <li>
      {internal ? (
        <Link href={href} className={cls}>
          {inner}
        </Link>
      ) : (
        <a href={href} className={cls}>
          {inner}
        </a>
      )}
    </li>
  );
}
