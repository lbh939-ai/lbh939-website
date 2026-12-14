import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Download,
  Brain,
  LayoutGrid,
  Gauge,
  Target,
  FolderHeart,
  BellRing,
  CalendarDays,
  TrendingUp,
  Send,
  ArrowRight,
  Calculator,
  MessagesSquare,
  ListChecks,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { buildPageMetadata } from "@/lib/pageMeta";
import { softwareApplication } from "@/lib/structuredData";
import { APPS } from "../projects";

export const metadata: Metadata = buildPageMetadata({
  title: "퀀트뷰 | 한국·미국 주식 AI 분석, 히트맵·공포지수",
  description:
    "AI 종합 분석, 증시 히트맵, 공포탐욕지수, 실적·경제 일정, 가격 알림까지. 한국·미국 주식 투자자를 위한 AI 분석 앱입니다. App Store와 Google Play에서 무료로 받으실 수 있습니다.",
  path: "/quantapp",
});

const APP_INFO = APPS.find((a) => a.href === "/quantapp")!;

// 실제 앱 화면 (= 2026-12 스토어에 올린 스크린샷에서 앱 화면만 잘라 낸 것, public/screenshots/quantapp/app-*).
const SCREENSHOTS: { src: string; alt: string; width: number; height: number }[] = [
  { src: "/screenshots/quantapp/app-01.jpg", alt: "퀀트뷰 시장 화면: S&P 500 섹터 히트맵과 주요 지수", width: 838, height: 1594 },
  { src: "/screenshots/quantapp/app-02.jpg", alt: "퀀트뷰 AI 종합 분석 화면: 사는 자리 판정과 목표가·손절가", width: 838, height: 1594 },
  { src: "/screenshots/quantapp/app-05.jpg", alt: "퀀트뷰 시장 지표 화면: 미국·한국·암호화폐 공포탐욕지수", width: 838, height: 1594 },
  { src: "/screenshots/quantapp/app-08.jpg", alt: "퀀트뷰 일정 화면: CPI·고용 같은 경제지표 일정", width: 838, height: 1594 },
  { src: "/screenshots/quantapp/app-04.jpg", alt: "퀀트뷰 가격 알림 화면: 목표 가격을 걸어 두는 창", width: 708, height: 1594 },
  { src: "/screenshots/quantapp/app-03.jpg", alt: "퀀트뷰 소원나무 광장 화면: 캐릭터들이 모여 소원을 비는 광장", width: 838, height: 1391 },
  { src: "/screenshots/quantapp/app-06.jpg", alt: "퀀트뷰 종목 화면: 폴더로 정리한 관심종목 목록", width: 838, height: 1594 },
];

// 한눈에 보는 스펙 (스토어 표기·코드에서 확인한 사실만).
const SPECS = [
  { label: "플랫폼", value: "iOS · Android" },
  { label: "가격", value: "무료 · 광고 포함" },
  { label: "AI 분석", value: "광고 1회 시청 시 1회" },
  { label: "언어", value: "한국어" },
];

// 핵심 기능 (= 스토어 소개 글과 같은, 실제로 동작하는 기능만).
type Feature = { icon: LucideIcon; title: string; desc: string; wide?: boolean };

const FEATURES: Feature[] = [
  {
    icon: Brain,
    title: "AI 종합 분석",
    desc: "차트·보조지표·수급·뉴스·매크로를 한 번에 읽고, 목표가·손절가와 손익비, 조건별 행동 계획, 상승·하락 시나리오를 한 화면에 정리합니다. 포트폴리오에 담은 종목은 내 평단 기준 손익까지 함께 봅니다.",
    wide: true,
  },
  {
    icon: LayoutGrid,
    title: "증시 히트맵",
    desc: "코스피200·코스닥150·S&P 500·나스닥100·다우30을 섹터·업종별 등락 색으로 보여 줍니다. 미국 주간거래 시간에도 가격이 갱신됩니다.",
  },
  {
    icon: Gauge,
    title: "공포탐욕지수",
    desc: "미국·한국·암호화폐 시장 심리를 게이지 하나로. 주말에도 나스닥·유가·금과 기준금리·FOMC 일정을 확인합니다.",
  },
  {
    icon: TrendingUp,
    title: "섹터 로테이션",
    desc: "업종별 자금 흐름과 모멘텀으로 지금 어느 섹터가 앞서는지 봅니다.",
  },
  {
    icon: Target,
    title: "승률 분석",
    desc: "과거 비슷한 상황에서 올랐던 확률과 평균 수익률을 함께 보여 줍니다.",
  },
  {
    icon: FolderHeart,
    title: "관심종목 + 포트폴리오",
    desc: "관심종목을 폴더로 정리하고, 보유 종목의 평가금액·수익률·비중을 원화와 달러로 봅니다.",
  },
  {
    icon: CalendarDays,
    title: "실적·경제 일정",
    desc: "S&P 500 주요 기업의 실적발표와 CPI·고용·GDP·FOMC 일정을 한 달 달력으로 모았습니다.",
  },
  {
    icon: BellRing,
    title: "가격·급등락 알림",
    desc: "목표 가격에 닿으면 알려 주고, 장전·장후 넥스트레이드 가격에도 반응합니다. QQQ·VIX·KODEX 200 급등락도 알림으로 받습니다.",
  },
];

