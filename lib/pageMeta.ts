import type { Metadata } from "next";

/**
 * 페이지 공통 메타데이터 빌더. (app/download/pageMeta.ts 의 buildDownloadMetadata 와 같은 형태)
 *
 * - canonical: 페이지마다 자기 주소 하나만 가리키게 해 중복 호스트(vercel 미리보기 주소)와
 *   겹쳐 색인되는 일을 막는다.
 * - openGraph/twitter: 페이지별 고유 제목·설명·주소. 지정하지 않으면 루트 layout 값이
 *   그대로 상속돼, 퀀트뷰 페이지를 공유해도 사이트 대표 문구가 뜬다.
 * - og:image / twitter:image 는 같은 폴더의 opengraph-image.tsx 가 자동으로 붙인다.
 *   (여기서 images 를 또 지정하면 태그가 중복되므로 넣지 않는다.)
 */
export const SITE_URL = "https://lbh939.com";

export function buildPageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  ogType = "website",
}: {
  title: string;
  description: string;
  /** 사이트 안 경로. 예: "/quantapp" (항상 "/" 로 시작) */
  path: string;
  /** 루트 title 템플릿("%s | lbh939")을 쓰지 않고 title 을 그대로 쓸 때 true. */
  absoluteTitle?: boolean;
  ogType?: "website" | "profile" | "article";
}): Metadata {
  const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "lbh939",
      locale: "ko_KR",
      type: ogType,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

/** canonical 만 덧붙일 때 쓰는 최소 빌더 (법적 페이지 등 문구를 건드리지 않는 페이지). */
export function withCanonical(path: string): Pick<Metadata, "alternates"> {
  return { alternates: { canonical: path === "/" ? SITE_URL : `${SITE_URL}${path}` } };
}
