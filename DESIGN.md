---
name: 강하스튜디오 (lbh939.com)
description: 직접 쓰려고 만든 앱들이 밤 트랙 레인에 선 1인 개발 스튜디오 사이트
colors:
  night-ground: "#03060e"
  night-section: "#060b18"
  track-blue: "#185cfd"
  line-white: "#f4f6fb"
  on-track-white: "#ffffff"
  ink-on-white: "#0c3bc4"
  night-link: "#8fb0ff"
  night-secondary: "#a7b0c4"
  cobalt: "#1858d8"
  cobalt-deep: "#1449b8"
  cobalt-on-dark: "#7aa2ff"
  paper: "#fcfcfd"
  sheet-gray: "#f3f4f7"
  card-white: "#fdfdfe"
  hairline: "#d8dbe2"
  ink: "#16181d"
  ink-soft: "#5f6470"
  mute-icon: "#8a8f9b"
  inner-night: "#0b0d12"
  inner-night-text: "#a3a8b4"
  graphite-device: "#1c1f27"
  lab-cream: "#fffaf0"
  lab-lemon: "#fff0a0"
  lab-mint: "#c6f2de"
  lab-sky: "#dbe8ff"
  lab-card: "#ffffff"
  lab-hairline: "#e8e2d4"
  lab-sticker: "#ffe14d"
  lab-red: "#d1343a"
  lab-amber: "#ffc53d"
  lab-amber-ink: "#2a1a00"
typography:
  paint:
    fontFamily: "Archivo, Wanted Sans Variable, sans-serif"
    fontSize: "84px / 112px (레인 번호), 72px / 128px (보드 숫자), 17.5vw / 200px (FINISH)"
    fontWeight: 800
    lineHeight: 0.85
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 125"
  display:
    fontFamily: "Wanted Sans Variable, Wanted Sans, -apple-system, Apple SD Gothic Neo, Noto Sans KR, sans-serif"
    fontSize: "54px / 80px / 96px"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Wanted Sans Variable, Wanted Sans, -apple-system, Apple SD Gothic Neo, Noto Sans KR, sans-serif"
    fontSize: "38px / 56px"
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: "-0.04em"
  manifesto:
    fontFamily: "Wanted Sans Variable, Wanted Sans, -apple-system, Apple SD Gothic Neo, Noto Sans KR, sans-serif"
    fontSize: "27px / 38px / 44px"
    fontWeight: 600
    lineHeight: 1.45
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Wanted Sans Variable, Wanted Sans, -apple-system, Apple SD Gothic Neo, Noto Sans KR, sans-serif"
    fontSize: "24px / 28px (만드는 중), 34px / 40px (레인 앱 이름)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  lead:
    fontFamily: "Wanted Sans Variable, Wanted Sans, -apple-system, Apple SD Gothic Neo, Noto Sans KR, sans-serif"
    fontSize: "17px / 20px"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Wanted Sans Variable, Wanted Sans, -apple-system, Apple SD Gothic Neo, Noto Sans KR, sans-serif"
    fontSize: "16px / 17px"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "-0.01em"
  label:
    fontFamily: "Wanted Sans Variable, Wanted Sans, -apple-system, Apple SD Gothic Neo, Noto Sans KR, sans-serif"
    fontSize: "12px / 13px"
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: "-0.01em"
rounded:
  plate: "0px"
  icon: "22%"
  photo: "10px / 14px"
  card: "16px"
  list: "18px"
  lab-button: "14px"
  lab-row: "20px"
  lab-card: "26px"
  device: "14cqw"
  pill: "9999px"
spacing:
  gutter: "16px"
  gutter-wide: "24px"
  section: "80px"
  section-wide: "112px"
  title-gap: "32px"
  title-gap-wide: "48px"
  lane-line: "3px"
