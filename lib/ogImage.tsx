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

const BACKGROUND = "#0b0d12"; // 다크 무대 (홈 첫 화면과 같은 색)
const FOREGROUND = "#f3f4f7";
const SECONDARY = "#a3a8b4";
const ACCENT = "#7aa2ff";

/** 홈 카드: 로고 + 한 줄 소개 + 앱 이름. */
export async function renderHomeOgImage() {
  const [logo, bold] = await Promise.all([
    readFile(join(process.cwd(), "public/fonts/Archivo-ExtraBold.ttf")),
    readFile(join(process.cwd(), "public/fonts/WantedSans-Bold-og.otf")),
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
          background: BACKGROUND,
          color: FOREGROUND,
        }}
      >
        <div style={{ display: "flex", fontFamily: "Archivo", fontSize: 152, letterSpacing: "-0.04em" }}>
          lbh939
        </div>
        <div style={{ marginTop: 22, fontFamily: "Wanted Sans", fontSize: 46, color: SECONDARY }}>
          직접 쓰려고 만드는 1인 개발자
        </div>
        <div style={{ marginTop: 46, fontFamily: "Wanted Sans", fontSize: 34, color: ACCENT, letterSpacing: "0.02em" }}>
          퀀트뷰 · 러닝뷰
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Archivo", data: logo, weight: 800 },
        { name: "Wanted Sans", data: bold, weight: 700 },
      ],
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
}: {
  iconData: Buffer;
  appName: string;
  /** app/projects.ts 의 desc 를 그대로 넘긴다 (새 문구를 만들지 않는다). */
  subtitle: string;
  accent: string;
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
          gap: 72,
          padding: "0 110px",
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
            borderRadius: 64,
            border: "1px solid #d8dbe2",
            boxShadow: "0 12px 40px rgba(0,0,0,0.10)",
          }}
        />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 100, fontWeight: 700, color: "#16181d", letterSpacing: -3, lineHeight: 1.1 }}>
            {appName}
          </div>
          <div style={{ fontSize: 42, fontWeight: 500, color: "#5f6470", marginTop: 22 }}>{subtitle}</div>
          <div style={{ width: 104, height: 10, borderRadius: 5, background: accent, marginTop: 34 }} />
          <div style={{ display: "flex", fontSize: 30, fontWeight: 500, color: "#5f6470", marginTop: 30 }}>
            App Store · Google Play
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
