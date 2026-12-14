import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Download,
  CalendarDays,
  MapPinned,
  BellRing,
  Gauge,
  Medal,
  UsersRound,
  FlaskConical,
  Footprints,
  Flag,
  Radio,
  Timer,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { buildPageMetadata } from "@/lib/pageMeta";
import { softwareApplication } from "@/lib/structuredData";
import { APPS } from "../projects";

export const metadata: Metadata = buildPageMetadata({
  title: "러닝뷰 | 마라톤 일정 · 실시간 응원 · 크루 관리",
  description:
    "전국 마라톤 대회 일정, 배번 하나로 시작하는 실시간 대회 응원, 구간별 페이스 계획, 기록증 인식과 뱃지, 크루 관리, 러닝 연구소까지 한 앱에 담은 러닝 앱. App Store와 Google Play에서 받아보세요.",
  path: "/running-view",
});

const APP_INFO = APPS.find((a) => a.href === "/running-view")!;

// 한눈에 보는 스펙 (스토어 표기에서 확인한 사실만).
const SPECS = [
  { label: "플랫폼", value: "iOS · Android" },
  { label: "가격", value: "무료 · 광고 포함" },
  { label: "쓰는 곳", value: "마라톤 · 러닝 크루" },
  { label: "언어", value: "한국어" },
];

// 주요 기능 (= 스토어 소개 글·업데이트 안내와 같은, 실제로 동작하는 기능만).
type Feature = { icon: LucideIcon; title: string; desc: string; wide?: boolean };

const FEATURES: Feature[] = [
  {
    icon: MapPinned,
    title: "실시간 대회 응원",
    desc: "배번만 등록하면 가족·친구가 링크 하나로 계측 기록으로 계산한 추정 위치와 구간 기록을 실시간으로 봅니다. 주자마다 사진·이름·지금 페이스가 담긴 카드가 뜨고, 여러 명이 몰려 달리면 함께 달리는 무리로 묶어 보여 줍니다.",
    wide: true,
  },
  {
    icon: BellRing,
    title: "응원 알림",
    desc: "결승 직전에 '곧 도착' 알림이 옵니다. 출발·하프 통과, 내가 고른 응원 지점에 다가올 때도 알려 줘서 결승선에서 헤매지 않습니다.",
  },
  {
    icon: CalendarDays,
    title: "마라톤 대회 일정",
    desc: "전국 대회를 대표 그림과 D-Day로 한눈에 보고, 거리·지역·기간으로 찾습니다. 주요 대회는 코스와 출발·급수 안내까지 봅니다.",
  },
  {
    icon: Gauge,
    title: "구간별 페이스 계획",
    desc: "목표 기록을 넣으면 대회 코스의 오르막·내리막을 반영해 5km마다 목표 페이스를 나눠 줍니다.",
  },
  {
    icon: Medal,
    title: "대회 기록 & 뱃지",
    desc: "기록증 사진을 올리면 대회명·기록·종목을 읽어 기록을 남깁니다. 기록에 따라 SUB-3, SINGLE 같은 뱃지가 붙습니다.",
  },
  {
    icon: UsersRound,
    title: "우리 크루",
    desc: "초대 코드로 크루원을 받고, 훈련 출석·인증 과제·크루 간 랭킹까지 함께 관리합니다. 운영진은 한 화면에서 크루를 봅니다.",
  },
  {
    icon: FlaskConical,
    title: "러닝 연구소",
    desc: "예상 기록·페이스·훈련 페이스 산출기, 거리·시간·페이스 환산기, 나이별 기록 환산, 용어사전, 레이스 전략표를 모았습니다.",
  },
  {
    icon: Footprints,
    title: "러닝화 체계도",
    desc: "회사별·용도별(레이싱·템포·데일리·쿠션·안정화·트레일)로 지금 나오는 러닝화를 한눈에 봅니다. 전국 러너들과 후기와 정보를 나누는 커뮤니티도 있습니다.",
  },
];

// 대회 당일의 세 장면 (= 응원 기능이 실제로 하는 일).
const RACE_DAY = [
  {
    icon: Flag,
    title: "출발 전",
    desc: "응원 지도에서 코스와 기록 지점, 응원 지점을 미리 봅니다. 응원하러 가는 사람은 어디서 기다릴지 정해 둘 수 있습니다.",
  },
  {
    icon: Radio,
    title: "달리는 동안",
    desc: "등록한 배번의 위치와 구간 기록이 실시간으로 올라옵니다. 응원 목록은 목표 기록이 빠른 주자부터 보여 줍니다.",
  },
  {
    icon: Timer,
    title: "결승 직전",
    desc: "'곧 도착' 알림이 와서, 결승선에서 미리 기다릴 수 있습니다. 끝난 대회도 주자 기록에서 다시 볼 수 있습니다.",
  },
];

// 사용 기술 (= 실제 사용 중인 것).
const TECH_STACK = ["Flutter", "Dart", "Python FastAPI", "SQLite", "Claude"];

// 스토어 링크 (= 실제 출시 / 깃허브 코드에서 확인한 패키지·ID 기반).
//   Play 패키지: com.lbh939.runningview (android/app/build.gradle.kts applicationId)
//   App Store ID: 6784309240
const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.lbh939.runningview";
// 한국 스토어 전용 앱이라 국가 코드(/kr/)를 고정해야 해외 IP 에서 404 가 나지 않는다.
const APP_STORE_URL = "https://apps.apple.com/kr/app/id6784309240";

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