components:
  button-pill-white:
    backgroundColor: "{colors.line-white}"
    textColor: "{colors.ink-on-white}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "44px"
  button-pill-white-hover:
    backgroundColor: "{colors.on-track-white}"
    textColor: "{colors.ink-on-white}"
  button-pill-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.line-white}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "44px"
  button-pill-ghost-hover:
    backgroundColor: "{colors.line-white}"
    textColor: "{colors.ink-on-white}"
  lane-plate:
    backgroundColor: "{colors.track-blue}"
    textColor: "{colors.on-track-white}"
    rounded: "{rounded.plate}"
    padding: "20px 28px 0"
  lane-row:
    backgroundColor: "{colors.track-blue}"
    textColor: "{colors.on-track-white}"
    rounded: "{rounded.plate}"
    height: "56px"
  nav-bar:
    backgroundColor: "rgb(3 6 14 / 0.8)"
    textColor: "{colors.line-white}"
    height: "52px"
  button-primary:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.card-white}"
    rounded: "{rounded.pill}"
    height: "48px"
  inner-card:
    backgroundColor: "{colors.card-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "20px"
  list-group:
    backgroundColor: "{colors.card-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.list}"
    padding: "12px 16px"
  lab-card:
    backgroundColor: "{colors.lab-card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lab-card}"
  lab-button-runningview:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.lab-card}"
    rounded: "{rounded.lab-button}"
    height: "48px"
  lab-button-quantview:
    backgroundColor: "{colors.lab-red}"
    textColor: "{colors.lab-card}"
    rounded: "{rounded.lab-button}"
    height: "48px"
  lab-button-pogoview:
    backgroundColor: "{colors.lab-amber}"
    textColor: "{colors.lab-amber-ink}"
    rounded: "{rounded.lab-button}"
    height: "48px"
---

# Design System: 강하스튜디오 (lbh939.com)

## Overview

**Creative North Star: "밤 트랙 출발선"**

사이트는 세 개의 세계로 나뉩니다. 홈(`/`)은 **밤 트랙**: 투광등이 켜진 밤 경기장에서 직접 만든 앱들이 레인마다 출발선에 서 있고, 스크롤하면 트랙을 달리듯 레인 표시가 다가오고, 레인 보드에 파랑 불이 차례로 켜지고, 마지막에 FINISH 결승선에서 연락을 받습니다. 색은 두 잉크(트랙 파랑, 레인 선 흰색)만 쓰고, 그 외 색을 가진 것은 앱 아이콘과 실제 앱 화면·사진뿐입니다. 홈은 휴대폰 설정과 상관없이 늘 어둡고, 밝게/어둡게 버튼도 숨깁니다.

안쪽 페이지(앱 상세, 봇, `/links`, 약관)는 이전부터 쓰던 **밝게/어둡게 시스템**을 그대로 씁니다: 코발트 한 색과 코발트가 살짝 섞인 흰색·회색·검정, 알약 버튼, 둥근 카드. 머리글은 모든 페이지가 같고 GANGHA STUDIO 그림 로고를 씁니다.

`/lab` 은 인스타 @bbing_lab 프로필 링크 페이지로, **늘 밝은 실험실**입니다. 크림 바탕에 레몬·민트·하늘 빛이 번지고, 앱마다 제 색의 통통한 받기 버튼이 있습니다. 말투와 화면 모두 장난스럽고 가볍습니다.

움직임은 모두 CSS(스크롤 연동 애니메이션)이고, "동작 줄이기" 사용자와 스크롤 연동을 지원하지 않는 브라우저는 긴 고정 무대 없이 완성된 모습을 그대로 봅니다.

**Key Characteristics:**
- 홈: 밤 남색 바탕 + 넓게 칠한 트랙 파랑 면(옅은 알갱이) + 3px 흰 레인 선
- 레인 번호·보드 숫자·FINISH 는 Archivo 넓은 폭(wdth 125, 800)으로, 트랙에 칠한 페인트처럼
- 한글은 전부 원티드 산스, 큰 제목은 왼쪽 정렬·자간 -0.04em
- 레인 판은 모서리가 각지고(0), 버튼만 알약
- 안쪽 페이지는 코발트 밝게/어둡게 시스템, `/lab` 은 늘 밝은 크림 실험실
- 사진·화면은 실제 앱 캡처와 주인이 고른 인스타 사진만

## Colors

홈은 밤 바탕 위에 두 잉크(트랙 파랑·선 흰색), 안쪽 페이지는 코발트 한 색 + 코발트가 섞인 무채색, `/lab` 은 크림 위 앱별 색. 모든 값의 기준은 `app/globals.css` 의 CSS 변수(`:root`, `.dark`, `.night`, `.lab-bright`)입니다.

