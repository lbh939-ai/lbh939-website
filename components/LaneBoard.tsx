import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { ChevronRight, Wrench } from "lucide-react";
import { LANES, TOOLS } from "@/app/projects";
import { ProjectIcon } from "./ProjectIcon";

/**
 * 레인 보드 (= 홈의 고정 무대, 사이트의 서명 동작).
 * 앱·서비스·봇 6개가 레인 1~6, 작은 도구들이 레인 7 에 서 있고, 스크롤하면 레인마다 파랑 트랙 불이
 * 왼쪽에서 오른쪽으로 켜지며 위의 "만든 것" 숫자가 0 → 6 + 작은 도구 수(지금 13)로 오른다.
 * 레인 7 이 켜지는 동안 숫자가 7 → 13 으로 빠르게 올라간다. 움직임은 app/globals.css "4 레인 보드".
 * 움직임을 줄인 사용자·스크롤 연동이 없는 브라우저는 처음부터 모두 켜진 모습을 본다.
 * 보드 아래 #tools 에 작은 도구 이름과 하는 일을 적는다(링크 없음, 비공개 도구).
 */

// 불이 켜지는 구간 = 고정된 동안(contain)의 8%~78%. 숫자는 steps(N) 이라 한 칸 = SPAN/N.
const START = 8;
const SPAN = 70;
const TOTAL = LANES.length + TOOLS.length;
const at = (step: number) => `${START + (SPAN * step) / TOTAL}%`;

export function LaneBoard() {
  return (
    <>
      <div className="board scrolly" style={{ "--scrolly-h": "300svh", "--n": TOTAL } as CSSProperties}>
        <div className="stage flex flex-col justify-center px-4 py-6 sm:px-6 sm:py-8">
          <div className="mx-auto w-full max-w-[880px]">
            <div className="flex items-end justify-between gap-4">
              <h2 className="text-[26px] font-bold leading-[1.1] tracking-[-0.035em] sm:text-[44px]">
                지금까지
                <br />
                만든 것<span className="sr-only"> {TOTAL}개</span>
              </h2>
              <p aria-hidden className="built-count font-display text-[72px] leading-[0.8] tabular-nums sm:text-[128px]" />
            </div>
            <ol className="on-track mt-5 border-y-[3px] border-[var(--line)] sm:mt-8">
              {LANES.map((item, i) => (
                <Lane key={item.name} n={i + 1} a={at(i)} b={at(i + 1)} href={item.href} name={item.name} why={item.why}>
                  <ProjectIcon name={item.name} icon={item.icon} size={40} />
                </Lane>
              ))}
              <Lane
                n={LANES.length + 1}
                a={at(LANES.length)}
                b={at(TOTAL)}
                href="#tools"
                name={`작은 도구 ${TOOLS.length}개`}
                why="업무·러닝 크루·게임·AI 실험까지"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-[22%] bg-[var(--line)] text-[var(--track)]">
                  <Wrench size={20} aria-hidden />
                </span>
              </Lane>
            </ol>
            <p className="board-after mt-4 text-[15px] text-[var(--secondary)] sm:mt-5 sm:text-[17px]">
              지금도 다음 레인을 칠하고 있어요.{" "}
              <Link href="#lab" className="inline-flex min-h-11 items-center font-semibold text-[var(--accent)] underline-offset-4 hover:underline">
                만드는 중인 것 보기
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* 레인 7 의 내용: 작은 도구들 (= 따로 공개하지 않아 이름과 하는 일만) */}
      <div id="tools" className="scroll-mt-13 px-4 pb-20 pt-4 sm:px-6 sm:pb-28">
        <div className="mx-auto max-w-[880px]">
          <h3 className="text-[24px] font-bold tracking-[-0.03em] sm:text-[30px]">작은 도구들</h3>
          <p className="mt-2 text-[16px] leading-[1.6] text-[var(--secondary)] sm:text-[17px]">
            혼자, 크루와, 회사에서 쓰려고 만든 것들이에요. 따로 공개하지 않아 이름만 적어 둡니다.
          </p>
          <ol className="mt-6 grid gap-x-8 sm:grid-cols-2">
            {TOOLS.map((t, i) => (
              <li key={t.name} className="flex gap-4 border-t border-white/15 py-4">
                <span aria-hidden className="font-display w-8 shrink-0 pt-0.5 text-[20px] leading-none text-[var(--accent)]">
                  {LANES.length + 1 + i}
                </span>
                <span>
                  <span className="block text-[17px] font-bold leading-snug">{t.name}</span>
                  <span className="mt-0.5 block text-[14px] leading-snug text-[var(--secondary)]">{t.desc}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </>
  );
}

function Lane({ n, a, b, href, name, why, children }: { n: number; a: string; b: string; href: string; name: string; why: string; children: ReactNode }) {
  return (
    <li className="lane-row border-[var(--line)] [&+&]:border-t-[3px]" style={{ "--a": a, "--b": b } as CSSProperties}>
      <Link href={href} className="group flex min-h-[56px] items-center gap-3 py-1.5 pl-2 pr-3 sm:min-h-[76px] sm:gap-5 sm:py-2.5 sm:pl-4 sm:pr-5">
        <span aria-hidden className="font-display w-7 shrink-0 text-center text-[26px] leading-none sm:w-10 sm:text-[34px]">
          {n}
        </span>
        {children}
        <span className="min-w-0 flex-1">
          <span className="block text-[17px] font-bold leading-tight sm:text-[20px]">{name}</span>
          <span className="mt-0.5 block truncate text-[13px] leading-snug text-[var(--on-track-2)] sm:text-[15px]">{why}</span>
        </span>
        <ChevronRight size={18} aria-hidden className="shrink-0 transition-transform group-hover:translate-x-0.5" />
      </Link>
    </li>
  );
}
