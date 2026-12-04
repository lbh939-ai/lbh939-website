import Image from "next/image";

/**
 * 웹 서비스 화면을 담는 브라우저 창 틀 (public/shots 의 실제 화면).
 * 폰(components/Phone)이 앱 화면을 담당하므로, 웹으로 쓰는 서비스는 창 테두리로 구분한다.
 * 그림자는 주지 않는다 (DESIGN.md "The Real-Object Shadow Rule" — 타일·창은 바탕색 차이로만).
 */
export function BrowserFrame({
  src,
  alt,
  domain,
  width,
  height,
  sizes,
  className = "",
}: {
  src: string;
  alt: string;
  /** 주소창에 보이는 주소 (예: pogo.lbh939.com). */
  domain: string;
  width: number;
  height: number;
  sizes?: string;
  className?: string;
}) {
  return (
    <div className={`overflow-hidden rounded-[14px] bg-[var(--card-bg)] ring-1 ring-[var(--card-border)]/70 ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-[var(--card-border)]/60 bg-[var(--section-bg)] px-3 py-2">
        <span aria-hidden className="size-2.5 rounded-full bg-[var(--card-border)]" />
        <span aria-hidden className="size-2.5 rounded-full bg-[var(--card-border)]" />
        <span aria-hidden className="size-2.5 rounded-full bg-[var(--card-border)]" />
        <span className="ml-2 inline-flex min-h-5 items-center truncate rounded-full bg-[var(--card-bg)] px-2.5 text-[11px] text-[var(--secondary)]">
          {domain}
        </span>
      </div>
      <Image src={src} alt={alt} width={width} height={height} sizes={sizes} className="block w-full" />
    </div>
  );
}