### Primary
- **트랙 파랑** (track-blue, `--track` / 홈의 `--accent-fill`): GANGHA STUDIO 로고의 파랑. 홈에서 넓은 면으로만 씁니다: 첫 화면 원근 트랙, 레인 1·2 판, 레인 3(포고뷰) 판, 레인 보드의 켜진 줄, 결승선 구역. 늘 `--grain` 알갱이 무늬와 함께 칠합니다(`.track-surface`). 그 위 글자는 흰색만.
- **레인 선 흰색** (line-white, `--line`): 두 번째 잉크. 3px 레인 선, 첫 화면 출발선(9px), 결승선(10px), 칠한 숫자, 흰 알약 버튼 바탕, 트랙 위 초점 테두리.
- **러닝뷰 코발트** (cobalt, 안쪽 페이지 `--accent`·`--accent-fill`): 안쪽 페이지의 유일한 강조색. 주 버튼 바탕, 링크, 선택 영역, 포커스 테두리. 다크 모드에서 글자용은 밤 코발트(cobalt-on-dark)로, 버튼 바탕은 그대로.
- **짙은 코발트** (cobalt-deep): 안쪽 페이지 버튼·링크 hover.

### Secondary
- **흰 알약 위 파랑 글씨** (ink-on-white, `--ink-on-white`): 흰 알약 버튼의 글자색(대비 8.6:1). 홈에서 흰 바탕 위에 파랑 글자가 올 때만.
- **밤 하늘색 링크** (night-link, 홈 `--accent`): 홈 밤 바탕 위의 글자 링크("연락하기", "인스타그램에서 더 보기", 작은 도구 번호).

### Tertiary (`/lab` 전용)
- **실험실 크림** (lab-cream) 바탕에 **레몬**(lab-lemon, 왼쪽 위)·**민트**(lab-mint, 오른쪽 위)·**하늘**(lab-sky, 가운데) 원형 빛 세 개.
- **앱별 버튼 색**: 러닝뷰 코발트 + 흰 글자, 퀀트뷰 빨강(lab-red) + 흰 글자, 포고뷰 호박색(lab-amber) + 짙은 갈색 글자(lab-amber-ink). 버튼 색은 글자 대비 4.5:1 이상이 되도록 고른 값입니다. 카드 윗부분 바탕은 앱 색(퀀트뷰 `#e5484d`, 포고뷰 `#f5a524`)을 흰색과 섞은 옅은 그라데이션.
- **'실험 중' 딱지 노랑** (lab-sticker).

### Neutral
- **밤 남색** (night-ground, 홈 `--background`): GANGHA STUDIO 로고 바탕. 홈 전체·html·body 바탕.
- **밤 구역 남색** (night-section): 홈 "지금 만들고 있어요" 구역과 바닥글.
- **밤 위 옅은 글자** (night-secondary): 홈의 소개·설명 글.
- **트랙 위 흰 글자** (on-track-white, `#ffffff`): 파랑 트랙 위 작은 글씨. 알갱이 무늬 위에서도 4.5:1 을 넘기려고 순수 흰색을 씁니다.
- 안쪽 페이지: **종이 흰색**(paper, 바탕), **시트 회색**(sheet-gray, 구역·바닥글·`/links` 바탕), **카드 흰색**(card-white), **가는 선 회색**(hairline, 구분선·테두리), **먹색**(ink, 글자), **옅은 먹색**(ink-soft, 설명), **아이콘 회색**(mute-icon, 장식 전용, 글씨 금지), **밤색**(inner-night, 다크 바탕·`/links` 러닝뷰 카드), **밤 위 옅은 글자**(inner-night-text), **흑연 폰**(graphite-device, 폰 테두리).
- `/lab`: **카드 흰색**(lab-card, `#ffffff`), **크림 선**(lab-hairline).

### Named Rules
**The Two Inks Rule.** 홈의 칠한 요소는 트랙 파랑과 레인 선 흰색 두 가지뿐입니다. 자기 색을 가지는 것은 앱 아이콘, 실제 앱 화면, 사진뿐입니다.

**The Wide Paint Rule.** 트랙 파랑은 테두리나 글자색이 아니라 넓은 면으로 칠하고, 늘 알갱이 무늬를 함께 씁니다.

