import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  Clock,
  BookOpen,
  Swords,
  Share2,
  FlaskConical,
  Heart,
  Code2,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BrowserFrame } from "@/components/BrowserFrame";
import { buildPageMetadata } from "@/lib/pageMeta";
import { webApplication } from "@/lib/structuredData";
import { SERVICES } from "../projects";

export const metadata: Metadata = buildPageMetadata({
  title: "포고뷰 | 포켓몬 GO 이벤트를 한국 시간으로",
  description:
    "포켓몬 GO 공식 공지 16개 언어판을 매일 모아 한국 시간으로 정리한 이벤트 달력. 지역 한정 이벤트, 마감까지 남은 시간, 이벤트마다 지금 할 일을 한 화면에 보여 줍니다.",
  path: "/pogoview",
});

const SERVICE = SERVICES.find((s) => s.href === "/pogoview")!;

// 한눈에 보는 스펙 (= pogoview PRODUCT.md 에서 확인한 사실만).
const SPECS: { label: string; value: string }[] = [
  { label: "형태", value: "웹 · 설치 없음" },
  { label: "가격", value: "무료" },
  { label: "시간 기준", value: "한국 시간(KST)" },
  { label: "모으는 곳", value: "공식 공지 16개 언어판" },
];

// 주요 기능 (= 실제 화면에 있는 것).
const FEATURES = [
  {
    icon: CalendarDays,
    title: "이벤트 달력",
    desc: "레이드·커뮤니티 데이·리서치를 월 달력에 마스킹테이프처럼 붙여 보여 줍니다. 오늘과 마감은 형광펜으로 표시하고, PC는 펼침면·휴대폰은 날짜별 목록으로 나옵니다.",
  },
  {
    icon: Clock,
    title: "오늘",
    desc: "오늘 마감, 진행 중, 곧 시작을 나눠 보여 줍니다. 이벤트마다 “그래서 뭘 하면 좋은지”를 한 줄로 붙여 두어 고민할 것이 없습니다.",
  },
  {
    icon: BookOpen,
    title: "이벤트 상세",
    desc: "참여 방식과 보상, 현지 시각과 한국 시간, 남은 시간을 함께 정리합니다. 뉴욕·LA·호놀룰루로 옮겨 이벤트를 이어 하는 텔레포 창과 좌표 복사도 있습니다.",
  },
  {
    icon: Swords,
    title: "도감과 레이드 순위",
    desc: "포켓몬마다 추천 기술과 타입별 레이드 공격 순위를 게임 수치로 직접 계산합니다. 공식 순위표가 없어서 직접 계산해 채웁니다.",
  },
  {
    icon: FlaskConical,
    title: "포고 연구소",
    desc: "GO로켓단 공략, 별의모래 모으기, 이로치 확률, 알 부화 목록, 필드리서치 보상, 지역 한정 포켓몬, 프로모 코드까지 그때 필요한 공략을 모았습니다.",
  },
  {
    icon: Heart,
    title: "관심 · 완료",
    desc: "하트로 담고 체크로 완료를 표시하면 모든 목록에 함께 반영됩니다. 카카오·구글 로그인으로 폰과 PC가 같은 목록을 봅니다.",
  },
];

// 운영 방식 (= 저장소의 수집·검증 규칙에서 확인한 것).
const HOW = [
  {
    icon: RefreshCw,
    title: "매일 다시 모읍니다",
    desc: "16개 언어판 목록을 끝까지 훑고, 본문이 바뀐 공지만 다시 읽습니다. 그래서 마지막 수집 시각을 화면 아래에 항상 적어 둡니다.",
  },
  {
    icon: ShieldCheck,
    title: "확인된 것만 올립니다",
    desc: "보상·확률처럼 숫자가 걸린 정보는 두 곳 이상이 같은 값일 때만 화면에 올립니다. 확인되지 않으면 '확인 필요'로 남기고 추측해서 채우지 않습니다.",
  },
  {
    icon: Code2,
    title: "미리 그려 둡니다",
    desc: "빌드할 때 이벤트·포켓몬·시리즈 페이지를 모두 HTML로 만들어 두고, 데이터는 저장소의 JSON에서 읽습니다. 서버를 켜 두지 않아도 빠르게 열립니다.",
  },
  {
    icon: Share2,
    title: "필요한 곳에만 서버를 씁니다",
    desc: "로그인과 관심·완료 저장만 Supabase 무료 플랜을 씁니다. 나머지는 정적 파일이라 비용이 거의 들지 않고, 그래서 무료로 열어 둘 수 있습니다.",
  },
];

