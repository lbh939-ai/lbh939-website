import Image from "next/image";
import { TelegramBotIcon } from "./TelegramBotIcon";

/** 앱·봇 아이콘. 아이콘 파일이 없는 텔레그램 봇은 강조색 박스 + 전용 아이콘으로 표시한다. */
export function ProjectIcon({ name, icon, size, priority }: { name: string; icon?: string; size: number; priority?: boolean }) {
  const box = "shrink-0 overflow-hidden rounded-[22%]";
  if (!icon) {
    return (
      <div
        style={{ width: size, height: size }}
        className={`${box} bg-[var(--accent-fill)] text-white ring-1 ring-white/30 ring-inset inline-flex items-center justify-center`}
      >
        <TelegramBotIcon size={size * 0.5} />
      </div>
    );
  }
  return (
    <Image
      src={icon}
      alt={`${name} 아이콘`}
      width={size}
      height={size}
      priority={priority}
      className={`${box} border border-[var(--card-border)]/60 object-cover`}
    />
  );
}