**The One Cobalt Rule (안쪽 페이지).** 안쪽 페이지의 강조색은 코발트 가족(코발트·짙은 코발트·밤 코발트)뿐이고, 무채색은 코발트가 살짝 섞인 값입니다.

**The Floodlight Rule.** 홈의 빛은 위에서 내려오는 투광등처럼 흐린 원형 그라데이션만 씁니다(첫 화면 트랙 위, 선언문 뒤). 흐림 필터와 네온 테두리 빛은 쓰지 않습니다.

## Typography

**Display Font:** Wanted Sans Variable (with Apple SD Gothic Neo, Noto Sans KR)
**Body Font:** Wanted Sans Variable (같은 글꼴)
**Paint Font:** Archivo 가변 글꼴, 폭 125% (`lib/fonts.ts`, `.font-display`, 홈에서만 불러옴)

**Character:** 한글은 원티드 산스 하나로 크기·굵기 차이만으로 위계를 만들고, 숫자와 FINISH 같은 짧은 라틴 글자만 Archivo 를 넓게 펴서 경기장 바닥에 칠한 페인트처럼 씁니다. 한글은 낱말 단위로 줄을 바꾸고(`word-break: keep-all`), 제목은 `text-wrap: balance`.

### Hierarchy
- **Paint** (Archivo 800, wdth 125, -0.02em): 레인 번호(앱 레인·서비스 레인 84 → 112px, 첫 화면 트랙 64–120px, 보드 26 → 34px), "만든 것" 숫자(72 → 128px, `tabular-nums`), FINISH(17.5vw, 최대 200px). 글자가 아니라 표시이므로 `aria-hidden`.
- **Display** (700, 54 → 80 → 96px, 1.02, -0.04em): 홈 첫 화면 "직접 쓰려고 / 만듭니다." 왼쪽 정렬. 소개 제목(44 → 64px)도 같은 결.
- **Headline** (700, 38 → 56px, 1.06): 홈 구역 제목, 왼쪽 정렬, 아래에 한 줄 소개(Lead). 레인 보드 제목은 26 → 44px.
- **Manifesto** (600, 27 → 38 → 44px, 1.45): 선언문, 가운데 정렬, 앱 이름 앞에 글자 크기 앱 아이콘.
- **Title** (700): 레인 앱 이름 34 → 40px, 서비스 이름 32 → 36px, 만드는 중 항목 24 → 28px, 레인 보드 줄 17 → 20px.
- **Lead** (400, 17 → 20px, 1.55): 제목 아래 한 줄. 버튼 글자는 17px 600.
- **Body** (400, 16 → 17px, 1.65): 설명 문단. 최대 40–46ch.
- **Label** (600, 12–13px): 상태 칩, 머리글 메뉴(14px).

`/lab` 은 더 작은 휴대폰 크기 체계를 씁니다: 이름 22px, 구역 제목 20px, 앱 이름 24px, 버튼 16px 700, 설명 13–15px, 자간 -0.02em.

### Named Rules
**The Paint-Only Archivo Rule.** Archivo 는 트랙에 칠한 숫자와 FINISH 에만 씁니다. 한글·문장·버튼 글자는 원티드 산스입니다.

**The Tight-But-Not-Crushed Rule.** 큰 제목 자간은 -0.04em 까지만 좁힙니다. 제목 기본 -0.03em, 본문 -0.01em.

## Layout

본문 폭은 최대 1024px, 레인 보드·작은 도구 목록은 880px, 선언문은 980px. 좌우 여백은 휴대폰 16px(첫 화면 20px), 넓은 화면 24px. 구역 위아래 여백은 80 → 112px, 구역 제목 아래 간격 32 → 48px. 휴대폰이 기준이며 넓은 화면(`md`)에서 레인 1·2 가 두 칸, 포고뷰 레인이 `lg` 에서 글 왼쪽·브라우저 창 오른쪽이 됩니다.

홈은 왼쪽 정렬이 기본입니다(선언문만 가운데). 순서는 출발선 → 선언문 → 레인 1·2(출시한 앱) → 레인 3(웹 서비스) → 레인 보드 + 작은 도구 → 만드는 중 → 소개 사진 벽 → FINISH 연락. 레인 번호는 홈 전체에서 이어지고 첫 화면 트랙·레인 보드와 같은 순서(`app/projects.ts` 의 `LANES`)입니다.