// 분석이 만들어지는 순서 (= 실제 구조: 지표 계산은 서버, 해석은 AI).
const STEPS = [
  {
    icon: Calculator,
    title: "숫자는 직접 계산합니다",
    desc: "목표가·손절가·손익비·상승 확률은 지표와 시계열에서 서버가 계산합니다. AI에게 숫자를 맡기지 않습니다.",
  },
  {
    icon: MessagesSquare,
    title: "AI는 해석만 합니다",
    desc: "계산된 숫자를 두고 차트·수급·뉴스·매크로를 읽어, 무슨 뜻인지 쉬운 말로 풀어 줍니다.",
  },
  {
    icon: ListChecks,
    title: "오늘 할 행동으로 나눠 줍니다",
    desc: "'사는 자리 / 기다리는 자리', 조건이 맞으면 추가매수 같은 식으로, 지금 할 일과 기다릴 일을 나눠 말합니다.",
  },
];

const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.lbh939.quantapp";
const APP_STORE_URL = "https://apps.apple.com/app/id6775523997";

function DownloadButtons({ size = "sm" }: { size?: "sm" | "lg" }) {
  const padding = size === "lg" ? "px-7 py-3.5" : "px-6 py-3";
  const iconSize = size === "lg" ? 20 : 18;
  const baseClass = `inline-flex items-center gap-2 ${padding} rounded-xl bg-[var(--accent-fill)] hover:bg-[var(--accent-fill-hover)] text-white font-semibold text-sm sm:text-base transition-colors`;
  return (
    <div className="flex flex-wrap gap-3">
      <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className={baseClass}>
        <Download size={iconSize} />
        Play Store에서 받기
      </a>
      <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className={baseClass}>
        <Download size={iconSize} />
        App Store에서 받기
      </a>
    </div>
  );
}