const TECH_STACK = ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Vercel"];

export default function PogoviewPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        {/* 구조화 데이터: 이 서비스가 무엇인지 기계가 읽는 형태로. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              webApplication({
                name: SERVICE.name,
                description: SERVICE.desc,
                url: SERVICE.live!,
                icon: SERVICE.icon!,
                screenshot: SERVICE.shot!,
              }),
            ),
          }}
        />

        {/* ── Hero ── */}
        <section className="px-4 pb-8 pt-10 sm:px-6 sm:pb-12 sm:pt-16 lg:px-12">
          <div className="mx-auto max-w-[1200px]">
            <Link
              href="/#services"
              className="mb-8 inline-flex items-center gap-1 text-sm text-[var(--secondary)] transition-colors hover:text-[var(--foreground)]"
            >
              <ArrowLeft size={16} />
              메인으로
            </Link>

            <div className="mb-8 flex items-start gap-5">
              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-[var(--card-border)] sm:h-20 sm:w-20">
                <Image
                  src="/icons/pogoview.png"
                  alt="포고뷰 아이콘"
                  width={80}
                  height={80}
                  priority
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <h1 className="text-2xl font-bold tracking-tight sm:text-4xl">포고뷰</h1>
                  <span className="rounded-full bg-[var(--accent)]/10 px-2 py-0.5 text-xs font-medium text-[var(--accent)]">
                    {SERVICE.status}
                  </span>
                </div>
                <p className="text-sm text-[var(--secondary)] sm:text-base">포켓몬 GO 이벤트 다이어리 · pogo.lbh939.com</p>
              </div>
            </div>

            <p className="mb-8 max-w-3xl text-base leading-relaxed text-[var(--secondary)] sm:text-lg">
              포켓몬 GO 공식 공지를 16개 언어판에서 매일 모읍니다. 어느 언어판에 올라왔는지로 지역을 가려내고, 현지 시각을
              한국 시간으로 바꿔서, 오늘 무엇을 하고 무엇이 마감인지 한 화면에 정리합니다.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={SERVICE.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-fill)] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-fill-hover)] sm:text-base"
              >
                포고뷰 열기
                <ArrowUpRight size={20} />
              </a>
              <span className="text-sm text-[var(--secondary)]">설치 없이 브라우저에서 바로 열립니다. 로그인하지 않아도 모두 볼 수 있습니다.</span>
            </div>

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

        {/* ── 실제 화면 ── */}
        <section className="px-4 pb-12 sm:px-6 sm:pb-16 lg:px-12">
          <div className="mx-auto max-w-[1200px]">
            <BrowserFrame
              src="/shots/pogoview-mobile.jpg"
              alt="포고뷰 휴대폰 화면: 12월 4일 오늘의 이벤트와 마감 표시"
              domain="pogo.lbh939.com"
              width={780}
              height={1688}
              sizes="100vw"
              className="sm:hidden"
            />
            <BrowserFrame
              src="/shots/pogoview-calendar.jpg"
              alt="포고뷰 달력 화면: 2026년 12월 이벤트 달력과 오른쪽 오늘의 이벤트 목록"
              domain="pogo.lbh939.com"
              width={1800}
              height={931}
              sizes="(min-width: 1200px) 1200px, 100vw"
              className="hidden sm:block"
            />
            <p className="mt-3 text-center text-[13px] text-[var(--secondary)]">
              PC에서는 한 달을 펼침면으로, 휴대폰에서는 날짜별 목록으로 봅니다.
            </p>
          </div>
        </section>

        {/* ── 만든 이유 ── */}
        <section className="bg-[var(--section-bg)] px-4 py-12 sm:px-6 sm:py-16 lg:px-12">
          <div className="mx-auto max-w-[1200px]">
            <h2 className="mb-6 text-2xl font-bold sm:text-3xl">이 서비스를 만든 이유</h2>
            <div className="max-w-3xl space-y-4">
              <p className="text-base leading-relaxed text-[var(--secondary)] sm:text-lg">
                이벤트 일정을 확인하려면 공식 공지, 커뮤니티 사이트, 커뮤니티 앱을 번갈아 열어야 했습니다. 한국어판과
                영어판만 보면 색다른 언어판에만 올라온 지역 한정 이벤트를 놓치기 일쑤였습니다.
              </p>
              <p className="text-base leading-relaxed text-[var(--secondary)] sm:text-lg">
                그래서 모든 언어판을 모아 “어느 언어판에 떴는지”로 지역을 판정하고, 현지 시각을 한국 시간으로 바꿔 주고,
                뉴욕·LA·호놀룰루로 텔레포트해 이벤트를 이어 할 시간(텔레포 창)까지 계산해 주는 사이트를 직접
                만들었습니다. 목표는 마감을 하나도 놓치지 않고, 오늘 할 일이 한눈에 보이는 것입니다.
              </p>
            </div>
          </div>
        </section>

        {/* ── 주요 기능 ── */}
        <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-12">
          <div className="mx-auto max-w-[1200px]">
            <h2 className="mb-2 text-2xl font-bold sm:text-3xl">주요 기능</h2>
            <p className="mb-10 text-sm text-[var(--secondary)] sm:text-base">포고뷰가 해 주는 일입니다.</p>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map((f) => {
                const Icon = f.icon;
                return (
                  <div
                    key={f.title}
                    className="rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] p-5 sm:p-6"
                  >
                    <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent)]/10 text-[var(--accent)]">
                      <Icon size={20} />
                    </div>
                    <h3 className="mb-2 text-base font-bold sm:text-lg">{f.title}</h3>
                    <p className="text-sm leading-relaxed text-[var(--secondary)]">{f.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── 어떻게 운영하나 (= 이 사이트의 실력이 드러나는 부분) ── */}
        <section className="bg-[var(--section-bg)] px-4 py-12 sm:px-6 sm:py-16 lg:px-12">
          <div className="mx-auto max-w-[1200px]">
            <h2 className="mb-2 text-2xl font-bold sm:text-3xl">매일 스스로 돌아가게</h2>
            <p className="mb-10 text-sm text-[var(--secondary)] sm:text-base">
              수집부터 화면까지 손대지 않아도 최신으로 유지되도록 만들었습니다.
            </p>

            <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {HOW.map((h, i) => {
                const Icon = h.icon;
                return (
                  <li key={h.title} className="rounded-2xl bg-[var(--card-bg)] p-5 sm:p-6">
                    <div className="mb-3 flex items-center gap-3">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent)]/10 text-[var(--accent)]">
                        <Icon size={18} />
                      </span>
                      <span className="text-[13px] font-semibold tabular-nums text-[var(--tertiary)]">0{i + 1}</span>
                      <h3 className="text-base font-bold sm:text-[17px]">{h.title}</h3>
                    </div>
                    <p className="text-sm leading-relaxed text-[var(--secondary)]">{h.desc}</p>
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
            <p className="mb-8 text-sm text-[var(--secondary)] sm:text-base">
              이 사이트를 만든 핵심 기술입니다. 수집기와 화면 모두 직접 만들었습니다.
            </p>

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

        {/* ── 열기 ── */}
        <section className="bg-[var(--section-bg)] px-4 py-12 sm:px-6 sm:py-20 lg:px-12">
          <div className="mx-auto max-w-[1200px] text-center">
            <h2 className="mb-4 text-2xl font-bold sm:text-3xl">지금 열어 보세요</h2>
            <p className="mx-auto mb-8 max-w-xl text-sm text-[var(--secondary)] sm:text-base">
              설치도, 로그인도 필요 없습니다. 오늘 마감되는 이벤트부터 보여 드립니다.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href={SERVICE.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-fill)] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-fill-hover)] sm:text-base"
              >
                포고뷰 열기
                <ArrowUpRight size={20} />
              </a>
              <Link
                href="/#apps"
                className="inline-flex items-center rounded-xl border border-[var(--accent)] px-7 py-3.5 text-sm font-semibold text-[var(--accent)] transition-colors hover:bg-[var(--accent-fill)] hover:text-white sm:text-base"
              >
                다른 앱 보기
              </Link>
            </div>
            <p className="mx-auto mt-8 max-w-2xl text-xs leading-relaxed text-[var(--secondary)]">
              포고뷰는 비공식 팬 사이트입니다. 포켓몬·게임 이미지의 저작권은 The Pokémon Company·Nintendo·Creatures·GAME FREAK·Niantic에
              있습니다.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