머리글은 52px, 고정 무대(선언문 200svh, 레인 보드 300svh, 사진 벽 300svh / 넓은 화면 220svh)는 그 아래에 붙어 멈춥니다. 첫 화면이 멈춰 있고 뒤 구역이 위를 덮으므로 뒤따르는 구역은 반드시 바탕색을 가집니다.

`/links` 와 `/lab` 은 최대 440px 한 줄 세로 배치입니다. `/lab` 은 아래에 고정 버튼이 있어 바닥 여백이 큽니다.

## Elevation & Depth

홈의 깊이는 그림자가 아니라 **원근**과 **덮기**로 만듭니다. 첫 화면 트랙은 CSS 3D 원근(`perspective: 560px`, 판을 66° 눕힘)으로 멀어지고, 먼 쪽은 밤 속으로 사라집니다. 앱 아이콘은 판 위에 다시 세워(반대 회전) 출발선 뒤에 선 것처럼 보이고 바닥에 흐린 그림자가 깔립니다. 선언문 구역은 위 가장자리에 흰 3px 선과 위로 퍼지는 어두운 그림자를 달고 첫 화면을 덮습니다.

### Shadow Vocabulary
- **제품 그림자** (`--shadow-product`): 실제 앱 화면을 담은 폰에만.
- **서 있는 아이콘** (`box-shadow: 0 10px 24px rgb(3 6 14 / 0.35)` + 바닥의 원형 그라데이션 그림자): 첫 화면 트랙의 앱 아이콘.
- **덮는 구역** (`box-shadow: 0 -24px 48px rgb(3 6 14 / 0.6)`): 첫 화면 위로 올라오는 선언문 구역.
- **머리글 유리**: 반투명 바탕 + 배경 흐림(`backdrop-blur-xl`, 채도 1.8배).
- **`/lab` 부드러운 카드** (`0 1px 2px rgb(0 0 0 / 0.04), 0 10px 28px -14px rgb(0 0 0 / 0.18)`): 실험 카드와 목록 줄.

### Named Rules
**The Real-Object Shadow Rule.** 홈과 안쪽 페이지에서 그림자는 폰·서 있는 아이콘처럼 실제 물건에만 씁니다. 레인 판·레인 줄·안쪽 페이지 카드는 바탕색과 선으로 구분하고 그림자가 없습니다. 부드러운 카드 그림자는 `/lab` 실험실에만 있습니다.

## Shapes

홈의 트랙은 **각진 판**입니다. 레인 1·2 판, 레인 보드 줄은 모서리 없이 3px 흰 선으로만 나뉘고, 이웃한 두 레인은 선 하나를 함께 씁니다(`[&+&]` 테두리). 만드는 중 항목은 아직 칠하는 중인 레인이라 양옆이 점선(3px, 흰색 55%)입니다. 둥근 것은 버튼(완전한 알약), 앱 아이콘(폭의 22%), 사진(10 → 14px), 폰(자기 폭 비례 14cqw)뿐입니다.

안쪽 페이지는 둥근 카드(16px, 얇은 테두리), `/links` 목록 18px, 러닝뷰 카드 26px, 알약 버튼. `/lab` 은 모두 둥급니다: 카드 26px, 목록 줄 20px, 받기 버튼 14px, 아래 고정 버튼 18px, 프로필 사진 34px, 딱지는 알약을 -8° 기울임.

## Components

### Buttons
- **흰 알약 (홈 주 버튼):** 레인 선 흰색 바탕 + 파랑 글씨, 높이 44px 이상, 좌우 24px, 17px 600. 밤 위와 트랙 위 모두 같은 버튼("앱 둘러보기", "무료로 받기", "포고뷰 열기", 첫 연락). hover 는 순수 흰색, 누르면 95%.
- **흰 테두리 알약 (홈 보조):** 2px 흰 테두리(85%) + 흰 글자, hover 하면 흰색으로 채워지고 글씨가 파랑. 결승선의 나머지 연락 버튼.
- **글자 링크:** 글자 + 오른쪽 작은 화살표(`ChevronRight`), hover 밑줄. 트랙 위는 흰 글자, 밤 위는 밤 하늘색.
- **안쪽 페이지 주 버튼:** 코발트 알약 + 흰 글자, hover 짙은 코발트. 보조는 코발트 테두리·글자.
- **포커스:** 2px 테두리, 3px 띄움. 기본은 강조색, 파랑 트랙 위(`.on-track`)에서는 흰 선.

