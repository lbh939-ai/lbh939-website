import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

/**
 * 사이트 OG 이미지(= 카카오톡·인스타 DM·X 공유 카드) 공통 규격.
 * app/links/opengraph-image.tsx, app/download/renderOgImage.tsx 와 같은 방식:
 * 폰트는 public/fonts 의 파일을 리터럴 경로로 읽고, 아이콘은 base64 data URL 로 넣는다.
 * (next/og 은 런타임 CSS 변수를 못 읽으므로 색은 app/globals.css 토큰 값을 그대로 적는다.)
 */
export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

/** 밤 트랙 색 (app/globals.css .night 블록 = GANGHA STUDIO 로고에서 뽑은 색). */
const NIGHT = "#03060e";
const NIGHT_SECONDARY = "#a7b0c4";
const TRACK = "#185cfd";
const LINE = "#f4f6fb";

const pngData = (buf: Buffer) => `data:image/png;base64,${buf.toString("base64")}`;
const svgData = (svg: string) => `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;

// 첫 화면 트랙(app/page.tsx StartTrack)을 카드에 옮긴 그림: 원근으로 멀어지는 레인 6개 + 흰 출발선.
// 숫자는 카드 좌표(px). 레인 선은 소실점으로 모이고, 멀수록 흐려진다.
const TRACK_TOP = 330; // 트랙이 시작하는 높이 (그 위는 로고 자리)
const TRACK_H = 630 - TRACK_TOP;
const LANE_W = 140; // 출발선에서 레인 한 칸 폭
const LANES_LEFT = 600 - 3 * LANE_W;
const VANISH = 260; // 트랙 위 끝에서 소실점까지 거리
const START_LINE_Y = TRACK_H - 26; // 트랙 안 좌표
const ICON = 80;

/** 트랙 안 높이 y 에서, 출발선 기준 x 가 원근으로 옮겨 간 자리. */
const toward = (x: number, y: number) => 600 + ((x - 600) * (y + VANISH)) / (TRACK_H + VANISH);
const r1 = (n: number) => Math.round(n * 10) / 10;

function trackSvg() {
  const edges = Array.from({ length: 7 }, (_, i) => LANES_LEFT + i * LANE_W);
  const lines = edges
    .map((x) => `<line x1="${r1(toward(x, 0))}" y1="0" x2="${x}" y2="${START_LINE_Y}"/>`)
    .join("");
  // 레인 안 짧은 흰 표시(허들 자리). 멀수록 좁고 얇다.
  const marks = [64, 150]
    .flatMap((y) => {
      const k = (y + VANISH) / (TRACK_H + VANISH);
      return Array.from({ length: 6 }, (_, i) => {
        const c = toward(LANES_LEFT + (i + 0.5) * LANE_W, y);
        const w = LANE_W * 0.24 * k;
        return `<rect x="${r1(c - w / 2)}" y="${y}" width="${r1(w)}" height="${r1(7 * k)}"/>`;
      });
    })
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="${TRACK_H}" viewBox="0 0 1200 ${TRACK_H}">
<defs><linearGradient id="fade" x1="0" y1="0" x2="0" y2="${START_LINE_Y}" gradientUnits="userSpaceOnUse">
<stop offset="0" stop-color="${LINE}" stop-opacity="0"/><stop offset="1" stop-color="${LINE}" stop-opacity="0.95"/></linearGradient></defs>
<g stroke="url(#fade)" stroke-width="3">${lines}</g>
<g fill="url(#fade)" opacity="0.6">${marks}</g>
<rect x="${LANES_LEFT - 18}" y="${START_LINE_Y}" width="${6 * LANE_W + 36}" height="6" fill="${LINE}"/>
</svg>`;
}

// 텔레그램 봇은 아이콘 파일이 없어 홈과 같은 그림(components/TelegramBotIcon: 흰 칸 위 파랑 종이비행기)을 직접 그린다.
const TELEGRAM_ICON = `<svg xmlns="http://www.w3.org/2000/svg" width="${ICON}" height="${ICON}" viewBox="0 0 24 24">
<rect width="24" height="24" fill="${LINE}"/>
<g transform="translate(5.4 5.4) scale(0.55)" fill="${TRACK}">
<line x1="9.4" y1="8.2" x2="9.4" y2="4.4" stroke="${TRACK}" stroke-width="1.5" stroke-linecap="round"/>
<circle cx="9.4" cy="3.4" r="1.35"/><path d="M2.4 12.6 21 3.4 11.4 13.2 Z"/><path d="M11.4 13.2 21 3.4 13.7 20.7 11.4 14.7 Z"/>
</g></svg>`;

/**
 * 홈 카드 (= 사이트 대표 미리보기, /links 도 같이 쓴다): GANGHA STUDIO 로고 + 한 줄 소개,
 * 아래에 홈 첫 화면과 같은 밤 트랙 — 레인마다 앱 아이콘이 출발선에 선다(app/projects.ts LANES 순서).
 */
