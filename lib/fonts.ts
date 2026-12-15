import { Archivo } from "next/font/google";

/**
 * 트랙에 칠한 숫자·글씨용 글꼴 (홈 '밤 트랙' 세계, 2026-12-16).
 * Archivo 가변 글꼴의 폭(wdth)을 넓게 써서 경기장 레인 숫자처럼 보이게 한다. 한글은 원티드 산스 그대로.
 */
export const display = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-display", display: "swap" });
