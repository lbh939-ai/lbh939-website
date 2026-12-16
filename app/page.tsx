import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProjectIcon } from "@/components/ProjectIcon";
import { BrowserFrame } from "@/components/BrowserFrame";
import { LaneBoard } from "@/components/LaneBoard";
import { Phone } from "@/components/Phone";
import { LoadEarly } from "@/components/LoadEarly";
import { TelegramBotIcon } from "@/components/TelegramBotIcon";
import { APPS, ALL_PROJECTS, SERVICES, LAB, LANES, CONTACTS, EMAIL, SOCIALS, type Project } from "./projects";
import { display } from "@/lib/fonts";
import { buildPageMetadata } from "@/lib/pageMeta";
import { person, website } from "@/lib/structuredData";

// 홈 메타데이터: canonical · 페이지 고유 og:title/description/url. og:image 는 app/opengraph-image.tsx.
export const metadata: Metadata = buildPageMetadata({
  title: "강하스튜디오 | 직접 쓰려고 만드는 1인 개발 스튜디오",
  description:
    "1인 개발 스튜디오 강하스튜디오의 포트폴리오. 주식 AI 분석 앱 '퀀트뷰', 러닝 앱 '러닝뷰', 포켓몬 GO 이벤트 서비스 '포고뷰'와 봇들을 소개합니다.",
  path: "/",
  // 루트 layout 의 title 템플릿("%s | 강하스튜디오")이 두 번 붙지 않게 그대로 쓴다.
  absoluteTitle: true,
});

// 선언문: 스크롤하면 한 단어씩 또렷해진다 (app/globals.css "2 선언문").
//   문단 = 줄 목록. "직접 만듭니다." 는 한 덩어리로 묶어 끝말이 갈라지지 않게 한다.
//   앱 이름으로 시작하는 낱말 앞에는 그 앱 아이콘이 붙는다.
const MANIFESTO = [
  ["투자하면서 필요했던 건 퀀트뷰로,", "달리면서 필요했던 건 러닝뷰로,"],
  ["포켓몬 GO 하면서 필요했던 건 포고뷰로 만들었습니다."],
  ["쓸 만한 게 없으면, 직접 만듭니다."],
];

// 소개 사진 벽 = 사용자가 고른 인스타 사진 18장, 날짜순 (public/photos/run, 출처는 파일 안과 docs/애플스타일_개편_작업.md).
// 벽은 세로로 3장씩 채워지므로 왼쪽 칸이 2023년, 오른쪽 칸이 최근이다. MAIN_PHOTO = 처음에 화면을 가득 채우는 사진.
const PHOTOS: { src: string; alt: string }[] = [
  { src: "/photos/run/2307-seorak.jpg", alt: "설악산 공룡능선에서 등산 스틱을 들고 웃는 모습" },
  { src: "/photos/run/2309-long-run.jpg", alt: "비 오는 날 크루 장거리 훈련을 마치고 두 팔을 벌린 모습" },
  { src: "/photos/run/2310-hallasan.jpg", alt: "한라산 백록담 표지석 옆에 선 모습" },
  { src: "/photos/run/2310-transjeju-100k.jpg", alt: "트랜스제주 100km 결승선에서 두 팔을 펼친 모습" },
  { src: "/photos/run/2311-jtbc-marathon.jpg", alt: "비 오는 JTBC 서울마라톤 코스를 달리는 모습" },
  { src: "/photos/run/2311-relay.jpg", alt: "팀 릴레이 대회에서 달리는 모습" },
  { src: "/photos/run/2405-seoul-half.jpg", alt: "서울하프마라톤 10km를 마치고 웃는 모습" },
  { src: "/photos/run/2407-untan-skyrace.jpg", alt: "운탄고도 스카이레이스 숲길에서 두 손을 흔드는 모습" },
  { src: "/photos/run/2408-hanam-night.jpg", alt: "하남 썸머나이트런 결승선을 지나 웃는 모습" },
  { src: "/photos/run/2409-chuncheon-skyrace.jpg", alt: "춘천 스카이레이스 포토월 앞에서 메달을 든 모습" },
  { src: "/photos/run/2410-transjeju-50k.jpg", alt: "트랜스제주 50km 결승선에서 두 손을 땅에 짚은 모습" },
  { src: "/photos/run/2411-son-kee-chung-10k.jpg", alt: "손기정평화마라톤 10km를 달리는 모습" },
  { src: "/photos/run/2502-daegu-marathon.jpg", alt: "대구마라톤을 마치고 손을 들어 보이는 모습" },
  { src: "/photos/run/2503-seoul-marathon.jpg", alt: "동아서울마라톤을 달리는 모습" },
  { src: "/photos/run/2506-profile.jpg", alt: "메달을 목에 걸고 팔짱을 낀 러닝 프로필 사진" },
  { src: "/photos/run/2506-test-drive.jpg", alt: "하늘색 차 옆에 러닝화를 들고 선 모습" },
  { src: "/photos/run/2511-medals.jpg", alt: "벽 가득 걸린 대회 메달들" },
  { src: "/photos/run/2601-run-to-live.jpg", alt: "러닝 예능 촬영장에서 손을 흔드는 모습" },
];
const MAIN_PHOTO = 4;