### Chips
- **홈 상태 칩:** 2px 흰 테두리 알약, 12px 600 (포고뷰 "운영 중").
- **안쪽 상태 칩:** 코발트 10% 바탕 + 코발트 글자, 알약.

### Cards / Containers
- **레인 판 (홈):** 트랙 파랑 + 알갱이, 각진 모서리, 3px 흰 테두리. 맨 위에 칠한 레인 번호 → 판 폭 전체의 흰 출발선 → 날아와 앉는 앱 아이콘 → 이름·한 줄 → 흰 알약 → 아래에서 올라와 잘린 실제 앱 폰. 레인 1·2 는 한 판에서 흰 선 하나를 나눠 씁니다.
- **서비스 레인 (홈, 포고뷰):** 앱 레인과 같은 각진 트랙 판(흰 선 3px 테두리), 칠한 번호 3 + 흰 출발선, 글 + 실제 화면 브라우저 창(휴대폰은 세로 화면, 넓은 화면은 달력).
- **안쪽 카드:** 카드 흰색, 16px 둥근 모서리, 얇은 테두리, 안 여백 20 → 24px, 그림자 없음.
- **실험 카드 (`/lab`):** 흰 26px 카드. 윗부분은 앱 색을 흰색과 섞은 옅은 그라데이션 위에 "생존 중" 칩·아이콘·이름·한 줄, 오른쪽 아래에 4° 기울어 잘린 실제 앱 화면 폰. 아랫부분은 설명 한 줄과 앱 색 받기 버튼(14px 둥근, 48px 이상).

### Navigation
- **머리글:** 모든 페이지 공통, 52px 반투명 막대(홈은 밤 남색 80%, 안쪽은 밤색 78%) + 배경 흐림, 아래 1px 흰 10% 선. 왼쪽 GANGHA STUDIO 그림 로고(`public/brand/gangha-studio-mark.png`, 높이 19 → 21px), 가운데 구역 바로가기 4개(앱·만드는 중·소개·연락, 휴대폰에서도 보임, 14px 80% 밝기), 오른쪽 밝게/어둡게 버튼(홈에서는 숨김). 아래 가장자리에 스크롤 진행 막대(2px).
- **바닥글:** 구역 바탕(시트 회색 / 밤 구역 남색), 약관 링크 3개와 "© 강하스튜디오", 14/12px 옅은 글자.

### 출발선 트랙 (StartTrack, 홈 서명 1)
첫 화면 아래 약 42svh. 원근으로 멀어지는 트랙 파랑 판에 레인 6개, 레인마다 칠한 번호 → 9px 흰 출발선 → 그 뒤에 선 앱 아이콘(누르면 그 앱 상세). 들어올 때 레인 선이 앞에서 멀리 그어지고(1.1초) 앱이 하나씩 일어서며(0.9초, `cubic-bezier(0.16, 1, 0.3, 1)`), 스크롤하면 레인 안 짧은 흰 표시가 다가와 달리는 느낌을 줍니다. 위쪽은 투광등 빛과 밤으로 흐려집니다.

### 레인 보드 (LaneBoard, 홈 서명 2)
밤 무대에 고정된 채 스크롤하면 레인 1~6(앱·서비스·봇)과 레인 7(작은 도구 N개)의 트랙 파랑 바닥이 왼쪽에서 오른쪽으로 차례로 칠해지고, 오른쪽 위 Archivo 숫자가 0 → 14 로 오릅니다(레인 7 동안 7 → 14). 켜지기 전 줄 글자는 55% 밝기. 줄은 56 → 76px, 칠한 번호 + 아이콘 + 이름·이유 + 화살표. 움직임이 없으면 모두 켜진 상태. 보드 아래 `#tools` 에 작은 도구 이름·하는 일 목록(링크 없음, 번호는 8부터 이어짐, 위 1px 흰 15% 선).