export async function renderHomeOgImage() {
  const [bold, logo, ...icons] = await Promise.all([
    readFile(join(process.cwd(), "public/fonts/WantedSans-Bold-og.otf")),
    readFile(join(process.cwd(), "public/brand/gangha-studio-mark.png")),
    readFile(join(process.cwd(), "public/icons/quantview.png")),
    readFile(join(process.cwd(), "public/icons/runningview.png")),
    readFile(join(process.cwd(), "public/icons/pogoview.png")),
    readFile(join(process.cwd(), "public/icons/kakaobot.png")),
    readFile(join(process.cwd(), "public/icons/trumpbot.png")),
  ]);
  const [quant, running, pogo, kakao, trump] = icons.map(pngData);
  const laneIcons = [quant, running, pogo, svgData(TELEGRAM_ICON), kakao, trump];

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: NIGHT }}>
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: TRACK_TOP,
            height: TRACK_H,
            display: "flex",
            backgroundImage: `linear-gradient(to bottom, ${NIGHT} 0%, #0a2a8c 48%, ${TRACK} 100%)`,
          }}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={svgData(trackSvg())} width={1200} height={TRACK_H} alt="" style={{ position: "absolute", left: 0, top: TRACK_TOP }} />
        {laneIcons.map((src, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={i}
            src={src}
            width={ICON}
            height={ICON}
            alt=""
            style={{
              position: "absolute",
              left: LANES_LEFT + (i + 0.5) * LANE_W - ICON / 2,
              top: TRACK_TOP + START_LINE_Y - ICON - 8,
              borderRadius: ICON * 0.22,
              boxShadow: "0 10px 24px rgba(3, 6, 14, 0.4)",
            }}
          />
        ))}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 78,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={pngData(logo)} width={620} height={148} alt="" />
          <div style={{ marginTop: 30, fontFamily: "Wanted Sans", fontSize: 38, color: NIGHT_SECONDARY, letterSpacing: "-0.01em" }}>
            직접 쓰려고 만드는 1인 개발 스튜디오
          </div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [{ name: "Wanted Sans", data: bold, weight: 700 }],
    },
  );
}

/**
 * 앱 카드: 아이콘 + 앱 이름 + 한 줄 설명 + 스토어 표기.
 * 밝은 배경 = 앱 다운로드 페이지 카드(app/download/renderOgImage.tsx)와 같은 톤.
 */
export async function renderAppOgImage({
  iconData,
  appName,
  subtitle,
  accent,
  footnote = "App Store · Google Play",
}: {
  iconData: Buffer;
  appName: string;
  /** app/projects.ts 의 desc 를 그대로 넘긴다 (새 문구를 만들지 않는다). */
  subtitle: string;
  accent: string;
  /** 카드 아래 줄. 앱은 스토어 표기, 웹 서비스는 주소. */
  footnote?: string;
}) {
  const [fontBold, fontRegular] = await Promise.all([
    readFile(join(process.cwd(), "public/fonts/WantedSans-Bold-og.otf")),
    readFile(join(process.cwd(), "public/fonts/WantedSans-Medium-og.otf")),
  ]);
  const iconSrc = `data:image/png;base64,${iconData.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 64,
          padding: "0 96px",
          background: "#fcfcfd",
          fontFamily: "Wanted Sans",
        }}
      >
        {/* next/og(Satori)는 next/image 를 지원하지 않아 순수 <img> 가 필수. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={iconSrc}
          width={280}
          height={280}
          alt=""
          style={{
            flexShrink: 0,
            borderRadius: 64,
            border: "1px solid #d8dbe2",
            boxShadow: "0 12px 40px rgba(0,0,0,0.10)",
          }}
        />
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 660, minWidth: 0 }}>
          <div style={{ fontSize: 100, fontWeight: 700, color: "#16181d", letterSpacing: -3, lineHeight: 1.1 }}>
            {appName}
          </div>
          <div style={{ fontSize: 42, fontWeight: 500, color: "#5f6470", marginTop: 22, lineHeight: 1.4 }}>{subtitle}</div>
          <div style={{ width: 104, height: 10, borderRadius: 5, background: accent, marginTop: 34 }} />
          <div style={{ display: "flex", fontSize: 30, fontWeight: 500, color: "#5f6470", marginTop: 30 }}>
            {footnote}
          </div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Wanted Sans", data: fontBold, weight: 700, style: "normal" },
        { name: "Wanted Sans", data: fontRegular, weight: 500, style: "normal" },
      ],
    },
  );
}

/**
 * 글 카드: 봇 3종 페이지의 공유 카드.
 * 홈과 같은 밤 남색 바탕에 GANGHA STUDIO 로고 → 이름 → 한 줄 순서로 놓는다.
 */
export async function renderTextOgImage({
  title,
  subtitle,
}: {
  title: string;
  /** app/projects.ts 의 desc 를 그대로 넘긴다 (새 문구를 만들지 않는다). */
  subtitle: string;
}) {
  const [bold, medium, logo] = await Promise.all([
    readFile(join(process.cwd(), "public/fonts/WantedSans-Bold-og.otf")),
    readFile(join(process.cwd(), "public/fonts/WantedSans-Medium-og.otf")),
    readFile(join(process.cwd(), "public/brand/gangha-studio-mark.png")),
  ]);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 90px",
          background: NIGHT,
          color: LINE,
          fontFamily: "Wanted Sans",
          textAlign: "center",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={pngData(logo)} width={252} height={60} alt="" />
        <div style={{ display: "flex", fontSize: 84, fontWeight: 700, letterSpacing: -2, marginTop: 40, lineHeight: 1.2 }}>
          {title}
        </div>
        <div style={{ display: "flex", fontSize: 36, fontWeight: 500, color: NIGHT_SECONDARY, marginTop: 22, lineHeight: 1.4 }}>
          {subtitle}
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Wanted Sans", data: bold, weight: 700, style: "normal" },
        { name: "Wanted Sans", data: medium, weight: 500, style: "normal" },
      ],
    },
  );
}