/**
 * 메인 페이지 = 1인 개발자 lbh939 의 앱 포트폴리오. 세계 = '밤 트랙'(2026-12-16, GANGHA STUDIO 색).
 * 방향 계약서: .impeccable/surfaces/app-page-tsx.md / 기준: PRODUCT.md, DESIGN.md
 * 순서: 출발선(앱 6개가 레인에 섬) → 선언문 → 레인 1·2 앱 → 레인 3 웹 서비스 → 레인 보드(6개 불 켜짐) → 다음 레인(만드는 중) → 소개(사진) → 결승선(연락).
 * 첫 화면은 멈춰 있고 그 뒤 구역들이 위를 덮으므로, 뒤 구역은 모두 배경색이 있어야 한다.
 */
export default function Home() {
  const [quantview, runningview] = APPS;
  const [pogoview] = SERVICES;
  return (
    <div className={`dark night ${display.variable} flex min-h-full flex-1 flex-col`}>
      <Header />
      <main className="flex-1">
        {/* 구조화 데이터: 사람(lbh939=bbing_he) + 사이트. 화면에는 보이지 않는다. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify([person(), website()]) }}
        />
        {/* ── 1 출발선: 왼쪽 큰 제목 + 아래 원근 트랙에 앱 6개 ── */}
        <section className="hero-stage flex min-h-[calc(100svh-3.25rem)] flex-col overflow-hidden">
          <div className="hero-away hero-in mx-auto w-full max-w-[1024px] px-5 pt-12 sm:px-6 sm:pt-20">
            <h1 className="text-[54px] font-bold leading-[1.02] tracking-[-0.04em] sm:text-[80px] lg:text-[96px]">
              직접 쓰려고
              <br />
              만듭니다.
            </h1>
            <p className="mt-5 max-w-[34ch] text-[17px] leading-[1.55] text-[var(--secondary)] sm:text-[20px]">
              강하스튜디오는 혼자 앱을 만드는 1인 개발 스튜디오입니다. 제가 실제로 쓰려고 만든 앱과 서비스를 직접 기획하고 만들어, 매일 운영합니다.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link href="#apps" className={PILL_WHITE}>
                앱 둘러보기
              </Link>
              <Link href="#contact" className="inline-flex min-h-11 items-center text-[17px] font-semibold text-[var(--accent)] underline-offset-4 hover:underline">
                연락하기
                <ChevronRight size={18} aria-hidden />
              </Link>
            </div>
          </div>
          <StartTrack />
        </section>

        <div className="relative z-10">
          {/* ── 2 선언문 (= 첫 화면 위로 흰 선 하나가 올라오며 밤이 덮는다) ── */}
          <section
            className="manifesto scrolly border-t-[3px] border-[var(--line)] bg-[var(--background)] shadow-[0_-24px_48px_rgb(3_6_14/0.6)]"
            style={{ "--scrolly-h": "200svh" } as CSSProperties}
          >
            <div className="stage relative flex items-center justify-center overflow-hidden px-6 py-24">
              <div aria-hidden className="manifesto-glow pointer-events-none absolute left-1/2 top-1/2 size-[130vmin] -translate-x-1/2 -translate-y-1/2" />
              <div className="relative">
                <Manifesto />
              </div>
            </div>
          </section>

          {/* ── 3 레인 1·2 출시한 앱 (= 받기 버튼 + 실제 앱 화면) ── */}
          <section id="apps" className="scroll-mt-13 bg-[var(--background)] px-4 pb-6 pt-16 sm:px-6 sm:pt-24">
            <div className="mx-auto max-w-[1024px]">
              <SectionTitle title="출시한 앱" sub="App Store와 Google Play에서 받으실 수 있습니다." />
              <div className="track-surface on-track grid border-[3px] border-[var(--line)] text-white md:grid-cols-2">
                <AppLane app={quantview} lane={1} />
                <AppLane app={runningview} lane={2} />
              </div>
            </div>
          </section>

          {/* ── 4 레인 3 웹 서비스 (= 스토어 밖에서 매일 스스로 돌아가는 것) ── */}
          <section id="services" className="scroll-mt-13 bg-[var(--background)] px-4 pb-20 pt-16 sm:px-6 sm:pb-28 sm:pt-24">
            <div className="mx-auto max-w-[1024px]">
              <SectionTitle title="웹에서도 만듭니다." sub="스토어 밖에서, 매일 스스로 돌아가는 서비스도 운영합니다." />
              <ServiceLane service={pogoview} lane={3} />
            </div>
          </section>

          {/* ── 5 레인 보드 (= 고정 무대에서 만든 것 13개가 차례로 불 켜짐, 봇 3개도 여기서 상세로) + 작은 도구 목록 ── */}
          <section id="route" className="scroll-mt-13 bg-[var(--background)]">
            <LaneBoard />
          </section>

          {/* ── 6 다음 레인 (= 아직 칠하는 중인 점선 레인) ── */}
          <section id="lab" className="scroll-mt-13 bg-[var(--section-bg)] px-4 py-20 sm:px-6 sm:py-28">
            <div className="mx-auto max-w-[1024px]">
              <SectionTitle title="지금 만들고 있어요" sub="완성되면 이곳에 가장 먼저 올리겠습니다." />
              <ul className="grid gap-4 md:grid-cols-2 md:gap-5">
                {LAB.map((item) => (
                  <li key={item.name} className="reveal relative border-x-[3px] border-dashed border-[var(--line)]/55 px-6 py-7 sm:px-8 sm:py-9">
                    <h3 className="text-[24px] font-bold tracking-[-0.03em] sm:text-[28px]">{item.name}</h3>
                    <p className="mt-2 text-[16px] leading-[1.65] text-[var(--secondary)] sm:text-[17px]">{item.desc}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* ── 7 소개 (= 짧은 글 + 사진 벽) ── */}
          <section id="about" className="scroll-mt-13 bg-[var(--background)]">
            <div className="mx-auto max-w-[1024px] px-4 pt-20 sm:px-6 sm:pt-28">
              <h2 className="text-[44px] font-bold leading-[1.04] tracking-[-0.04em] sm:text-[64px]">
                앱 만들고,
                <br />
                달립니다.
              </h2>
              <div className="mt-6 max-w-[40ch] space-y-4 text-[17px] leading-[1.65] text-[var(--secondary)] sm:text-[19px]">
                <p>기획부터 디자인, 개발, 배포까지 혼자 합니다. 잘{" "}팔리는 앱보다 제가 매일 쓰고 싶은 앱을 먼저 만듭니다.</p>
                <p>저녁에는 러닝 크루 런치광이에서 운영진으로 함께 달립니다. 러닝뷰도 그렇게 달리다가 필요해진 것들을 모아 만든 앱입니다.</p>
              </div>
            </div>
            <PhotoRun />
          </section>

          {/* ── 8 결승선 (= 연락, 목적별로 바로 보내기) ── */}
          <section id="contact" className="finish-field on-track scroll-mt-13 relative overflow-hidden px-4 pb-20 text-white sm:px-6 sm:pb-28">
            <div aria-hidden className="-mx-4 h-[10px] bg-[var(--line)] sm:-mx-6" />
            <p aria-hidden className="font-display mt-6 select-none whitespace-nowrap text-center text-[17.5vw] leading-[0.82] text-[var(--line)] lg:text-[200px]">
              FINISH
            </p>
            <div className="mx-auto mt-10 max-w-[1024px] sm:mt-14">
              <h2 className="text-[38px] font-bold leading-[1.08] tracking-[-0.04em] sm:text-[56px]">편하게 연락 주세요.</h2>
              <p className="mt-3 text-[17px] text-[var(--on-track-2)] sm:text-[21px]">협업, 협찬, 개발 제안 모두 환영합니다.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                {CONTACTS.map((c, i) => (
                  <a
                    key={c.label}
                    href={c.href}
                    {...(c.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                    className={i === 0 ? PILL_WHITE : PILL_GHOST}
                  >
                    {c.label}
                  </a>
                ))}
                <a href={SOCIALS[0].href} target="_blank" rel="noopener noreferrer" className={PILL_GHOST}>
                  인스타그램 DM
                </a>
              </div>
              <p className="mt-6 text-[15px] text-[var(--on-track-2)]">{EMAIL}</p>
            </div>
          </section>
        </div>
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}

/** 흰 알약 = 밤 위·트랙 위 모두에서 쓰는 주 버튼. 글씨는 짙은 트랙 파랑. */
const PILL_WHITE =
  "inline-flex min-h-11 items-center justify-center rounded-full bg-[var(--line)] px-6 text-[17px] font-semibold text-[var(--ink-on-white)] transition hover:bg-white active:scale-95";
/** 흰 테두리 알약 = 보조 버튼 (트랙 위). */
const PILL_GHOST =
  "inline-flex min-h-11 items-center justify-center rounded-full border-2 border-[var(--line)]/85 px-6 text-[17px] font-semibold text-[var(--line)] transition hover:bg-[var(--line)] hover:text-[var(--ink-on-white)] active:scale-95";

function SectionTitle({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="mb-8 sm:mb-12">
      <h2 className="text-[38px] font-bold leading-[1.06] tracking-[-0.04em] sm:text-[56px]">{title}</h2>
      <p className="mt-3 max-w-[40ch] text-[17px] text-[var(--secondary)] sm:text-[20px]">{sub}</p>
    </div>
  );
}

/**
 * 첫 화면 트랙 (app/globals.css "밤 트랙 부품"): 원근으로 멀어지는 파랑 트랙 위 레인 6개.
 * 레인마다 칠한 숫자 → 흰 출발선 → 그 뒤에 선 앱 아이콘(레인 보드와 같은 순서). 아이콘을 누르면 그 앱 상세로 간다.
 */
function StartTrack() {
  return (
    <div className="start-track mt-auto">
      <div className="track-plane track-surface">
        <div className="track-lanes">
          {LANES.map((item, i) => (
            <div key={item.name} className="track-lane" style={{ "--i": i } as CSSProperties}>
              <span aria-hidden className="lane-paint font-display">{i + 1}</span>
              <span aria-hidden className="stand-shadow" />
              <Link href={item.href} aria-label={item.name} className="stand">
                {item.icon ? (
                  <Image src={item.icon} alt="" width={152} height={152} priority className="block h-auto w-full rounded-[22%] shadow-[0_10px_24px_rgb(3_6_14/0.35)]" />
                ) : (
                  <div className="flex aspect-square w-full items-center justify-center rounded-[22%] bg-[var(--line)] text-[var(--track)] shadow-[0_10px_24px_rgb(3_6_14/0.35)]">
                    <TelegramBotIcon size={34} />
                  </div>
                )}
              </Link>
            </div>
          ))}
          <span aria-hidden className="start-line" />
        </div>
      </div>
      <div aria-hidden className="track-fade" />
    </div>
  );
}

function Manifesto() {
  const lines = MANIFESTO.flatMap((p, pi) => p.map((line) => ({ pi, words: line.split(" ") })));
  const total = lines.reduce((n, l) => n + l.words.length, 0);
  const starts = lines.map((_, li) => lines.slice(0, li).reduce((n, l) => n + l.words.length, 0));
  // 단어 i 가 켜지는 구간 = 고정된 동안(contain)의 12%~82% 를 단어 수로 나눈 칸.
  const range = (i: number) => ({ "--a": `${12 + (70 * i) / total}%`, "--b": `${12 + (70 * (i + 1)) / total}%` }) as CSSProperties;
  return (
    <div className="mx-auto max-w-[980px] text-center text-[27px] font-semibold leading-[1.45] tracking-[-0.03em] sm:text-[38px] lg:text-[44px]">
      {MANIFESTO.map((_, pi) => (
        <p key={pi} className={pi ? "mt-8 sm:mt-12" : undefined}>
          {lines.map((line, li) =>
            line.pi !== pi ? null : (
              <span key={li} className="block">
                {line.words.map((w, wi) => {
                  const app = ALL_PROJECTS.find((a) => w.startsWith(a.name));
                  return (
                    <span key={wi}>
                      <span className="word inline-block" style={range(starts[li] + wi)}>
                        {app?.icon && (
                          <Image
                            src={app.icon}
                            alt=""
                            width={96}
                            height={96}
                            className="mr-[0.2em] inline-block size-[1.05em] rounded-[24%] align-[-0.2em]"
                          />
                        )}
                        {w}
                      </span>{" "}
                    </span>
                  );
                })}
              </span>
            ),
          )}
        </p>
      ))}
    </div>
  );
}

/** 레인 하나 = 위에서 내려다본 파랑 트랙 한 칸(두 레인이 한 판에서 흰 선을 나눠 씀): 칠한 번호, 출발선, 앱(날아와 앉는 아이콘), 받기, 실제 화면. */
function AppLane({ app, lane }: { app: Project; lane: number }) {
  return (
    <article className="land-zone relative flex flex-col overflow-hidden border-[var(--line)] [&+&]:border-t-[3px] md:[&+&]:border-l-[3px] md:[&+&]:border-t-0">
      <div className="relative px-7 pt-5 sm:px-10 sm:pt-7">
        {/* 레인 앞쪽 바닥에 칠한 번호 + 흰 출발선 (첫 화면 트랙과 같은 문법) */}
        <span aria-hidden className="font-display block text-[84px] leading-[0.85] text-[var(--line)] sm:text-[112px]">
          {lane}
        </span>
        <div aria-hidden className="-mx-7 mt-4 h-[3px] bg-[var(--line)] sm:-mx-10" />
        <div className="icon-land mt-8">
          <ProjectIcon name={app.name} icon={app.icon} size={68} />
        </div>
        <h3 className="mt-5 text-[34px] font-bold leading-[1.08] tracking-[-0.04em] sm:text-[40px]">{app.name}</h3>
        <p className="mt-2 max-w-[24ch] text-[17px] leading-[1.5] text-[var(--on-track-2)]">{app.desc}</p>
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
          {app.download && (
            <a href={app.download} className={PILL_WHITE}>
              무료로 받기<span className="sr-only"> {app.name}</span>
            </a>
          )}
          <Link href={app.href} className="inline-flex min-h-11 items-center text-[17px] font-semibold text-white underline-offset-4 hover:underline">
            자세히 보기<span className="sr-only"> {app.name}</span>
            <ChevronRight size={18} aria-hidden />
          </Link>
        </div>
      </div>
      {app.shot && (
        <Phone peek src={app.shot} alt={`${app.name} 실제 화면`} width={720} height={1500} sizes="270px" className="relative mx-auto mt-10 w-[68%] max-w-[270px]" />
      )}
    </article>
  );
}

/**
 * 웹 서비스 레인: 휴대폰은 글 → 화면 순서로 쌓이고, 넓은 화면은 글 왼쪽·브라우저 창 오른쪽.
 * 앱 레인과 같은 파랑 트랙이되 가로로 넓은 레인, 화면은 폰이 아니라 창 틀(BrowserFrame)에 담는다.
 */
function ServiceLane({ service, lane }: { service: Project; lane: number }) {
  // 사실만 적는다 (pogoview PRODUCT.md 의 기능 설명에서 옮김).
  const facts = [
    "공식 공지 16개 언어판을 매일 모아 한국 시간으로 정리합니다.",
    "어느 언어판에 올라왔는지로 지역을 가려내 지역 한정 이벤트까지 챙깁니다.",
    "마감까지 남은 시간과 '그래서 뭘 하면 좋은지'를 함께 보여 줍니다.",
  ];
  return (
    <article className="track-surface on-track relative overflow-hidden border-[3px] border-[var(--line)] text-white">
      {/* 앱 레인 1·2 와 같은 문법: 레인 앞쪽 바닥에 칠한 번호 + 흰 출발선 */}
      <div className="px-7 pt-5 sm:px-10 sm:pt-7">
        <span aria-hidden className="font-display block text-[84px] leading-[0.85] text-[var(--line)] sm:text-[112px]">
          {lane}
        </span>
      </div>
      <div aria-hidden className="mt-4 h-[3px] bg-[var(--line)]" />
      <div className="relative grid gap-9 px-7 pt-8 sm:gap-10 sm:px-10 lg:grid-cols-[1fr_1.08fr] lg:items-center lg:gap-12 lg:pb-12">
        <div>
          <ProjectIcon name={service.name} icon={service.icon} size={60} />
          <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1">
            <h3 className="text-[32px] font-bold leading-tight tracking-[-0.04em] sm:text-[36px]">{service.name}</h3>
            <span className="inline-flex min-h-7 items-center rounded-full border-2 border-[var(--line)]/80 px-2.5 text-[12px] font-semibold">
              {service.status}
            </span>
          </div>
          <p className="mt-1 text-[14px] text-[var(--on-track-2)]">pogo.lbh939.com · 무료 · 설치 없음</p>

          <p className="mt-6 max-w-[42ch] text-[16px] leading-[1.65] text-[var(--on-track-2)] sm:text-[17px]">
            포켓몬 GO를 하면서 여러 사이트를 오가며 일정을 찾는 게 불편해서 만들었습니다. 지금은 제가 아침에 가장 먼저 여는 페이지입니다.
          </p>

          <ul className="mt-6 max-w-[46ch] space-y-2.5">
            {facts.map((fact) => (
              <li key={fact} className="flex gap-3 text-[15px] leading-[1.55] sm:text-[16px]">
                <span aria-hidden className="mt-[0.55em] h-[3px] w-3 shrink-0 bg-[var(--line)]" />
                {fact}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 pb-9 sm:pb-10 lg:pb-0">
            <a href={service.live} target="_blank" rel="noopener noreferrer" className={PILL_WHITE}>
              {service.name} 열기
              <ArrowUpRight size={18} aria-hidden className="ml-1.5" />
            </a>
            <Link href={service.href} className="inline-flex min-h-11 items-center text-[17px] font-semibold text-white underline-offset-4 hover:underline">
              자세히 보기<span className="sr-only"> {service.name}</span>
              <ChevronRight size={18} aria-hidden />
            </Link>
          </div>
        </div>

        {/* 휴대폰에서는 세로 화면(= 실제 폰 화면)을, 넓은 화면에서는 달력 펼침면을 보여 준다. */}
        {service.shotMobile && (
          <BrowserFrame
            src={service.shotMobile}
            alt="포고뷰 휴대폰 화면: 12월 4일 오늘의 이벤트와 마감 표시"
            domain="pogo.lbh939.com"
            width={780}
            height={1688}
            sizes="100vw"
            className="max-h-[440px] overflow-hidden rounded-b-none sm:hidden"
          />
        )}
        <BrowserFrame
          src={service.shot!}
          alt="포고뷰 달력 화면: 2026년 12월 이벤트 달력과 오른쪽 오늘의 이벤트 목록"
          domain="pogo.lbh939.com"
          width={1800}
          height={931}
          sizes="(min-width: 1024px) 500px, 100vw"
          className="hidden sm:mb-10 sm:block lg:mb-0"
        />
      </div>
    </article>
  );
}

/**
 * 소개 사진 벽 (app/globals.css "5 소개 사진 벽"): MAIN_PHOTO 한 장이 화면을 가득 채웠다가, 스크롤하면 뒤로 물러나며
 * 3줄짜리 사진 벽이 되고, 벽이 화면보다 넓으면 옆으로 흘러가 마지막 칸(최근)까지 보여 준 뒤 인스타 링크가 나온다.
 */
function PhotoRun() {
  const origin = { "--mc": Math.floor(MAIN_PHOTO / 3), "--mr": MAIN_PHOTO % 3 } as CSSProperties;
  return (
    <div className="photo-run scrolly" style={{ "--cols": Math.ceil(PHOTOS.length / 3) } as CSSProperties}>
      <LoadEarly target=".photo-run" />
      <div className="stage flex flex-col justify-center gap-4 overflow-hidden px-4 py-16 sm:px-6">
        <div className="photo-pan">
          <div className="photo-wall" style={origin}>
            {PHOTOS.map((p, i) => (
              <figure key={p.src} className="relative overflow-hidden rounded-[10px] sm:rounded-[14px]">
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes={i === MAIN_PHOTO ? "(min-width: 1024px) 680px, 165vw" : "(min-width: 1024px) 240px, 42vw"}
                  className="object-cover"
                />
              </figure>
            ))}
          </div>
        </div>
        <a
          href={SOCIALS[0].href}
          target="_blank"
          rel="noopener noreferrer"
          className="photo-more inline-flex min-h-11 items-center self-center text-[17px] text-[var(--accent)] underline-offset-4 hover:underline"
        >
          인스타그램에서 더 보기
          <ChevronRight size={18} />
        </a>
      </div>
    </div>
  );
}