### 결승선 (홈 연락)
트랙 파랑 면에 1/6 간격 옅은 레인 선, 맨 위 10px 흰 결승선, 화면 폭 가득한 FINISH, 그 아래 연락 제목과 흰 알약·흰 테두리 알약.

### 폰 (Phone) · 브라우저 창 (BrowserFrame)
실제 앱 화면을 담는 흑연색 폰(상태 표시줄 자리 + 다이내믹 아일랜드, 제품 그림자, `peek` 은 위쪽만)과 웹 서비스 화면을 담는 창 틀(점 세 개 + 주소 알약). 가짜 화면을 만들지 않고 실제 캡처만 넣습니다.

### 선언문 · 사진 벽
선언문은 고정된 채 단어가 52% 흐림에서 또렷해지고, 뒤에서 트랙 파랑 투광등 빛이 커집니다. 소개 사진 벽은 한 장이 화면을 채웠다가(4배) 물러나며 3줄 × 6칸(4:5) 벽이 되고, 화면보다 넓으면 옆으로 흘러 최근 사진까지 보여 준 뒤 "인스타그램에서 더 보기". 벽 사진은 구역이 가까워지면 미리 받습니다(`components/LoadEarly.tsx`).

### 실험실 장식 (`/lab`)
프로필 사진 주위에 떠다니는 작은 실험 그림(3.6초 위아래·좌우 흔들림, 동작 줄이기면 정지), 노란 "실험 중" 딱지(-8°), 점선 구분선, 아래 고정 코발트 버튼("실험 일지").

## Do's and Don'ts

### Do:
- **Do** 홈에서는 트랙 파랑과 레인 선 흰색 두 잉크만 칠하고, 트랙 파랑은 알갱이 무늬와 함께 넓은 면으로 씁니다.
- **Do** 레인을 나누는 선은 3px 흰색, 이웃 레인은 선 하나를 함께 씁니다. 출발선 9px, 결승선 10px.
- **Do** 레인 번호는 홈 전체에서 `LANES` 순서로 이어지게 칠합니다(첫 화면 트랙 = 레인 보드 = 레인 판).
- **Do** 홈 주 버튼은 흰 알약 + 파랑 글씨(`--ink-on-white`), 트랙 위 작은 글씨는 흰색으로 둡니다.
- **Do** 실제 앱 화면은 흑연색 폰에, 웹 서비스는 브라우저 창에 담습니다.
- **Do** 모든 스크롤 움직임은 CSS 로, "동작 줄이기"와 미지원 브라우저에서는 완성된 모습(레인 모두 켜짐)이 그대로 보이게 합니다.
- **Do** 누를 수 있는 곳은 44px 이상, 글자는 WCAG AA 대비 이상으로 둡니다. `/lab` 받기 버튼 색도 글자 대비 4.5:1 이상으로 고릅니다.
- **Do** 화면에 쓰는 이름은 강하스튜디오 / GANGHA STUDIO 그림 로고입니다.

### Don't:
- **Don't** 홈에 세 번째 색이나 여러 색 그라데이션, 네온 테두리 빛을 넣지 않습니다(빛은 위에서 내려오는 흐린 투광등만).
- **Don't** 레인 판·레인 줄에 둥근 모서리나 그림자를 주지 않습니다. 트랙은 각진 판입니다.
- **Don't** Archivo 를 한글·문장·버튼에 쓰지 않습니다. 칠한 숫자와 FINISH 에만.
- **Don't** Inter, Pretendard, 시스템 글꼴을 제목 글꼴로 쓰지 않습니다.
- **Don't** 제목 위에 작은 라벨(눈썹 글)을 달지 않습니다.
- **Don't** 카드나 안내 상자에 한쪽만 굵은 색 줄을 긋지 않습니다(레인의 양옆 선·점선은 레인입니다).
- **Don't** 옛 bbing_he 글자 로고(`components/Wordmark.tsx`)나 실명을 화면 로고로 쓰지 않습니다.
- **Don't** 화면에 보이는 글에 긴 줄표(—)를 쓰지 않습니다(약관 문서만 예외).
- **Don't** 러닝 기록을 중심 소재로 쓰거나, 이용자 수 같은 숫자를 지어내지 않습니다.