export default function QuantappPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        {/* 구조화 데이터: 이 앱이 무엇인지 기계가 읽는 형태로. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              softwareApplication({
                name: APP_INFO.name,
                description: APP_INFO.desc,
                category: "FinanceApplication",
                icon: APP_INFO.icon!,
                screenshot: APP_INFO.shot!,
                slug: "quantview",
              }),
            ),
          }}
        />

        {/* ── Hero ── */}
        <section className="px-4 pb-8 pt-10 sm:px-6 sm:pb-12 sm:pt-16 lg:px-12">
          <div className="mx-auto max-w-[1200px]">
            <Link
              href="/#apps"
              className="mb-8 inline-flex items-center gap-1 text-sm text-[var(--secondary)] transition-colors hover:text-[var(--foreground)]"
            >
              <ArrowLeft size={16} />
              메인으로
            </Link>

            <div className="mb-8 flex items-start gap-5">
              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-[var(--card-border)] sm:h-20 sm:w-20">
                <Image
                  src="/icons/quantview.png"
                  alt="퀀트뷰 앱 아이콘"
                  width={80}
                  height={80}
                  priority
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <h1 className="text-2xl font-bold tracking-tight sm:text-4xl">퀀트뷰</h1>
                  <span className="rounded-full bg-[var(--accent)]/10 px-2 py-0.5 text-xs font-medium text-[var(--accent)]">
                    출시
                  </span>
                </div>
                <p className="text-sm text-[var(--secondary)] sm:text-base">
                  한국·미국 주식 AI 분석 · 히트맵 · 가격 알림
                </p>
              </div>
            </div>

            <p className="mb-8 max-w-3xl text-base leading-relaxed text-[var(--secondary)] sm:text-lg">
              퀀트뷰는 한국·미국 주식을 함께 보는 투자자를 위한 AI 분석 앱입니다. 히트맵과 공포탐욕지수로 오늘 시장
              분위기를 먼저 보고, 궁금한 종목은 AI 종합 분석으로 목표가·손절가와 조건별 행동 계획까지 확인합니다.
            </p>

            <DownloadButtons />

            {/* 텔레그램 봇 연계 안내 (= 같은 분석 엔진 / 텔레그램에서도 이용 가능) */}
            <Link
              href="/telegram-bot"
              className="group mt-6 flex max-w-xl items-center gap-3 rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)] p-4 transition-colors hover:border-[var(--accent)]"
            >
              <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--accent)]/10 text-[var(--accent)]">
                <Send size={18} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-sm font-bold">텔레그램 봇으로도 이용 가능</div>
                <div className="text-xs leading-relaxed text-[var(--secondary)]">
                  퀀트뷰의 분석을 텔레그램에서도 받아보실 수 있습니다
                </div>
              </div>
              <ArrowRight
                size={16}
                className="shrink-0 text-[var(--secondary)] transition-all group-hover:translate-x-0.5 group-hover:text-[var(--accent)]"
              />
            </Link>

            {/* 한눈에 보는 스펙 */}
            <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-[var(--card-border)]/60 py-6 sm:grid-cols-4">
              {SPECS.map((s) => (
                <div key={s.label}>
                  <dt className="text-[13px] text-[var(--secondary)]">{s.label}</dt>
                  <dd className="mt-1 text-[15px] font-semibold sm:text-[16px]">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ── 핵심 기능 ── */}
        <section className="bg-[var(--section-bg)] px-4 py-12 sm:px-6 sm:py-16 lg:px-12">
          <div className="mx-auto max-w-[1200px]">
            <h2 className="mb-2 text-2xl font-bold sm:text-3xl">한 앱에서 다 보는 시장</h2>
            <p className="mb-10 text-sm text-[var(--secondary)] sm:text-base">
              시장을 보는 일부터 종목 분석, 알림까지 이어집니다.
            </p>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map((f) => {
                const Icon = f.icon;
                return (
                  <div
                    key={f.title}
                    className={`rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] p-5 sm:p-6 ${
                      f.wide ? "lg:col-span-2" : ""
                    }`}
                  >
                    <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent)]/10 text-[var(--accent)]">
                      <Icon size={20} />
                    </div>
                    <h3 className={`mb-2 font-bold ${f.wide ? "text-lg sm:text-xl" : "text-base sm:text-lg"}`}>
                      {f.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[var(--secondary)]">{f.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── 분석은 이렇게 ── */}
        <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-12">
          <div className="mx-auto max-w-[1200px]">
            <h2 className="mb-2 text-2xl font-bold sm:text-3xl">분석 한 장은 이렇게 나옵니다</h2>
            <p className="mb-10 max-w-2xl text-sm text-[var(--secondary)] sm:text-base">
              숫자는 틀리면 안 되고, 해석은 어려우면 안 됩니다. 그래서 둘을 나눠 맡겼습니다.
            </p>

            <ol className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {STEPS.map((s, i) => {
                const Icon = s.icon;
                return (
                  <li key={s.title} className="rounded-2xl bg-[var(--section-bg)] p-5 sm:p-6">
                    <div className="mb-4 flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--card-bg)] text-[var(--accent)]">
                        <Icon size={18} />
                      </span>
                      <span className="text-[13px] font-semibold tabular-nums text-[var(--tertiary)]">0{i + 1}</span>
                    </div>
                    <h3 className="mb-2 text-base font-bold sm:text-[17px]">{s.title}</h3>
                    <p className="text-sm leading-relaxed text-[var(--secondary)]">{s.desc}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* ── 실제 화면 ── */}
        <section className="bg-[var(--section-bg)] px-4 py-12 sm:px-6 sm:py-16 lg:px-12">
          <div className="mx-auto max-w-[1200px]">
            <h2 className="mb-2 text-2xl font-bold sm:text-3xl">미리보기</h2>
            <p className="mb-10 text-sm text-[var(--secondary)] sm:text-base">실제 앱 화면입니다.</p>

            <div className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:gap-4 sm:px-6 lg:-mx-12 lg:px-12">
              {SCREENSHOTS.map((shot, i) => (
                <div
                  key={shot.src}
                  className="aspect-[9/17] w-[60%] shrink-0 snap-start overflow-hidden rounded-[20px] border border-[var(--card-border)] bg-[var(--card-bg)] sm:w-[260px]"
                >
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    width={shot.width}
                    height={shot.height}
                    className="h-full w-full object-cover object-top"
                    priority={i < 2}
                    sizes="(min-width: 640px) 260px, 60vw"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 소원나무 광장 (= 이 앱에만 있는 성격. 어두운 띠로 한 번 끊어 준다) ── */}
        <section className="bg-[var(--section-bg)] px-4 pb-12 sm:px-6 sm:pb-16 lg:px-12">
          <div className="mx-auto max-w-[1200px]">
            <div className="rounded-[28px] bg-[var(--inverse-bg)] p-7 text-[var(--inverse-fg)] sm:p-10">
              <h2 className="text-2xl font-bold tracking-[-0.03em] sm:text-3xl">같이 기다리는 광장, 소원나무</h2>
              <p className="mt-4 max-w-3xl text-[15px] leading-[1.7] text-[var(--inverse-secondary)] sm:text-[17px]">
                지표와 알림만 있으면 앱이 너무 딱딱해서, 장이 열리기를 같이 기다리는 광장을 만들었습니다. 투자자 캐릭터를
                골라 들어가면 다른 사람들이 걷고 앉아 있고, 종목과 목표가를 걸어 소원을 빌 수 있습니다. 그 가격에 닿으면
                이뤄진 소원으로 바뀌고 알림이 옵니다. 장이 시작하고 마감할 때는 다 같이 기도하는 시간이 있습니다.
              </p>
              <ul className="mt-6 grid gap-3 text-[14px] leading-[1.6] text-[var(--inverse-secondary)] sm:grid-cols-3 sm:text-[15px]">
                <li className="rounded-xl bg-white/5 px-4 py-3">
                  실존 인물을 닮은 캐릭터 28명 중 하나로 광장에 들어갑니다.
                </li>
                <li className="rounded-xl bg-white/5 px-4 py-3">
                  자유 채팅은 두지 않았습니다. 욕설·연락처·리딩방 글은 걸러 냅니다.
                </li>
                <li className="rounded-xl bg-white/5 px-4 py-3">
                  신고와 차단이 있고, 신고가 쌓이면 자동으로 가려집니다.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* ── 사용 기술 ── */}
        <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-12">
          <div className="mx-auto max-w-[1200px]">
            <h2 className="mb-2 text-2xl font-bold sm:text-3xl">사용 기술</h2>
            <p className="mb-8 text-sm text-[var(--secondary)] sm:text-base">
              앱과 서버, 분석 파이프라인을 모두 직접 만듭니다.
            </p>
            <div className="flex flex-wrap gap-2">
              {["Flutter", "Dart", "Python FastAPI", "Claude"].map((label) => (
                <span
                  key={label}
                  className="inline-flex items-center rounded-full border border-[var(--card-border)] bg-[var(--section-bg)] px-3 py-1.5 text-xs font-medium text-[var(--secondary)] sm:text-sm"
                >
                  {label}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ── 다운로드 CTA ── */}
        <section className="bg-[var(--section-bg)] px-4 py-12 sm:px-6 sm:py-20 lg:px-12">
          <div className="mx-auto max-w-[1200px] text-center">
            <h2 className="mb-4 text-2xl font-bold sm:text-3xl">지금 다운로드</h2>
            <p className="mx-auto mb-8 max-w-xl text-sm text-[var(--secondary)] sm:text-base">
              Android · iOS에서 무료로 받으실 수 있습니다.{" "}
              <br className="hidden sm:block" />
              AI 분석은 광고 한 번 보면 누구나 쓸 수 있고, PRO·MAX 구독은 광고 없이 바로 봅니다.
            </p>
            <div className="flex justify-center">
              <DownloadButtons size="lg" />
            </div>
            <p className="mt-5 text-sm">
              <a
                href="https://dreamboat.kr/discover/quantview-stock-heatmap-fear-greed-index"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--accent)] underline-offset-4 hover:underline"
              >
                드림보트에 실린 퀀트뷰 소개 글 보기
              </a>
            </p>
            <p className="mx-auto mt-8 max-w-xl text-xs leading-relaxed text-[var(--secondary)]">
              퀀트뷰의 모든 정보와 AI 분석은 투자 참고용이며 투자 권유나 매매 신호가 아닙니다. 투자 판단과 책임은 본인에게
              있습니다.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