export default function RunningViewPage() {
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
                category: "HealthApplication",
                icon: APP_INFO.icon!,
                screenshot: APP_INFO.shot!,
                slug: "runningview",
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
                  src="/icons/runningview.png"
                  alt="러닝뷰 앱 아이콘"
                  width={80}
                  height={80}
                  priority
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <h1 className="text-2xl font-bold tracking-tight sm:text-4xl">러닝뷰</h1>
                  <span className="rounded-full bg-[var(--accent)]/10 px-2 py-0.5 text-xs font-medium text-[var(--accent)]">
                    출시
                  </span>
                </div>
                <p className="text-sm text-[var(--secondary)] sm:text-base">마라톤 일정 · 실시간 응원 · 크루 관리</p>
              </div>
            </div>

            <p className="mb-8 max-w-3xl text-base leading-relaxed text-[var(--secondary)] sm:text-lg">
              러닝뷰는 마라톤 대회 일정, 실시간 대회 응원, 구간별 페이스 계획, 기록 인증, 크루 관리, 러닝 연구소를 한 앱에
              담은 러닝 앱입니다. 대회 날 가족과 친구가 내 위치를 보며 응원할 수 있고, 끝나면 기록증 한 장으로 기록이
              정리됩니다.
            </p>

            <DownloadButtons />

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

        {/* ── 이 앱을 만든 이유 ── */}
        <section className="bg-[var(--section-bg)] px-4 py-12 sm:px-6 sm:py-16 lg:px-12">
          <div className="mx-auto max-w-[1200px]">
            <h2 className="mb-6 text-2xl font-bold sm:text-3xl">이 앱을 만든 이유</h2>
            <div className="max-w-3xl space-y-4">
              <p className="text-base leading-relaxed text-[var(--secondary)] sm:text-lg">
                마라톤 일정, 러닝 기록, 코칭 정보를 여러 앱과 사이트로 찾아다니지 않고 한 앱에서 정리해 보고 싶어서
                시작했습니다. 직접 달리는 1인 개발자가 실제로 쓸 만한 러닝 도구를 만들어 보는 프로젝트입니다.
              </p>
              <p className="text-base leading-relaxed text-[var(--secondary)] sm:text-lg">
                크루를 꾸려 대회에 나가다 보니, 준비하는 사람과 응원하는 사람이 서로 다른 정보를 보고 있었습니다. 그래서
                배번 하나만 등록하면 가족과 크루원이 같은 화면에서 내 레이스를 함께 볼 수 있게 만들었습니다.
              </p>
            </div>
          </div>
        </section>

        {/* ── 주요 기능 ── */}
        <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-12">
          <div className="mx-auto max-w-[1200px]">
            <h2 className="mb-2 text-2xl font-bold sm:text-3xl">주요 기능</h2>
            <p className="mb-10 text-sm text-[var(--secondary)] sm:text-base">러닝뷰가 해 주는 일입니다.</p>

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

        {/* ── 대회 당일 ── */}
        <section className="bg-[var(--section-bg)] px-4 py-12 sm:px-6 sm:py-16 lg:px-12">
          <div className="mx-auto max-w-[1200px]">
            <h2 className="mb-2 text-2xl font-bold sm:text-3xl">대회 날, 세 장면</h2>
            <p className="mb-10 max-w-2xl text-sm text-[var(--secondary)] sm:text-base">
              준비하는 사람과 응원하는 사람이 같은 화면을 봅니다.
            </p>

            <ol className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {RACE_DAY.map((r, i) => {
                const Icon = r.icon;
                return (
                  <li key={r.title} className="rounded-2xl bg-[var(--card-bg)] p-5 sm:p-6">
                    <div className="mb-4 flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent)]/10 text-[var(--accent)]">
                        <Icon size={18} />
                      </span>
                      <span className="text-[13px] font-semibold tabular-nums text-[var(--tertiary)]">0{i + 1}</span>
                    </div>
                    <h3 className="mb-2 text-base font-bold sm:text-[17px]">{r.title}</h3>
                    <p className="text-sm leading-relaxed text-[var(--secondary)]">{r.desc}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* ── 사용 기술 ── */}
        <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-12">
          <div className="mx-auto max-w-[1200px]">
            <h2 className="mb-2 text-2xl font-bold sm:text-3xl">사용 기술</h2>
            <p className="mb-8 text-sm text-[var(--secondary)] sm:text-base">이 앱을 만든 핵심 기술입니다.</p>

            <div className="flex flex-wrap gap-2">
              {TECH_STACK.map((label) => (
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
              App Store와 Google Play에서 무료로 받아보실 수 있습니다.
            </p>
            <div className="flex justify-center">
              <DownloadButtons size="lg" />
            </div>
            <p className="mt-5 text-sm">
              <a
                href="https://dreamboat.kr/discover/runningview-marathon-schedule-live-cheer"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--accent)] underline-offset-4 hover:underline"
              >
                드림보트에 실린 러닝뷰 소개 글 보기
              </a>
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
