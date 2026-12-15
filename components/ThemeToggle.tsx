"use client";

import { useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

/**
 * 다크/라이트 모드 토글 버튼.
 *
 * Hydration 사고 회피 = useSyncExternalStore 활용 흐름 (= React 19 정합 / setState 안 직접 활용 X).
 *   server snapshot = false / client snapshot = true → 마운트 시점 후만 true 진단.
 */
const _emptySubscribe = () => () => {};
function useMounted(): boolean {
  return useSyncExternalStore(
    _emptySubscribe,
    () => true,
    () => false,
  );
}

export function ThemeToggle() {
  const mounted = useMounted();
  const { theme, resolvedTheme, setTheme } = useTheme();
  // 홈은 늘 밤 트랙(어두운 세계)이라 바꿀 것이 없다.
  const pathname = usePathname();
  if (pathname === "/") return null;

  if (!mounted) {
    // 자리만 차지 (= layout shift 회피)
    return <div className="size-11" aria-hidden />;
  }

  const isDark = (theme === "system" ? resolvedTheme : theme) === "dark";

  return (
    <button
      type="button"
      aria-label={isDark ? "라이트 모드로 전환" : "다크 모드로 전환"}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="size-11 inline-flex items-center justify-center rounded-full text-[var(--inverse-fg)]/80 hover:bg-white/10 transition-colors"
    >
      {isDark ? <Sun size={17} /> : <Moon size={17} />}
    </button>
  );
}
